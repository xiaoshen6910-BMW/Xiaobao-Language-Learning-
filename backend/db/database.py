from __future__ import annotations

import json
import logging
from collections.abc import AsyncIterator, Iterable
from contextlib import asynccontextmanager
from datetime import UTC, datetime, timedelta
from pathlib import Path
from typing import Any

import aiosqlite

from ..schemas import NewVocab
from ..services.fsrs_scheduler import initial_schedule, schedule_review

logger = logging.getLogger(__name__)

SCHEMA_SQL = """
CREATE TABLE IF NOT EXISTS user_lang_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lang VARCHAR(10) NOT NULL UNIQUE,
    current_week INTEGER DEFAULT 1,
    completed_scenarios TEXT DEFAULT '[]',
    streak_days INTEGER DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS vocab_memory_bank (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lang VARCHAR(10) NOT NULL,
    term VARCHAR(255) NOT NULL,
    phonetic_hint VARCHAR(255),
    meaning_zh VARCHAR(255) NOT NULL,
    example_sentence TEXT,
    stability REAL DEFAULT 1.0,
    difficulty REAL DEFAULT 5.0,
    next_review_at DATETIME NOT NULL,
    last_reviewed_at DATETIME,
    mastery_status VARCHAR(16) NOT NULL DEFAULT 'learning',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS shadowing_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lang VARCHAR(10) NOT NULL,
    scenario_id VARCHAR(50) NOT NULL,
    user_said_raw TEXT,
    natural_expression TEXT NOT NULL,
    tip_zh TEXT,
    mastered BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_vocab_lang_due
    ON vocab_memory_bank (lang, next_review_at);
CREATE UNIQUE INDEX IF NOT EXISTS idx_vocab_lang_term
    ON vocab_memory_bank (lang, term COLLATE NOCASE);
CREATE INDEX IF NOT EXISTS idx_shadowing_lang_scenario
    ON shadowing_records (lang, scenario_id);
CREATE INDEX IF NOT EXISTS idx_shadowing_unmastered
    ON shadowing_records (lang, mastered, created_at);
"""


def utc_now() -> datetime:
    return datetime.now(UTC)


def to_iso(value: datetime | None = None) -> str:
    current = value or utc_now()
    if current.tzinfo is None:
        current = current.replace(tzinfo=UTC)
    return current.astimezone(UTC).isoformat(timespec="seconds")


@asynccontextmanager
async def _connect(database_path: Path | str) -> AsyncIterator[aiosqlite.Connection]:
    database = await aiosqlite.connect(str(database_path))
    database.row_factory = aiosqlite.Row
    try:
        await database.execute("PRAGMA foreign_keys = ON")
        await database.execute("PRAGMA busy_timeout = 5000")
        yield database
    finally:
        await database.close()


async def init_database(
    database_path: Path | str, languages: Iterable[str]
) -> None:
    path = Path(database_path)
    if str(path) != ":memory:":
        path.parent.mkdir(parents=True, exist_ok=True)

    async with _connect(path) as database:
        await database.execute("PRAGMA journal_mode = WAL")
        await database.executescript(SCHEMA_SQL)

        # Lightweight migration for databases created before review scheduling.
        cursor = await database.execute("PRAGMA table_info(vocab_memory_bank)")
        columns = {row["name"] for row in await cursor.fetchall()}
        if "last_reviewed_at" not in columns:
            await database.execute(
                "ALTER TABLE vocab_memory_bank ADD COLUMN last_reviewed_at DATETIME"
            )
        if "mastery_status" not in columns:
            await database.execute(
                "ALTER TABLE vocab_memory_bank ADD COLUMN "
                "mastery_status VARCHAR(16) NOT NULL DEFAULT 'learning'"
            )

        now = to_iso()
        for lang in sorted(set(languages)):
            await database.execute(
                """
                INSERT OR IGNORE INTO user_lang_progress
                    (lang, current_week, completed_scenarios, streak_days, updated_at)
                VALUES (?, 1, '[]', 0, ?)
                """,
                (lang, now),
            )
        await database.commit()

    logger.info("SQLite 初始化完成: %s", path)


def _decode_completed(raw: str | None) -> list[str]:
    try:
        parsed = json.loads(raw or "[]")
        return [str(item) for item in parsed] if isinstance(parsed, list) else []
    except json.JSONDecodeError:
        return []


