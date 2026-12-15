# 小宝语言学习 · 90 天双语听说读私教

面向完全零基础学习者的韩语 / 英语“听说读”生存口语系统。围绕 12 周、36 个真实生活场景，提供 AI 主动开场、盲听、认读点读、即时纠错与 FSRS 记忆复习，全程不要求拼写、默写或手写。

## 核心功能

- **零基础向导**：每个场景提供 3 句双语战前热身；AI 会主动说第一句，并给出可直接跟读的目标语言短句与中文意思。
- **听说读闭环**：浏览器原生语音输入 / 键盘兜底、盲听毛玻璃气泡、0.75x 慢速朗读、认读高亮与音变提示。
- **顶部模块导航**：场景实战 / 发音全库 / 语法精讲 / 词性指南（英语）/ 必备词库一键切换，今日复习队列跨模块常驻。
- **完整发音全库**：韩语 21 元音、19 辅音分组、7 大收音、6 大音变与句尾语气节奏听辨，音变卡片均附“字面 vs 实际听感”对比；英语 48 个 IPA、25 组自然拼读（含 ay/ey、aw/au、ar/er/ir/or/ur、ck/ng/qu、kn/wr 哑音与 ea 多读音对比）、5 组重音与弱读（弱读 vs 强读、兼类词重音移动、焦点重音）、13 组连读与音变（元音+元音滑音、不完全爆破、hafta/gimme/lemme/outta/dunno 缩略等），全部支持点读和 1.0x / 0.75x 播放。
- **语法精讲**：韩语 8 大模块 42 个语法点、英语 8 大模块 56 个语法点；英语已补齐第 1 模块双宾语/宾语补足语、第 2 模块 was-were/used to 与频率副词/已定将来安排、第 3 模块一般过去时 vs 现在完成时与被动语态跨时态结合、第 4 模块情态推测/过去遗憾、第 5 模块可数不可数语境变化/反身代词/one-ones-it 指代、第 6 模块 for-since-by-until/空间方位/固定搭配、第 7 模块助动词分工/比较程度修饰/How 问句/简短附和/反义疑问句、主动被动焦点切换与高频口语连接/存在句型；第 8 模块补充定语从句关系词省略与听感断句、so (that) 目的、句尾 though 让步，以及按“从句拼接 / 句型框架 / 口语衔接”分组筛选的口语话语标记展示。覆盖时态对比、被动语态、条件句、间接引语、从句连接、韩语助词细微差别、不规则谓词与语阶转换。采用“全局关联总图 → 模块细目关联图 → 语法点详情与练习”三级下钻视图，所有关系统一按“起点模块 → 目标模块”解读，总图顶部用白话解释“前置依赖 / 递进组合 / 关联应用”，每张模块卡片只保留 1–2 条核心关系及一句白话说明，支持面包屑与逐层返回。每个点包含“中式直觉 vs 母语者思维”对比、脑内画面、中文讲解、造句公式、易错对比、至少 3 句点读例句和 3 道随堂练习。练习支持即时详细解析、得分、重新练习，“点读正确句”会把正确答案填入题干占位符并清理文本后完整朗读，答错自动回流 FSRS。
- **AI 按需出题**：每个语法点可点击“生成 3 道新练习”，调用后端 `POST /api/grammar/practice/generate`（DeepSeek），追加 3 道带点读句、选项、答案与详细解析的新题；单题格式异常会自动跳过并补生成，失败时显示具体原因与“重试生成”。
- **英语词性判断指南**：专属“词性指南”模块（英语模式下显示）。包含核心心法“看词尾规律 + 看句子坑位 + 结合语境搭配”、四大系统板块（高频词尾后缀、句子坑位定位、一词多性与双音节重音切换、词族与搭配）、141 组 1.0x/0.75x 可点读示例和防踩坑提醒；内置 17 道四类梯度练习（词尾后缀、句子坑位、兼类词语境、词族变形），支持完整句 1.0x/0.75x 点读、即时批改、详细解析、加入今日复习与答错自动回流 FSRS，并可一键“再生成 5 道新练习”。
- **分级必备词库**：双语合计 10,000 词。英语 5,000 词（基础生存 1,200 / 雅思核心 2,000 / 托福学术 1,800），韩语 5,000 词（基础生存 1,200 / 日常进阶 2,000 / 中高级 1,800）。10 大主题在每个等级下均有 120–200 词；支持等级、主题、词根/关键词搜索与分页。
- **词根与多义项**：内置 87 个词根档案（英语 58、韩语 29），支持词根索引浏览与词卡词根标签；点击词根可查看核心含义、来源、构词逻辑与同根词群，并可在词根面板中切换查看关联词详情。120 个英语、80 个韩语多词性/多义项词条按义项拆分，每个义项独立配释义、说明、双速点读例句与复习操作。
- **掌握进度**：词库区分“未学习 / 学习中 / 已掌握”，可一键加入今日复习或标记已掌握；已掌握词条会从 FSRS 到期队列中排除。
- **精准纠错**：每轮最多一张轻量纠错卡，对比原话与地道表达，支持跟读。
- **场景通关**：AI 识别核心任务完成与道别，将场景标记通关、展示结算卡，并一键进入下一未通关场景。
- **卡壳救场**：按语境即时给出“继续聊 / 礼貌道别”两条可点读接话建议。
- **FSRS 复习**：自动积累卡壳词汇与语法错题；复习卡默认遮住释义和例句，先主动回忆再揭晓，支持“再练一次”和“已记住”。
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
│   ├── data/                # 场景、发音、语法模块、词库与扩展词库数据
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
- `NEXT_PUBLIC_API_BASE_URL`：前端直连后端地址（构建时写入）；默认留空使用相对 `/api`（由 Next.js 重写代理），Android 联调示例：`http://192.168.1.20:8000`。

