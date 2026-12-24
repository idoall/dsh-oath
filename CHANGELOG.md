# 更新日志 / Changelog

## [0.11.1] — 2026-12-24

### 兼容 DSH 0.4.0 预发布线

- 将 DSH 兼容范围调整为 `>=0.2.3-alpha.4 <0.4.0`：覆盖 `0.4.0` 的全部预发布版本（`0.4.0-alpha.1`、RC 等），不再需要为每个 RC 单独升级插件；`0.4.0` 正式版暂不提前放行。
- 适配 DSH 0.4 的工作区环境模型：工作区成员校验在 `Workspace.path` 移除后读取默认环境的主目录；旧版 `path` 继续兼容。
- 适配 DSH 0.3.0-rc.4+ 的 `agent/request-finish` 模型请求结束事件，保留旧版 `agent/request-error` 监听；仅在失败结束后按原有策略切换执行回退模型，成功结束直接交还宿主。
- 已使用本机 DSH `0.4.0-alpha.1` 类型声明检查源码，并在隔离 profile 中验证安装、组合与启动无插件错误。
- 详细说明见 [docs/releases/v0.11.1.md](docs/releases/v0.11.1.md)。

## [0.11.0] — 2026-12-21

### 去掉会话接力，围绕前缀缓存与可观测性收敛

- 删除会话接力（`guard.breathe` / Session Relay）整条链路：宿主操作、客户端按钮与确认文案、双语文案、旧测试与当前文档指引；理由是换新会话不继承提示词前缀缓存，只剩清空历史的作用。
- 审阅者与裁决者共用同一系统提示词与材料前缀，角色指令移到末条用户消息；严格模式先跑第一位审阅者暖前缀，再并行第二位与第三位；判官、视觉取证与预检调用使用稳定的合成会话标识。
- 里程碑审阅、视觉取证与预检记录未缓存输入、输出、缓存读取、缓存写入四桶用量；里程碑报告、预检明细与完成汇总显示缓存命中率与审阅/裁决/视觉取证 Token（未知显示“—”）。
- 督导完整规则改挂独立系统提示词分段，每轮只追加一行短提醒；主会话成功压缩上下文后补一条当前任务指针。
- 中英文 README 与用户指南增加短目标档位指引，并同步当前设计参考与决策记录。
- 详细说明见 [docs/releases/v0.11.0.md](docs/releases/v0.11.0.md)。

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