async def get_progress(database_path: Path | str, lang: str) -> dict[str, Any]:
    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            SELECT id, lang, current_week, completed_scenarios, streak_days, updated_at
            FROM user_lang_progress
            WHERE lang = ?
            """,
            (lang,),
        )
        row = await cursor.fetchone()
        if row is None:
            now = to_iso()
            await database.execute(
                """
                INSERT INTO user_lang_progress
                    (lang, current_week, completed_scenarios, streak_days, updated_at)
                VALUES (?, 1, '[]', 0, ?)
                """,
                (lang, now),
            )
            await database.commit()
            cursor = await database.execute(
                """
                SELECT id, lang, current_week, completed_scenarios, streak_days, updated_at
                FROM user_lang_progress
                WHERE lang = ?
                """,
                (lang,),
            )
            row = await cursor.fetchone()

    if row is None:
        raise RuntimeError(f"无法获取语言进度: {lang}")

    result = dict(row)
    result["current_week"] = int(result["current_week"] or 1)
    result["completed_scenarios"] = _decode_completed(
        result.get("completed_scenarios")
    )
    return result


async def touch_progress(database_path: Path | str, lang: str) -> None:
    async with _connect(database_path) as database:
        await database.execute(
            "UPDATE user_lang_progress SET updated_at = ? WHERE lang = ?",
            (to_iso(), lang),
        )
        await database.commit()


async def mark_scenario_completed(
    database_path: Path | str, lang: str, scenario_id: str
) -> dict[str, Any]:
    """Add a scenario to the language-specific completed list once."""
    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            SELECT current_week, completed_scenarios, streak_days, updated_at
            FROM user_lang_progress
            WHERE lang = ?
            """,
            (lang,),
        )
        row = await cursor.fetchone()
        if row is None:
            raise RuntimeError(f"无法获取语言进度: {lang}")

        completed = _decode_completed(row["completed_scenarios"])
        if scenario_id not in completed:
            completed.append(scenario_id)
        updated_at = to_iso()
        await database.execute(
            """
            UPDATE user_lang_progress
            SET completed_scenarios = ?, updated_at = ?
            WHERE lang = ?
            """,
            (json.dumps(completed, ensure_ascii=False), updated_at, lang),
        )
        await database.commit()

    return {
        "lang": lang,
        "current_week": int(row["current_week"] or 1),
        "completed_scenarios": completed,
        "streak_days": int(row["streak_days"] or 0),
        "updated_at": updated_at,
    }


async def get_due_vocab(
    database_path: Path | str,
    lang: str,
    *,
    limit: int = 20,
    now: datetime | None = None,
) -> list[dict[str, Any]]:
    current = to_iso(now)
    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            SELECT id, lang, term, phonetic_hint, meaning_zh, example_sentence,
                   stability, difficulty, next_review_at, created_at,
                   mastery_status
            FROM vocab_memory_bank
            WHERE lang = ?
              AND COALESCE(mastery_status, 'learning') <> 'mastered'
              AND datetime(next_review_at) <= datetime(?)
            ORDER BY datetime(next_review_at) ASC, id ASC
            LIMIT ?
            """,
            (lang, current, limit),
        )
        rows = await cursor.fetchall()

    return [dict(row) for row in rows]


async def list_vocab_terms(
    database_path: Path | str, lang: str
) -> list[str]:
    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            SELECT term
            FROM vocab_memory_bank
            WHERE lang = ?
            ORDER BY created_at ASC, id ASC
            """,
            (lang,),
        )
        rows = await cursor.fetchall()
    return [str(row["term"]) for row in rows]


