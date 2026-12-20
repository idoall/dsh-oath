# 更新日志 / Changelog

## [0.10.4] — 2026-12-20

### README 与用户指南改版

- 以全新插件视角重写中英文 README 与用户指南：聚焦「为什么需要 Oath」、交接 Action Card、SupervisorDock、确定性验收、会话接力与安全合并，减少过时的内部说明。
- 同步更新版本号、文档元数据与发布说明。
- 详细说明见 [docs/releases/v0.10.4.md](docs/releases/v0.10.4.md)。

## [0.10.3] — 2026-12-20

### DSH 兼容范围更新

- 将 DSH 兼容范围调整为 `>=0.2.3-alpha.4 <0.3.1-0`：覆盖 `0.3.0` 的所有 RC 与正式版，以及更早的受支持版本；不再需要为 `0.3.0` 的每个 RC 单独升级插件。
- 已使用本机 DSH `0.3.0-rc.4` 的类型声明完成源码类型检查，并验证本机 web profile 能正常组合加载插件；完整发布检查通过。
- 详细说明见 [docs/releases/v0.10.3.md](docs/releases/v0.10.3.md)。

## [0.10.2] — 2026-12-18

### README 截图、白话说明与会话接力术语

- 中英文 README 增加交接 Action Card 与 SupervisorDock 的真实插件界面截图，并为每张图配上功能说明。
- 增加「Why Oath / 为什么需要 Oath」白话对照章节，说明 Oath 相对原生 DSH 的亮点、适用场景与简单任务不需要硬上的边界。
- 督导栏按钮、确认/失败提示、新会话标题与冷启动提示统一为「会话接力 / Session Relay」，同步清理 README 与用户文档中的旧称；保留内部兼容标识与历史接口。
- 详细说明见 [docs/releases/v0.10.2.md](docs/releases/v0.10.2.md)。

## [0.10.1] — 2026-12-12

### Oath 品牌与包身份迁移

- 包名、bundle / loader 身份、Host / Client 名称、locale 命名空间、HTTP 路由、设置键与动作 ID 从 `dsh-context-redline` 迁移为 `dsh-oath`。
- 运行时技能入口从 `context-redline-handoff` 改为 `oath-handoff`，从 `context-redline-execution` 改为 `oath-execution`。
- 数据目录改为 `$DSH_HOME/dsh-oath/`；旧 `$DSH_HOME/dsh-context-redline/` 的数据通过符号链接继续可用。
- 清理与当前 Oath 插件无关的历史证据、旧版原型、旧截图、历史档案、旧发布说明和旧设计稿；历史内容保留在 git 历史中，许可证与上游归属文件保留。
- 同步 README、当前文档、测试与发布元数据；通过 `v0.10.1` tag 由 GitHub Actions 自动发布到 npm。

### DSH 0.3 兼容

- 支持 DSH `>=0.2.3-alpha.4 <0.4.0-0`，修复 DSH `0.3.0` 预发布线被跳过的问题；补齐 `@deepseek-ai/dsh-session-projection` peer 依赖。
- 详细说明见 [docs/releases/v0.10.1.md](docs/releases/v0.10.1.md)。
