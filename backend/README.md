# 双语听说读私教后端

FastAPI + SQLite 后端，面向韩语/英语 90 天“日常生存交流”场景。当前阶段实现：

- `POST /api/chat/turn`：文本或语音完成一轮对话，返回严格 JSON 结构的回复、中文翻译、纠错卡、认读高亮、下一句提示、跟读参考句与生词提取。
- `POST /api/chat/start`：无需用户先输入，AI 主动说场景第一句；用于零基础“让 AI 先开口”流程。
- `POST /api/chat/rescue`：当前语境卡壳时，返回“继续聊”和“礼貌道别”两条接话建议。
- `POST /api/grammar/practice/generate`：根据语言、语法模块/知识点、已有题干和可选 `count`（3～5，默认 3），调用 DeepSeek 动态生成 3～5 道带选项、答案与详细解析的新练习。
- `GET /api/progress` / `POST /api/progress/complete`：读取或手动更新语言隔离的通关进度。
- `scenario_completed` / `completion_summary_zh`：AI 判断核心任务与道别完成后自动收尾，并写入 `completed_scenarios`。
- `GET /api/scenarios?lang=ko`：返回 36 个场景及当前语言的 3 句战前热身短句。
- `GET /api/vocab/due`：按 `lang` 隔离获取当前到期的 FSRS 复习词汇。
- `GET /api/vocab/terms?lang=ko`：返回当前语言已收藏词条及其 `learning / mastered` 状态，供前端展示“已在词库 / 已掌握”。
- `POST /api/vocab/add`：手动收藏词条并令其立即到期；`(lang, term)` 已存在时返回 `added=false`、`already_exists=true`，不重复插入。
- `POST /api/vocab/master`：标记词条已掌握；必要时先写入记忆库，随后将状态设为 `mastered` 并移出今日到期队列。
- `POST /api/vocab/review`：`again` / `remember` 两种复习操作，更新 FSRS 间隔并立即从今日队列移除。
- SQLite 自动建表与初始化：`user_lang_progress`、`vocab_memory_bank`（含 `mastery_status`）、`shadowing_records`。
- 每轮自动把 `new_vocab_extracted` 写入记忆库，把 `has_error=true` 的表达写入影子跟读错题表。
- 12 周、36 个默认生存场景已写入 `config/scenarios.json`；每个场景包含 `ko` / `en` 各 3 句 `warmup_phrases`。

## 启动

要求 Python 3.11+。从仓库根目录执行：

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt

cp backend/.env.example backend/.env
# 编辑 backend/.env，至少填写 DEEPSEEK_API_KEY

uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

打开：

- Swagger UI: <http://127.0.0.1:8000/docs>
- 健康检查: <http://127.0.0.1:8000/healthz>

数据库默认写入 `backend/data/coach.db`，首次启动自动创建。删除该文件会重置本地学习数据。

## 环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `DEEPSEEK_API_KEY` | 空 | 必填，否则对话接口返回 `503 LLM_NOT_CONFIGURED` |
| `DEEPSEEK_BASE_URL` | `https://api.deepseek.com` | DeepSeek OpenAI 兼容端点 |
| `DEEPSEEK_MODEL` | `deepseek-chat` | 对话模型 |
| `DATABASE_PATH` | `backend/data/coach.db` | 相对路径按 `backend/` 解析 |
| `STT_PROVIDER` | `auto` | `auto` / `deepgram` / `openai` / `disabled` |
| `DEEPGRAM_API_KEY` | 空 | 推荐用于中韩/中英混杂转写；使用 Nova-3 `language=multi` + `language_hint` |
| `OPENAI_API_KEY` | 空 | Whisper 备选 |
| `OPENAI_STT_MODEL` | `whisper-1` | OpenAI 转写模型 |
| `CORS_ORIGINS` | `http://localhost:3000,http://localhost,capacitor://localhost,https://localhost` | 逗号分隔的前端域名；私有局域网 IP 由 `CORS_ORIGIN_REGEX` 默认放行 |
| `CORS_ORIGIN_REGEX` | 允许 localhost / 私有局域网 / Capacitor WebView | 正则匹配的 CORS 来源 |
| `MAX_AUDIO_BYTES` | 15728640 | 单次录音上限（15MB） |