async def list_vocab_statuses(
    database_path: Path | str, lang: str
) -> list[dict[str, Any]]:
    """Return every saved term with its current learning/mastery state."""
    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            SELECT term, COALESCE(mastery_status, 'learning') AS mastery_status
            FROM vocab_memory_bank
            WHERE lang = ?
            ORDER BY created_at ASC, id ASC
            """,
            (lang,),
        )
        rows = await cursor.fetchall()
    return [
        {
            "term": str(row["term"]),
            "status": str(row["mastery_status"]),
        }
        for row in rows
    ]


async def add_vocab_item_now(
    database_path: Path | str,
    *,
    lang: str,
    term: str,
    meaning_zh: str,
    phonetic_hint: str = "",
    example_sentence: str = "",
    now: datetime | None = None,
) -> dict[str, Any]:
    """Add a user-selected term and make it due immediately."""
    current = to_iso(now)
    term = term.strip()[:255]
    meaning = meaning_zh.strip()[:255]
    if not term or not meaning:
        raise ValueError("term and meaning_zh are required")

    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            SELECT id, term, next_review_at
            FROM vocab_memory_bank
            WHERE lang = ? AND term COLLATE NOCASE = ?
            LIMIT 1
            """,
            (lang, term),
        )
        existing = await cursor.fetchone()
        if existing is not None:
            return {
                "lang": lang,
                "item_id": int(existing["id"]),
                "term": str(existing["term"]),
                "added": False,
                "already_exists": True,
                "next_review_at": str(existing["next_review_at"]),
            }

        cursor = await database.execute(
            """
            INSERT INTO vocab_memory_bank
                (lang, term, phonetic_hint, meaning_zh, example_sentence,
                 stability, difficulty, next_review_at, created_at)
            VALUES (?, ?, ?, ?, ?, 1.0, 5.0, ?, ?)
            """,
            (
                lang,
                term,
                phonetic_hint.strip()[:255] or None,
                meaning,
                example_sentence.strip()[:1000],
                current,
                current,
            ),
        )
        await database.commit()
        item_id = cursor.lastrowid

    return {
        "lang": lang,
        "item_id": int(item_id or 0),
        "term": term,
        "added": True,
        "already_exists": False,
        "next_review_at": current,
    }


async def mark_vocab_item_mastered(
    database_path: Path | str,
    *,
    lang: str,
    term: str,
    meaning_zh: str,
    phonetic_hint: str = "",
    example_sentence: str = "",
    now: datetime | None = None,
) -> dict[str, Any]:
    """Mark a term as mastered and keep it out of the due queue.

    The row is created when the learner masters a library entry that was not
    previously saved, so progress is still represented in the memory bank.
    """
    current_dt = now or utc_now()
    current = to_iso(current_dt)
    mastered_until = to_iso(current_dt + timedelta(days=3650))
    term = term.strip()[:255]
    meaning = meaning_zh.strip()[:255]
    if not term or not meaning:
        raise ValueError("term and meaning_zh are required")

    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            SELECT id, term
            FROM vocab_memory_bank
            WHERE lang = ? AND term COLLATE NOCASE = ?
            LIMIT 1
            """,
            (lang, term),
        )
        existing = await cursor.fetchone()
        if existing is not None:
            item_id = int(existing["id"])
            await database.execute(
                """
                UPDATE vocab_memory_bank
                SET mastery_status = 'mastered', next_review_at = ?,
                    last_reviewed_at = ?
                WHERE id = ? AND lang = ?
                """,
                (mastered_until, current, item_id, lang),
            )
            already_existed = True
        else:
            cursor = await database.execute(
                """
                INSERT INTO vocab_memory_bank
                    (lang, term, phonetic_hint, meaning_zh, example_sentence,
                     stability, difficulty, next_review_at, mastery_status,
                     last_reviewed_at, created_at)
                VALUES (?, ?, ?, ?, ?, 30.0, 3.0, ?, 'mastered', ?, ?)
                """,
                (
                    lang,
                    term,
                    phonetic_hint.strip()[:255] or None,
                    meaning,
                    example_sentence.strip()[:1000],
                    mastered_until,
                    current,
                    current,
                ),
            )
            item_id = int(cursor.lastrowid or 0)
            already_existed = False
        await database.commit()

    return {
        "lang": lang,
        "item_id": item_id,
        "term": term,
        "mastered": True,
        "already_existed": already_existed,
        "next_review_at": mastered_until,
    }


async def save_extracted_vocab(
    database_path: Path | str,
    lang: str,
    items: Iterable[NewVocab],
    *,
    phonetic_hints: dict[str, str] | None = None,
    now: datetime | None = None,
) -> int:
    """Insert newly encountered terms; existing cards keep their schedule."""
    schedule = initial_schedule(now)
    inserted = 0
    seen: set[str] = set()
    hints = {
        key.strip().casefold(): value.strip()[:255]
        for key, value in (phonetic_hints or {}).items()
        if key.strip() and value.strip()
    }

    async with _connect(database_path) as database:
        for item in items:
            term = item.term.strip()[:255]
            meaning = item.meaning_zh.strip()[:255]
            example = item.example_sentence.strip()[:1000]
            if not term or not meaning:
                continue

            dedupe_key = term.casefold()
            if dedupe_key in seen:
                continue
            seen.add(dedupe_key)
            phonetic_hint = hints.get(dedupe_key)

            cursor = await database.execute(
                """
                INSERT OR IGNORE INTO vocab_memory_bank
                    (lang, term, phonetic_hint, meaning_zh, example_sentence,
                     stability, difficulty, next_review_at, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    lang,
                    term,
                    phonetic_hint,
                    meaning,
                    example,
                    schedule.stability,
                    schedule.difficulty,
                    to_iso(schedule.next_review_at),
                    to_iso(now),
                ),
            )
            inserted += max(cursor.rowcount or 0, 0)
            if phonetic_hint:
                await database.execute(
                    """
                    UPDATE vocab_memory_bank
                    SET phonetic_hint = ?
                    WHERE lang = ? AND term COLLATE NOCASE = ?
                      AND (phonetic_hint IS NULL OR phonetic_hint = '')
                    """,
                    (phonetic_hint, lang, term),
                )

        await database.commit()

    return inserted


