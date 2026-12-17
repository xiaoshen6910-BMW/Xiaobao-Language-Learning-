# MINGLE 90 · 前端

Next.js 16 + React 19 + TailwindCSS 4 的韩语 / 英语听说读教练界面，适配桌面端和手机浏览器。

## 已实现

- **顶部双语切换**：韩语 `ko` / 英语 `en` 独立选择场景并加载对应的到期复习队列。
- **深色 / 浅色主题**：顶部日/月按钮即时切换；默认浅色，选择持久化到浏览器 `localStorage`。
- **12 周场景地图**：从默认 36 个生存场景中按周浏览；桌面端常驻左栏，手机端使用抽屉。
- **战前 3 句热身**：进入空对话场景时展示当前语言的 3 句救命短句，支持 1.0x / 0.75x 点读。
- **AI 主动开场**：点击“听熟了，让 AI 先开口”调用 `/api/chat/start`，AI 自动说第一句。
- **新手跟读提示卡**：输入框上方默认展开，展示中文提示、可直接跟读的目标句、中文意思和双速点读。
- **顶部模块导航**：场景实战 / 发音全库 / 语法精讲 / 词性指南（仅英语）/ 必备词库一键切换，桌面与手机均可使用；今日复习面板跨模块常驻。
- **完整发音全库**：韩语 21 元音、19 辅音分组、7 大收音、6 大音变与句尾语气节奏听辨（字面 vs 实际听感对比）；英语 48 个 IPA、25 组自然拼读（含 ay/ey、aw/au、ar/er/ir/or/ur、ck/ng/qu、kn/wr 哑音与 ea 多读音对比）、5 组重音弱读（to/for/of/can/and 弱读强读对比、双音节重音辨词性、焦点重音）与 13 组连读音变（元音+元音滑音、不完全爆破、hafta/gimme/lemme/outta/dunno 等高频缩略）；全部符号、例词与例句可点读，支持 1.0x / 0.75x。
- **语法精讲**：韩语 8 大模块 42 个语法点、英语 8 大模块 56 个语法点（第 1 模块双宾语与宾语补足语；第 2 模块 was/were、used to、频率副词与已定将来安排；第 3 模块一般过去时 vs 现在完成时与被动语态跨时态结合；第 4 模块 might/may/must be/can't be 推测与 should/could have done 遗憾；第 5 模块可数不可数随语境变化、反身代词、one/ones 与 it 指代；第 6 模块 for/since/by/until、空间方位介词与固定搭配；第 7 模块助动词分工、比较级程度修饰、How 问句、简短附和与反义疑问句；第 8 模块定语从句省略与听感断句、so (that) 目的、句尾 though、口语话语标记，并支持按“从句拼接 / 句型框架 / 口语衔接”分组筛选；另含主动/被动焦点切换与口语连接/存在句型）；采用“全局关联总图 → 模块细目关联图 → 语法点详情与练习”三级下钻，关系统一按“起点模块 → 目标模块”解读，总图顶部用白话图例解释前置依赖 / 递进组合 / 关联应用，每张卡片只保留 1–2 条核心关系与一句白话说明，带面包屑和“返回上一层”。每个点包含“中式直觉 vs 母语者思维”对比、脑内画面、中文解释、造句公式、易错对比、至少 3 句可点读例句和 3 道随堂练习。每点可点击“生成 3 道新练习”调用 AI 追加新题，失败显示具体原因与“重试生成”；“点读正确句”把正确答案代入题干占位符并清理空白/干扰符号后完整朗读；支持点读选项、即时详细解析、得分和重新练习；答错自动加入 FSRS。
- **英语词性判断指南**：核心三步法（看词尾规律 + 看句子坑位 + 结合语境搭配）与四大系统板块：高频词尾后缀（含 `-ly` 形容词陷阱与跨界词尾）、句子坑位定位、兼类词/双音节重音切换、词族打包记忆；141 组 1.0x/0.75x 可点读示例与防踩坑提醒。内置 17 道四类梯度练习（5 词尾 + 4 坑位 + 4 兼类 + 4 词族），每题支持完整句 1.0x/0.75x 点读、即时批改、详细解析、加入今日复习与答错自动回流 FSRS；“再生成 5 道新练习”复用 DeepSeek 练习接口并传入已有题干去重。
- **分级词库**：双语合计 10,000 词。英语 5,000 词（基础生存 1,200 / 雅思核心 2,000 / 托福学术 1,800），韩语 5,000 词（基础生存 1,200 / 日常进阶 2,000 / 中高级 1,800）。10 大主题在每个等级下均有 120–200 词；支持等级、主题、词根/关键词搜索分页与词根索引浏览。点击词根打开词根档案与同根词群，点击详情查看词条/多义项完整解释；多义项词按词性/释义拆分，每个义项独立配双速点读例句与复习操作。
- **盲听气泡**：AI 回复与中文翻译默认毛玻璃遮罩；新回复自动调用 `speechSynthesis` 朗读。
- **朗读控制**：正常重听、0.75x 慢速、揭开/重新遮住文字。
- **认读点读**：揭开后按 `reading_highlights` 高亮词块；点击后单独慢读，并展示音变/重音提示和中文释义。
- **纠错诊断卡**：`correction.has_error=true` 时显示原话、地道表达、中文提示和跟读按钮。
- **免打字输入**：浏览器原生 `SpeechRecognition` 长按说话、实时显示转写、松开发送；不支持麦克风时可展开键盘输入。
- **场景通关闭环**：AI 判定任务完成且用户道别后，隐藏跟读卡/输入区，展示通关结算、生词/纠错统计，并可进入下一未通关场景或重练。
- **卡壳救场**：一键请求当前语境的“继续聊 / 礼貌道别”两条接话参考，支持中文翻译与双速点读。
- **手动结束**：随时结束当前场景并直接查看复盘结算。
- **FSRS 复习闭环**：拉取 `/api/vocab/due`；对话、语法错题 / 例句和词库收藏都会写入记忆库。复习卡默认遮住释义和例句，先主动回忆再揭晓；已掌握词条会从到期队列排除。
- **响应式布局**：手机端顶部紧凑导航、左右抽屉、底部安全区适配；桌面端三栏工作台。

