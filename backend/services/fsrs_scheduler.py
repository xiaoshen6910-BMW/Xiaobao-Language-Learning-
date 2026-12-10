from __future__ import annotations

from dataclasses import dataclass
from datetime import UTC, datetime, timedelta


@dataclass(frozen=True)
class Schedule:
    stability: float
    difficulty: float
    next_review_at: datetime
    interval_days: float


def utc_now() -> datetime:
    return datetime.now(UTC)


def _aware(value: datetime) -> datetime:
    if value.tzinfo is None:
        return value.replace(tzinfo=UTC)
    return value.astimezone(UTC)


def retrievability(stability: float, elapsed_days: float) -> float:
    stability = max(stability, 0.1)
    elapsed_days = max(elapsed_days, 0.0)
    return (1.0 + elapsed_days / (9.0 * stability)) ** -1


def initial_schedule(now: datetime | None = None) -> Schedule:
    """Create the first FSRS card due one day after extraction."""
    current = _aware(now or utc_now())
    return Schedule(
        stability=1.0,
        difficulty=5.0,
        next_review_at=current + timedelta(days=1),
        interval_days=1.0,
    )


def schedule_review(
    stability: float,
    difficulty: float,
    rating: int,
    *,
    last_review_at: datetime | None = None,
    now: datetime | None = None,
) -> Schedule:
    """Apply a simplified FSRS review.

    Ratings use the usual four-point scale:
    1 = again, 2 = hard, 3 = good, 4 = easy.

    The UI can call this from a future review endpoint; extracted vocabulary
    uses :func:`initial_schedule` when it first enters the bank.
    """
    if rating not in {1, 2, 3, 4}:
        raise ValueError("rating must be between 1 and 4")

    current = _aware(now or utc_now())
    elapsed_days = 0.0
    if last_review_at is not None:
        elapsed_days = max(
            0.0, (current - _aware(last_review_at)).total_seconds() / 86400.0
        )

    old_stability = max(stability, 0.1)
    old_difficulty = min(max(difficulty, 1.0), 10.0)
    recall = retrievability(old_stability, elapsed_days)

    new_difficulty = old_difficulty - 0.8 * (rating - 3) + 0.1 * (1.0 - recall)
    new_difficulty = min(max(new_difficulty, 1.0), 10.0)

    if rating == 1:
        new_stability = max(0.5, old_stability * (0.55 - 0.15 * (1.0 - recall)))
        interval_days = 10.0 / 1440.0  # retry in ten minutes
    elif rating == 2:
        new_stability = old_stability * (1.05 + 0.10 * (1.0 - recall))
        interval_days = 1.0
    elif rating == 3:
        new_stability = old_stability * (1.20 + 0.60 * (1.0 - recall))
        interval_days = new_stability
    else:
        new_stability = old_stability * (1.60 + 1.00 * (1.0 - recall))
        interval_days = new_stability * 1.3

    interval_days = min(max(interval_days, 10.0 / 1440.0), 365.0)
    return Schedule(
        stability=round(new_stability, 4),
        difficulty=round(new_difficulty, 4),
        next_review_at=current + timedelta(days=interval_days),
        interval_days=round(interval_days, 4),
    )


def is_due(next_review_at: datetime | str, now: datetime | None = None) -> bool:
    current = _aware(now or utc_now())
    if isinstance(next_review_at, str):
        parsed = datetime.fromisoformat(next_review_at)
    else:
        parsed = next_review_at
    return _aware(parsed) <= current