def _parse_datetime(raw: Any) -> datetime | None:
    if not raw:
        return None
    text = str(raw).strip()
    if text.endswith("Z"):
        text = f"{text[:-1]}+00:00"
    try:
        value = datetime.fromisoformat(text)
    except ValueError:
        return None
    if value.tzinfo is None:
        return value.replace(tzinfo=UTC)
    return value.astimezone(UTC)


async def review_vocab_item(
    database_path: Path | str,
    *,
    lang: str,
    item_id: int,
    action: str,
    now: datetime | None = None,
) -> dict[str, Any]:
    """Apply a lightweight review action and return the updated FSRS fields."""
    if action not in {"again", "remember"}:
        raise ValueError("unsupported review action")

    current = now or utc_now()
    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            SELECT id, lang, stability, difficulty, next_review_at,
                   last_reviewed_at, created_at
            FROM vocab_memory_bank
            WHERE id = ? AND lang = ?
            """,
            (item_id, lang),
        )
        row = await cursor.fetchone()
        if row is None:
            raise LookupError("vocabulary item not found")

        last_review = _parse_datetime(row["last_reviewed_at"])
        if last_review is None:
            last_review = _parse_datetime(row["created_at"])

        rating = 1 if action == "again" else 4
        schedule = schedule_review(
            float(row["stability"] or 1.0),
            float(row["difficulty"] or 5.0),
            rating,
            last_review_at=last_review,
            now=current,
        )
        next_review_at = to_iso(schedule.next_review_at)

        await database.execute(
            """
            UPDATE vocab_memory_bank
            SET stability = ?, difficulty = ?, next_review_at = ?,
                last_reviewed_at = ?
            WHERE id = ? AND lang = ?
            """,
            (
                schedule.stability,
                schedule.difficulty,
                next_review_at,
                to_iso(current),
                item_id,
                lang,
            ),
        )
        await database.commit()

    return {
        "item_id": item_id,
        "lang": lang,
        "action": action,
        "stability": schedule.stability,
        "difficulty": schedule.difficulty,
        "next_review_at": next_review_at,
        "removed_from_due": schedule.next_review_at > current,
    }


async def save_shadowing_record(
    database_path: Path | str,
    *,
    lang: str,
    scenario_id: str,
    user_said_raw: str,
    natural_expression: str,
    tip_zh: str,
    now: datetime | None = None,
) -> int | None:
    natural_expression = natural_expression.strip()
    if not natural_expression:
        return None

    async with _connect(database_path) as database:
        cursor = await database.execute(
            """
            INSERT INTO shadowing_records
                (lang, scenario_id, user_said_raw, natural_expression, tip_zh,
                 mastered, created_at)
            VALUES (?, ?, ?, ?, ?, 0, ?)
            """,
            (
                lang,
                scenario_id,
                user_said_raw[:2000],
                natural_expression[:1000],
                tip_zh.strip()[:500],
                to_iso(now),
            ),
        )
        await database.commit()
        return cursor.lastrowid