## 启动

后端需先运行在 `http://127.0.0.1:8000`。在仓库根目录：

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

打开 <http://localhost:3000>。

如果从手机访问，Next.js 默认监听 `0.0.0.0`，直接打开终端提示的 Network 地址，例如：

```text
http://192.168.1.20:3000
```

`/api/*`（以及兼容保留的 `/backend-api/*`）由 Next.js 服务端重写代理到 `BACKEND_API_URL/api/*`，因此 Web 端手机不需要直接访问电脑的 `127.0.0.1:8000`，也不会产生跨域问题。

### 麦克风与 HTTPS

浏览器原生 `SpeechRecognition` 只在安全上下文可用：`localhost` 或 HTTPS。手机通过局域网 `http://192.168...` 打开页面时，麦克风可能被浏览器禁用，键盘兜底仍可正常使用。

需要手机端语音输入时，使用可信 HTTPS 访问前端，例如反向代理、内网证书或隧道服务；也可以尝试：

```bash
npm run dev:https
```

自签名证书仍可能被手机浏览器判定为不安全，必要时需要在手机上信任证书。

## 环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `BACKEND_API_URL` | `http://127.0.0.1:8000` | Next.js 服务端代理目标 |
| `NEXT_PUBLIC_API_BASE_URL` | 空（使用相对 `/api`） | 前端直连后端地址（构建时写入），Android/LAN 示例 `http://192.168.1.20:8000` |
| `BUILD_TARGET` | 空 | 设为 `capacitor` 时 Next.js 静态导出到 `out/` |
| `ALLOWED_DEV_ORIGINS` | 自动检测本机 IPv4 | 额外的 Next dev HMR 来源，逗号分隔 |

## 实现说明

- **接口**：调用 `POST /api/chat/start`、`POST /api/chat/turn`、`POST /api/chat/rescue`、`GET /api/progress`、`POST /api/progress/complete`、`GET /api/vocab/due`、`GET /api/vocab/terms`、`POST /api/vocab/add`、`POST /api/vocab/master`、`POST /api/vocab/review` 与 `POST /api/grammar/practice/generate`。
- **代理**：`/api/*` 与兼容的 `/backend-api/*` → `http://127.0.0.1:8000/api/*`；设置 `NEXT_PUBLIC_API_BASE_URL` 时前端直接请求 `${NEXT_PUBLIC_API_BASE_URL}/api/*`。
- **学习内容数据**：发音内置在 `data/pronunciationGuide.ts`；语法按语言和 8 个模块拆分在 `data/grammar/`（含 `nativeMindset.ts`、`moduleGraph.ts`）；词库基础数据在 `data/vocabularyLibrary.ts`，扩展词条在 `data/vocabularyExtra.ts`，等级词库分片、词根档案与多义项数据在 `data/vocabulary/`。全部无额外网络请求（AI 出题除外），点读使用浏览器原生语音。
- **会话**：每个 `语言 + 场景` 拥有独立对话；切换语言或场景不会串台，也不会丢失当前会话。
- **自动朗读**：AI 新回复到达后自动播放；部分移动浏览器会限制程序化语音，仍可点击“重听”手动触发。
- **场景数据**：`data/scenarios.json` 是后端配置的前端副本。后端场景变更后可运行：

