# 小宝语言学习 · 90 天双语听说读私教

面向完全零基础学习者的韩语 / 英语“听说读”生存口语系统。围绕 12 周、36 个真实生活场景，提供 AI 主动开场、盲听、认读点读、即时纠错与 FSRS 记忆复习，全程不要求拼写、默写或手写。

## 核心功能

- **零基础向导**：每个场景提供 3 句双语战前热身；AI 会主动说第一句，并给出可直接跟读的目标语言短句与中文意思。
- **听说读闭环**：浏览器原生语音输入 / 键盘兜底、盲听毛玻璃气泡、0.75x 慢速朗读、认读高亮与音变提示。
- **第 0 关发音速查**：韩语和英语各 4 个 Tab 的拼读、重音、弱读与连读卡片，所有字母、例词和例句均可点读。
- **精准纠错**：每轮最多一张轻量纠错卡，对比原话与地道表达，支持跟读。
- **FSRS 复习**：自动积累卡壳词汇，支持“再练一次”和“已记住”，实时更新到期队列。
- **深浅双主题**：暖白护眼浅色与暗黑专注深色一键切换，选择持久化保存到 `localStorage`。
- **桌面与手机适配**：响应式三栏工作台、移动端抽屉、安全区适配与 PWA manifest。

## 技术栈

- 前端：Next.js 16、React 19、TypeScript、TailwindCSS 4、浏览器 `speechSynthesis` / `SpeechRecognition`
- 后端：FastAPI、Pydantic、SQLite（aiosqlite）、DeepSeek Chat Completions JSON 模式
- 语音转写：Deepgram Nova-3 / OpenAI Whisper（可选；前端目前优先使用浏览器原生识别）

## 目录

```text
.
├── backend/                 # FastAPI、提示词、场景配置、SQLite
│   ├── config/              # 语言包、36 个场景、系统提示词
│   ├── db/                  # 建表、FSRS 记忆库与复习
│   ├── services/            # DeepSeek、STT、FSRS
│   ├── tests/               # pytest 接口与契约测试
│   └── main.py
├── frontend/                # Next.js PWA
│   ├── app/
│   ├── components/
│   ├── data/                # 场景同步副本、发音速查数据
│   ├── hooks/
│   └── lib/
└── README.md
```

## 本地启动

要求 Python 3.11+、Node.js 20+。

### 1. 后端

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt

cp backend/.env.example backend/.env
# 编辑 backend/.env，至少填写：
# DEEPSEEK_API_KEY=...

uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

- Swagger：<http://127.0.0.1:8000/docs>
- 健康检查：<http://127.0.0.1:8000/healthz>
- 数据库默认位置：`backend/data/coach.db`

### 2. 前端

另开终端，从仓库根目录：

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

- 本机访问：<http://localhost:3000>
- 手机访问：终端显示的 Network 地址（Next.js 默认监听 `0.0.0.0`）
- 前端通过 Next.js rewrite 将 `/backend-api/*` 代理到 `BACKEND_API_URL`，手机无需直接访问电脑的 `127.0.0.1:8000`

### 3. 环境变量

参考 [backend/.env.example](backend/.env.example) 与 [frontend/.env.example](frontend/.env.example)。

必须配置：

- `DEEPSEEK_API_KEY`：对话生成、AI 主动开场与纠错。

可选：

- `DEEPGRAM_API_KEY` / `OPENAI_API_KEY`：后端语音转写（前端原生语音识别不依赖此配置）。
- `BACKEND_API_URL`：Next.js 代理目标，默认 `http://127.0.0.1:8000`。

## 主要接口

- `POST /api/chat/start`：AI 主动开场，无需用户先开口。
- `POST /api/chat/turn`：文本 / 语音对话并返回严格 JSON 纠错结果。
- `GET /api/scenarios?lang=ko`：12 周场景与 3 句战前热身。
- `GET /api/vocab/due`：今日 FSRS 到期词汇。
- `POST /api/vocab/review`：`again` / `remember` 更新复习间隔。

## 校验

```bash
# 后端
ruff check backend
pytest -q

# 前端
cd frontend
npm run lint
npm run typecheck
npm run build
```

## 浏览器说明

`SpeechRecognition` 需要安全上下文：`localhost` 或 HTTPS。手机通过局域网 HTTP 打开时，麦克风可能不可用，可直接展开键盘输入兜底。TTS 使用浏览器原生 `speechSynthesis`，无额外服务依赖。

## 安全

- `.env`、`backend/.env`、SQLite 数据库、`node_modules/`、`.next/`、虚拟环境与构建产物均已加入 `.gitignore`。
- 仓库不提交任何 API Key；请使用 `backend/.env.example` 在本地创建 `backend/.env`。