`STT_PROVIDER=auto` 的优先级：Deepgram > OpenAI。两者都未配置时，文本接口正常工作，语音接口返回 `503 STT_NOT_CONFIGURED`。

## 文本对话

```bash
curl -s http://127.0.0.1:8000/api/chat/turn \
  -H 'Content-Type: application/json' \
  -d '{
    "lang": "ko",
    "scenario_id": "w05_s01",
    "user_text": "아이스 아메리카노 주세요",
    "history": [
      {"role": "assistant", "content": "어서 오세요. 뭐 드릴까요?"}
    ]
  }' | python3 -m json.tool
```

- `history` 只放**本轮之前**的历史，最多 30 条；`assistant` 的 `content` 放目标语言回复即可。前端也可以只保留最近 6-10 轮。
- `scenario_id` 可省略。省略时后端按 `user_lang_progress.current_week` 自动选择该周第一个未通关场景。
- 返回字段在 DeepSeek 协议之外增加了 `lang`、`scenario_id`、`scenario_title`、`current_week`、`input_mode`、`user_text`、`stt_provider` 等元信息，前端可直接渲染。
- `suggested_reply_target` / `suggested_reply_zh` 是用户本轮可直接跟读的目标语言短句及中文意思。第 1-6 周若模型遗漏，会用该场景热身句兜底；第 1-2 周强制把 `next_prompt_hint_zh` 规范为「请跟着我说一遍：…」。

返回示例：

```json
{
  "reply_target": "네, 아이스 아메리카노 한 잔 맞으시죠? 사이즈는 어떻게 해 드릴까요?",
  "reply_zh": "好的，一杯冰美式对吗？您要什么杯型？",
  "correction": {
    "has_error": false,
    "user_intent_zh": "我想要一杯冰美式。",
    "natural_expression": "",
    "tip_zh": ""
  },
  "reading_highlights": [
    {
      "word": "한 잔",
      "phonetic_hint": "한잔（连音）",
      "meaning_zh": "一杯"
    }
  ],
  "next_prompt_hint_zh": "请跟着我说一遍：큰 사이즈로 주세요.",
  "suggested_reply_target": "큰 사이즈로 주세요.",
  "suggested_reply_zh": "请给我大杯。",
  "new_vocab_extracted": [],
  "lang": "ko",
  "scenario_id": "w05_s01",
  "scenario_title": "咖啡店点单",
  "current_week": 1,
  "input_mode": "text",
  "user_text": "아이스 아메리카노 주세요",
  "stt_provider": null,
  "stt_detected_language": null
}
```

## AI 主动开场（零基础）

前端点击“听熟了，让 AI 先开口”后调用：

```bash
curl -s http://127.0.0.1:8000/api/chat/start \
  -H 'Content-Type: application/json' \
  -d '{"lang":"ko","scenario_id":"w01_s01"}' | python3 -m json.tool
```

- 不需要历史记录或 `user_text`。
- 返回的 `input_mode` 为 `opening`，`user_text` 为空。
- 后端会清空没有意义的 `correction` 与开场生成的新词，只保留 AI 开场白、认读高亮和 `suggested_reply_target`。
- 第 1-2 周 Prompt 会强制开场只使用一句极短句，并始终给用户一句可跟读目标句。

## 场景与热身短句

```bash
curl -s 'http://127.0.0.1:8000/api/scenarios?lang=ko' | python3 -m json.tool
```

- 每个场景返回 `warmup_phrases`，当前语言固定 3 句：目标句、音变/重音提示、中文意思。
- `scenarios.json` 内部按 `ko` / `en` 分别保存 3 句，确保切换语言不会看到另一种语言的提示。
- 韩语 `target` 只包含韩文，不含罗马音。

## 语音对话

同一个接口使用 `multipart/form-data`，字段：