```bash
npm run sync:scenarios
```

- **无 TTS 服务依赖**：朗读使用浏览器原生 `speechSynthesis`，点读无需额外网络请求。
- **无录音上传**：语音输入由浏览器识别为文本，再以 JSON 发送给后端；不向后端上传音频。

## Android APK（Capacitor）

- 配置文件：`capacitor.config.ts`（App 名称 `小宝语言学习`，包名 `com.xiaobao.languagelearning`，`webDir: "out"`）。
- 静态导出：`npm run build:capacitor`（`BUILD_TARGET=capacitor next build` + 静态后处理，输出到 `out/`），全部内置学习内容离线可用；常规 `npm run build` 仍为 Web 模式。
- 旧版 Android WebView 兼容：
  - `postprocess-capacitor.mjs` 会展开 Tailwind v4 的 `@layer`、为 `dvh` 补充 `vh` 回退，并在每个导出 HTML 的最前面注入 `globalThis` / `Object.fromEntries` / `Array.prototype.flat(flatMap)` / `Array.prototype.at` / `Object.hasOwn` / `URL.canParse` / `Promise.allSettled` / `Promise.prototype.finally` / `replaceAll` / `matchAll` / `trimStart(trimEnd)` / `Symbol.asyncIterator` / `Symbol.prototype.description` / `Element.prototype.scrollTo` / `queueMicrotask` 兼容脚本。
  - `package.json` 的 `browserslist` 将客户端 JS 转译到 Chrome 60+ 语法目标，避免旧 WebView 因 ES2022 类静态块解析失败而无法水合。
  - 静态资源使用相对路径 `assetPrefix: "./"`，避免 Capacitor 本地服务下资源 404。
- 运行时兼容：滚动逻辑改用 `scrollTop` 与 `safeScrollIntoView` 安全封装，不再依赖旧 WebView 缺失的 `Element.scrollTo`；TTS/语音识别与存储访问均做异常隔离；初始化失败时兜底页展示错误类型与精简错误消息，便于真机排查。
- 离线/异常响应兜底：`lib/api.ts` 会拒绝空响应、非 JSON HTML 200 响应及非对象 JSON；进度 `completed_scenarios`、复习队列 `items`、词库 `terms/items`、聊天高亮/纠错/新词、接话建议以及 AI 生成练习题均在写入状态前完成数组与字段归一化，无后端或离线静态模式下自动回退为空数据，不阻塞首屏初始化。
- Android 原生语音朗读：`MainActivity` 注册 `NativeTtsPlugin`（Android 系统 `TextToSpeech` 引擎，Manifest 已声明 `TTS_SERVICE` queries）；`useSpeechSynthesis` 在 Capacitor Android 下调用原生插件，Web 端继续使用浏览器 `speechSynthesis`。缺少语音引擎/语音包时展示 App 友好提示，不使用浏览器专属文案；提示条以正文上方的内联状态栏展示，不再悬浮遮挡例句。词性指南长句例句在移动端自动改为“句子在上、倍速按钮在下”的换行布局。
- 同步 Android 工程：`npx cap sync android` 或 `npm run cap:sync`。
- Android 工程已配置 `android:usesCleartextTraffic="true"`、`network_security_config.xml` 允许明文 HTTP，以及 WebView 媒体播放/DOM Storage 支持；TopBar 已适配顶部/左右/底部安全区，并在 320px 窄屏下压缩间距、保持品牌标识与全部导航 Tab 可见。
- 云端 APK：推送 `main` 或手动触发 `.github/workflows/android-apk.yml`，可输入 `api_base_url`（如 `http://192.168.1.20:8000`）；Artifact 名称 `xiaobao-language-learning-debug-apk`，保留 14 天，解压下载后安装 `app-debug.apk`。
- 局域网联调时后端需监听 `0.0.0.0:8000`：`uvicorn backend.main:app --host 0.0.0.0 --port 8000`；后端已允许 Capacitor 与私有局域网 CORS 来源。

## 检查

```bash
npm run lint
npm run typecheck
npm run build
npm run validate:content
```

`validate:content` 会统计双语词库总量、等级 × 主题矩阵、重复词条和缺失字段，并输出语法模块 / 语法点 / 例句 / 练习题 / 母语者思维数量，同时校验语法例句查重、练习选项与填空题干/答案完整性、关系图边合法性、卡片 1–2 条核心关系及统一 `A → B` 方向，并校验英语词性指南四大板块、示例、内置 15+ 题与解析字段；任何目标不达标或重复/缺失都会以非零状态退出。
