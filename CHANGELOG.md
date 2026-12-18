# 更新日志 / Changelog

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