## 主要接口

- `POST /api/chat/start`：AI 主动开场，无需用户先开口。
- `POST /api/chat/turn`：文本 / 语音对话并返回严格 JSON 纠错结果。
- `POST /api/chat/rescue`：卡壳时生成“继续聊 / 礼貌道别”两条接话建议。
- `POST /api/grammar/practice/generate`：按语言、模块/语法点和已有题干，调用 DeepSeek 生成 3～5 道带详细解析的新练习（`count` 默认 3，词性指南传 5）。
- `GET /api/progress` / `POST /api/progress/complete`：读取或手动完成场景进度。
- `GET /api/scenarios?lang=ko`：12 周场景与 3 句战前热身。
- `GET /api/vocab/due`：今日 FSRS 到期词汇。
- `GET /api/vocab/terms?lang=ko`：当前语言已收藏词条及 `learning / mastered` 状态，用于展示“已在词库 / 已掌握”。
- `POST /api/vocab/add`：手动加入词条并立即到期；重复词返回 `already_exists=true`。
- `POST /api/vocab/master`：标记词条已掌握，写入记忆库并移出今日复习队列。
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
npm run validate:content
```

`validate:content` 会编译并统计双语词库总量、等级 × 主题分布、重复词条、缺失字段，以及语法模块 / 语法点 / 例句 / 练习题数量、母语者思维覆盖、语法例句查重、练习选项与填空题干/答案完整性、关系图边与卡片 1–2 条核心关系校验，以及英语词性指南的四大板块、141 组示例、17 道内置题与解析字段校验。目标不达标或存在重复/缺失时脚本会以非零状态退出。

## 浏览器说明

`SpeechRecognition` 需要安全上下文：`localhost` 或 HTTPS。手机通过局域网 HTTP 打开时，麦克风可能不可用，可直接展开键盘输入兜底。TTS 使用浏览器原生 `speechSynthesis`，无额外服务依赖。

## Android APK（Capacitor）

项目已接入 Capacitor Android（App 名称：`小宝语言学习`，包名：`com.xiaobao.languagelearning`），全部词库、语法、发音、词性内容与内置练习会随 APK 离线打包；连接手机与电脑同一局域网后，可配置电脑 IP 联调 AI 对话、FSRS 复习与按需出题。

### 云端自动构建（GitHub Actions）

推送代码到 `main` 后会自动触发 [.github/workflows/android-apk.yml](.github/workflows/android-apk.yml)，也可在 GitHub Actions 页面手动运行 `Build Android APK`：

- 手动触发时可在 `api_base_url` 填入电脑局域网地址，例如 `http://192.168.1.20:8000`；留空则使用静态离线内容（API 走相对 `/api`）。
- 构建产物 `app-debug.apk` 上传为 Artifact：`xiaobao-language-learning-debug-apk`，保留 14 天。
- 下载路径：Actions 本次运行页面底部 **Artifacts** → `xiaobao-language-learning-debug-apk` → 解压 ZIP → 安装 `app-debug.apk`。

### 局域网联调

电脑端启动后端监听所有网卡：

```bash
uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

确认防火墙允许 8000 端口，并在 GitHub Actions 手动触发 APK 构建时把 `api_base_url` 设为 `http://电脑局域网IP:8000`。后端 CORS 已允许 Capacitor WebView（`http://localhost`、`capacitor://localhost`）及私有局域网来源；Android 已启用 `usesCleartextTraffic` 与 `network_security_config` 允许局域网 HTTP 明文请求。

本地验证静态导出与同步 Android 工程：

```bash
cd frontend
npm run build:capacitor
npx cap sync android
```

如需本地打包 APK，需安装 Java 17 与 Android SDK 后执行：

```bash
cd frontend/android
./gradlew assembleDebug
```

## 安全

- `.env`、`backend/.env`、SQLite 数据库、`node_modules/`、`.next/`、虚拟环境与构建产物均已加入 `.gitignore`。
- 仓库不提交任何 API Key；请使用 `backend/.env.example` 在本地创建 `backend/.env`。