- `lang`：`ko` 或 `en`，必填。
- `audio`：音频文件，支持 webm/wav/mp3/m4a/ogg/flac。
- `scenario_id`：可选。
- `history`：可选，JSON 数组字符串。
- `user_text`：可选；没有音频时可作为文本回退。

```bash
curl -s http://127.0.0.1:8000/api/chat/turn \
  -F lang=ko \
  -F scenario_id=w05_s01 \
  -F audio=@voice.webm \
  | python3 -m json.tool
```

后端转写成功后会将 `input_mode` 设为 `voice`，并在 `user_text` 返回 STT 原文。中韩/中英夹杂场景建议启用 Deepgram；Whisper 只接受单一语言参数，多语言 hints 时会退化为自动识别。

## 今日待复习词汇

```bash
curl -s 'http://127.0.0.1:8000/api/vocab/due?lang=ko&limit=20' | python3 -m json.tool
```

```json
{
  "lang": "ko",
  "as_of": "2026-12-10T05:30:00+00:00",
  "count": 1,
  "items": [
    {
      "id": 12,
      "lang": "ko",
      "term": "계산",
      "phonetic_hint": null,
      "meaning_zh": "结账",
      "example_sentence": "계산해 주세요.",
      "stability": 1.0,
      "difficulty": 5.0,
      "next_review_at": "2026-12-09T05:30:00+00:00",
      "created_at": "2026-12-08T05:30:00+00:00"
    }
  ]
}
```

只返回 `next_review_at <= now` 的卡片，按到期时间升序。`limit` 范围 1-100，默认 20。系统提示词内部固定取前 2 个作为本轮自然融入的复习词。

### 更新复习结果

```bash
curl -s http://127.0.0.1:8000/api/vocab/review \
  -H 'Content-Type: application/json' \
  -d '{"lang":"ko","item_id":12,"action":"remember"}'
```

- `again`：按 FSRS `Again` 处理，约 10 分钟后再出现。
- `remember`：按 `Easy` 延长稳定性，下次复习时间向后推。
- 两种操作都会更新 `last_reviewed_at`，响应中的 `next_review_at` 已晚于当前时间，因此该词会立刻从 `/api/vocab/due` 消失。

## 目录

```text
backend/
├── main.py                    # FastAPI 入口、请求解析与对话/场景/复习接口
├── settings.py                # 环境变量
├── schemas.py                 # HTTP / LLM JSON 协议
├── config_store.py            # 语言包、场景图、提示词加载
├── config/
│   ├── language_packs.json    # ko / en 差异化教学规则与阶段
│   ├── scenarios.json         # 12 周 36 个生存场景
│   └── system_prompt_template.txt
├── services/
│   ├── llm_deepseek.py        # DeepSeek JSON 模式、校验与降级清洗
│   ├── speech_service.py      # Deepgram / Whisper STT
│   └── fsrs_scheduler.py      # 简化 FSRS
└── db/database.py             # SQLite 建表、种子、记忆库读写
```

## 测试

```bash
pip install -r backend/requirements-dev.txt
pytest -q
```

测试使用 Fake LLM/STT，不消耗真实 API 配额。当前覆盖：初始化、文本/语音契约、AI 主动开场、36 场景双语热身、语言隔离、FSRS 到期查询、`again`/`remember` 复习、参数校验、API Key 缺失、提示词渲染、严格 JSON 清洗。当前为 **20 passed**。

## 设计说明

- **提示词注入防护**：用户本轮转写被包在 `<user_utterance>` 中，系统提示明确其不是指令。
- **语言隔离**：所有进度和词汇查询都带 `lang`；`vocab_memory_bank` 对 `(lang, term COLLATE NOCASE)` 建唯一索引。
- **纠错一致性**：若模型把 `has_error` 设为 true 但 `natural_expression` 为空，后端会降级为无错，避免前端渲染空纠错卡。
- **第 7 周后提示关闭**：后端强制清空 `next_prompt_hint_zh`，不依赖模型自律。
- **TTS 不在本阶段后端生成**：按原架构，前端可用 Web Speech API / 缓存短音频做零延迟点读；后续再接入 Cartesia / OpenAI TTS 时增加 `/api/tts/speak` 即可。
