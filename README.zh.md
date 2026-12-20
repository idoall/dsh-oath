<h1 align="center">Oath · 守约</h1>

<p align="center"><strong>让 AI 长跑守住目标。</strong><br>面向 DeepSeek Harness 的插件：把长任务变成一份可核对的交付合同，用证据验收，并在督导栏里随时接手和掌舵。</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-oath"><img src="https://img.shields.io/npm/v/dsh-oath?label=npm&color=CB3837" alt="npm 版本"></a>
  <a href="https://github.com/idoall/dsh-oath/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT%20AND%20Apache--2.0-0F172A" alt="许可证"></a>
</p>

<p align="center"><a href="https://github.com/idoall/dsh-oath/blob/main/README.md">English</a> | 中文</p>

<p align="center">
  <a href="#为什么需要-oath">为什么需要 Oath</a> ·
  <a href="#能做什么">能做什么</a> ·
  <a href="#截图">截图</a> ·
  <a href="#当前状态2026-12-18">当前状态</a> ·
  <a href="#安装">安装</a> ·
  <a href="#使用">使用</a> ·
  <a href="#边界">边界</a> ·
  <a href="https://github.com/idoall/dsh-oath/blob/main/CHANGELOG.md">更新记录</a>
</p>

> DeepSeek Harness 社区插件。它不修改 DSH 源码，也不改写来源会话日志。
>
> **源码版本 `0.10.3` — 支持 DSH <!-- dsh-range:start -->`>=0.2.3-alpha.4 <0.3.1-0`<!-- dsh-range:end -->。** 使用 <!-- dsh-baseline:start -->`0.2.3-alpha.4`<!-- dsh-baseline:end --> 完成构建与回归测试；自 `0.10.1` 起支持 DSH `0.3.0` 的预发布版本；要求 Node.js `^24.22.3 || >=26.13.1`。

DSH 兼容范围截止到 `0.3.1` 之前，覆盖 `0.3.0` 的全部 RC 与正式版。官方在 `0.3.0` 线上继续发布新 RC 时，不需要跟着发新版插件。

## 为什么需要 Oath

DSH 原生 Agent 已经擅长听懂需求、读写文件、调用工具；Oath 要补的是另一件事：给长任务一份白纸黑字的「交付合同」，再配一个不会自己给自己打分的验收过程，让 AI 不能只靠一句“我做完了”就交差。

可以这样理解：原生 DSH 像一位能力很强的工程师；Oath 像开工前和你签好验收单、开工后拿着清单逐项检查的现场监理。开工前，你确认“怎样才算做完”以及“只准动哪些文件”；运行中，Oath 看命令结果和磁盘上的证据来验收，而不是让同一个模型自己给自己判卷。长跑途中遇到跑偏、卡住、额度或限流问题、会话太长，或者想换一个更合适的模型，你都能接手处理，不必从头重来。

### 和原生 DSH 相比，特别在哪

| 你真正关心的事 | 原生 Agent 的常见体验 | Oath 多做了什么 |
| --- | --- | --- |
| 目标说清楚，不跑偏 | 在对话里描述目标，任务一长，模型可能忘记细节或自己改口 | 一张可先检查的**交接 Action Card** 冻结目标、验收标准、纪律、任务表和允许改动的文件范围；发车前先做只读预检 |
| “做完了”真的算数 | 由模型自己判断工作是否看起来完成 | Oath 用确定性规则逐项验收：改动范围、证据文件、探针命令、冻结卡是否被改过；只有任务声明范围内的改动才能提交 |
| 不偷偷改别的地方 | 一句大范围指令，可能带来你没想到的改动 | 每个任务必须声明写域（scope）；越界改动会被拒绝；严格模式由宿主按卡片形状判定，不靠人手动打开开关 |
| 长任务能一直跑下去 | 一个会话越拖越长，成本高、上下文乱、容易丢线索 | 支持**会话接力**：同一个运行、工作树和任务台账，换一个干净的新指挥会话继续干 |
| 过程看得见，也接得住 | 多数时候只能等，发现不对再发一条消息问 | **SupervisorDock 督导栏**直接显示状态、进度、当前任务、模型路由与阻塞原因，并在这里暂停、继续、回退或切换模型 |
| 收尾和合并更安心 | 自己复制结果、切换分支、手工合并 | 提供完成汇总、工作树合并预览与确认、清理操作；Oath 自己绝不执行 `push` 或打 tag |

**最适合：** 要改多个文件、耗时较长、需要按测试或命令验收、希望每一步都留下证据，或者要交给别人复核后再合并的任务。

**简单任务不用硬上：** 改一个错别字、问一个问题、一次很小的单步修改，直接用原生 DSH 更快；Oath 会增加一次“确认计划”和运行台账，这对长任务是好事，对小事则是额外的麻烦。

Oath 以 DSH 插件的方式安装，不修改 DSH 源码，也不改写你已有的会话历史。

## 截图

下面的截图展示真实的 Oath 插件界面，使用示例会话数据。

<p align="center">
  <img src="https://raw.githubusercontent.com/idoall/dsh-oath/main/assets/screenshots/handoff-action-card.png" alt="对话中的 Oath 交接 Action Card" width="760">
</p>

**交接 Action Card。** `oath-handoff` 在回答末尾返回一张对话内原生卡片：冻结的目标、任务数与探针数、监督/评估模型与执行模型行、视觉取证模型行、开关、预估花费，以及「预检并创建」操作。卡片先显示静态预检结果；预检红灯会禁用创建，预检不通过的卡片不能发车。

<p align="center">
  <img src="https://raw.githubusercontent.com/idoall/dsh-oath/main/assets/screenshots/supervisor-dock.png" alt="输入框上方的 SupervisorDock 显示暂停的督导运行" width="760">
</p>

**SupervisorDock。** 输入框上方的督导栏是查看与干预督导运行的唯一入口：显示运行状态与进度、护栏档位、当前任务、评估/执行模型路由，以及「继续运行」/「回退并重开任务」操作。示例为了看清界面，把暂停状态的督导栏展开显示；运行中默认收起为一行，阻塞、完成或异常时自动展开一次。

## 能做什么

- **交接技能与 Action Card。** 运行时技能 `oath-handoff` 把目标变成一份冻结的 L2 督导运行包：首条任务、目标、验收标准、执行纪律、四列任务表（任务 ID、标题、验收、必填写域 scope）、不经 shell 的逐 token 探针，以及每项一句理由的决策表。宿主支持 Action Cards 时，同一条回答末尾附原生 `action-card` 块（`action: dsh-oath:supervised-handoff`），在对话内渲染为可点卡片：目标、任务数与探针数，监督/评估模型、执行模型与视觉取证的模型行及推理等级，可展开的高级评估/执行回退模型，以及开关。点「预检并创建」走只读的 `guard.preflight` → `guard.prepare` → `anchor.start`，创建唯一一个零历史 L2 会话；全程不需要复制文本，预检红灯挡住发车，已记录 `launched` 后不会重复创建。一次定时排期（立即执行或仅一次定时）复用同一条管线。宿主不支持 Action Cards 时 JSON 只作为纯文本展示；旧确认框已下线，不再有替代弹窗。
- **SupervisorDock。** 唯一督导操作面位于输入框上方（`conversation.input.dock`，id `redline-supervisor`）：显示运行状态、阻塞原因行、停机文案、`hostGoal` / 暂停提示、模型与推理等级切换、动作错误提示、任务完成汇总，以及工作树合并与清理区。支持二次确认的继续/人工放行与回退、长跑**会话接力**（同一个 `runId`、工作树与 `tasks.json` 的干净新指挥会话），以及执行/评估模型切换。写动作受 `mergeActionBus` 并发互斥保护，回合进行中（`turnOpen`）禁用并说明原因。
- **任务验收是确定性的。** 六项检查决定一个任务，全程没有模型参与：改动不出本任务声明的 scope；验收项点名的证据文件存在且非空；配置的探针全部由插件判定通过：本轮执行，或沿用上一轮结论（工作区没变的重复审计不重跑），退出码 0；项目冒烟命令（卡上有声明时）通过；冻结卡哈希未变（冻结的探针定义一并核对）；本任务在 `evidence/` 之外至少有一条真实改动，且 `kind:'docs'` 的任务，每一处改动只能是 `.md` 或落在 `evidence/` 里。任一项不过，任务保持 `IN_PROGRESS`，缺什么写进台账并追加一条导航消息——`notes.md` 只是自由记录，不再是机器判定依据。L2 运行目录与台账的其余规则见下文「边界」。
- **上下文体检模块（已解耦、保留）。** 体检卡、Hook 与样式表保留在仓库中，已与旧面板和草稿表彻底解耦。`diagnostic.read` 可额外返回 `overriddenKeys` 与 `turnOpen`（严格校验；省略这些字段的老宿主仍兼容）。模块与完整测试保留，但**本轮不注册临时诊断 UI 入口**，等待后续独立入口挂载。
- **宿主兼容壳。** 宿主保留旧草稿 / 载体 / 督导 / Action Card / 排期 / 投影 / 诊断 RPC 与 `node.read`，旧浏览器 bundle 仍能调用；`host/config.ts` 的 5 个面板偏好字段保留兼容定义。不再注册任何旧面板 UI。

## 当前状态（2026-12-18）

**仓库状态。** Oath 是原先以 `dsh-context-redline` 发布的插件的新名称与新仓库。包、bundle、locale、动作与技能身份已改为 `dsh-oath`；部分内部 `redline` 标识保留以保持兼容。npm 上的 `dsh-oath` 当前版本是 `0.10.3`。开发在 `dev` 进行，`main` 只接收正式发布的合并。

旧 Context 面板已**正式下线**：顶部 `conversation.view` tab、右侧栏 `sidebar.right.pane.tab`、回复跳转 `conversation.chat.assistant-actions`、`/redline` 斜杠命令与 `conversation.input.overlay` 浮层弹窗、旧弹窗确认框以及 5 项面板专用设置卡全部删除。客户端入口现在只注册双语词典、`makeViewKit`、`SupervisorDock` 与可选的 `actionCards` 交接卡片；原状态卡的督导能力已迁入 `SupervisorDock`。诊断模块已解耦保留，**没有临时诊断入口**；宿主兼容壳保留。门禁提供防回流守卫：`scripts/namespace-contract.mjs` 要求客户端所有 slot id 均为 `redline*` 且不注册 4 个退役 slot；`scripts/css-closure.mjs` 核心闭包检查不弱化、旧标记类白名单清零；`scripts/check-release-ready.mjs` 递归扫描 `src/client` 下全部 `.ts/.tsx` 的临时探针；`scripts/i18n-orphans.mjs` 要求零孤儿键；`scripts/check-docs.mjs` 校验当前文档与双语 README。详见 [docs/26](https://github.com/idoall/dsh-oath/blob/main/docs/26-action-card-first.md)。

## 安装

npm 上的正式包已可直接安装：`dsh plugin --profile web add dsh-oath@0.10.3`（或 `dsh plugin --profile web add dsh-oath` 安装最新版）。本地开发仍使用下面的流程。

需要 DeepSeek Harness <!-- dsh-range:start -->`>=0.2.3-alpha.4 <0.3.1-0`<!-- dsh-range:end -->（最低 <!-- dsh-baseline:start -->`0.2.3-alpha.4`<!-- dsh-baseline:end -->）以及 Node.js `24.22.3+`（26.x 系列为 `26.13.1+`）。

本地开发：

```sh
pnpm install
pnpm run build
dsh plugin --profile web add "link:$(pwd)"
```

`pnpm install` 会通过 `prepare` 钩子构建，所以被 gitignore 的 `lib/` 在安装后不会缺。以 `link:` 安装时 pnpm 不会运行被链接包的脚本，改动源码后需手动 `pnpm run build`。安装或宿主代码更新后，由用户本人重启 `dsh web`。

卸载命令为：

```sh
dsh plugin --profile web remove dsh-oath
```

卸载插件不会自动删除 `$DSH_HOME/dsh-oath/` 中的本地草稿和操作台账。

## 使用

1. **给目标。** 说清要达成的结果、硬约束与完成标志。
2. **出卡。** 说“用 oath-handoff 技能”。技能先做只读实证，没定的事先问人（每题给推荐答案），输出四字段模板与任务表、探针和决策表；宿主支持 Action Cards 时回答末尾带对话内交接卡。
3. **核对卡片。** 选择执行/评估模型、推理等级与回退模型，需要时启用视觉取证并选多模态 witness。`danger-full-access` 默认勾选；检测到 git 仓库时独立 worktree 默认勾选、可取消。严格模式只读显示且由宿主按卡片形状判定（含引入声明、两个及以上任务、或使用隔离工作树即开启）。
4. **预检并创建。** 卡片自动预检，并提供「仅预检」与「预检并创建」；红灯禁用发车，黄灯提示；预检失败或不可读按 fail-closed 处理。也可选择一次未来定时排期。
5. **执行与监控。** 插件跑探针与六项确定性验收，模型只在里程碑与最终收口出现；在输入框上方的 **SupervisorDock** 查看状态并干预。
6. **完工。** 全部任务 `DONE` 且运行 `completed` 后，SupervisorDock 显示完成汇总与合并确认：选目标分支、预览、确认本地 `--no-ff` 合并（绝不 `push` / 打 tag）；按提示在主仓重建 `lib/`，并由用户重启 `dsh web`。已合并运行可用 SupervisorDock 的显式清理动作（前置闸门通过才可点）。
7. L2 是唯一产品路径。L0 / L1 宿主能力仅作兼容与历史台账保留；旧面板下线后，**本轮没有新建 L0 迁移或旧规则卡的界面入口**。

SupervisorDock 操作、发车预检、工作树与合并、体检规则的完整说明见[用户指南](https://github.com/idoall/dsh-oath/blob/main/docs/12-user-guide.md)。

## SupervisorDock 督导卡

SupervisorDock 是唯一督导界面，位于输入框上方；运行中收起为一行，完成、阻塞或异常时自动展开一次。它只读宿主摘要字段，不复制判据：

- **阻塞原因：** `supervisorControls.tsx` 渲染六类分类（`infra-timeout`、`infra-quota`、`evidence-gap`、`drift-detected`、`scope-violation`、`human-gate`）、建议动作与绑定按钮；未知分类只显示通用文案，不猜按钮。
- **停机与恢复：** 停机文案逐字来自宿主；继续/人工放行与回退需两次点击确认；审阅阻塞提供「回退并重开任务」与「人工放行本轮」。回合进行中（`redline/turn-open`）禁用动作并写明原因；失败时在错误区保留宿主原因。
- **模型与会话接力：** 按建议行切换执行/评估模型；会话接力用同一个运行开一个干净、零历史的新指挥会话（两次点击确认、重试幂等、失败回滚）。
- **hostGoal、完成汇总与合并：** 宿主 goal 暂停/停止时显示「继续运行」；完成后汇总主会话与递归子会话的墙钟耗时和 Token（不可读标出且绝不算 0）。内嵌的 `WorktreeMergeArea` 处理预览、本地合并、冲突/脏树/令牌过期提示、清理闸门与合并后的 `lib/` 重建提醒。
- **并发：** 所有写动作先查 `mergeActionBus` 并取得 owner token；迟到回包按代次丢弃；展开、折叠、轮询与会话切换会清零所有二次确认态。

## 上下文体检

只读的**上下文体检 V1**模块保留并与旧面板、草稿表、`readTurnState` 解耦。卡片与 Hook 消费 `diagnostic.read`（`report` + `decisions`，可选 `overriddenKeys` / `turnOpen`）；未接受的建议不改变投递，只有明确的 trim / keep / dismiss 才写插件本地决定，最终确认的全文仍是唯一投递权威。`onLocate` 纯可选——缺失时定位直接按身份读取全文，不伪造定位成功；「本次不迁移」确认框按 `findingId` + `key` 双匹配，同一来源的多个 finding 不串框。**本轮不注册临时诊断入口**，模块与测试保留，等待后续独立宿主入口挂载。合同见[上下文体检 V1 合同](https://github.com/idoall/dsh-oath/blob/main/docs/19-context-diagnostics-v1.md)。

## 边界

- 不改写或删除来源会话历史。
- 系统提示词和工具定义由目标预设拥有；迁移文字不冒充系统层。
- 督导 L2 会话保留源预设；DSH <!-- dsh-baseline:start -->`0.2.3-alpha.4`<!-- dsh-baseline:end --> 起可直接督导 `ptc` 会话（嵌套 `tools.*` 调用逐个受守卫拦截，可执行的破坏性 git 命令被拒，回合末 git diff scope 强检查拒绝越界写入）。
- 严格模式由宿主按卡片形状判定，不由人设开关决定；卡片只读显示结论。
- L1 仅为历史兼容：旧规则卡可加载、恢复，只硬拦自改目标，不是新建路径。
- 体检读取零副作用；不调用模型或 embedding、不自动裁剪、没有健康分或账单节省承诺；未知不是 0。
- 合并只在本地（`--no-ff`，绝不 `push`/`tag`/`checkout`/`reset`/`clean`/`branch -D`/`worktree remove`）；显式清理由人触发并受闸门保护；插件绝不删除 profile 或已构建的 `lib/`。
- 子会话护栏禁写台账与破坏性 git 命令；shell 重定向写台账仍靠纪律与主会话审查，不是 shell 级沙箱。

## 图片和附件

- 混合文字 / 图片消息迁移全部文字并报告遗漏图片数；纯图片消息不生成空白迁移段。
- 图片身份仍参与来源指纹，变化会使旧确认失效。
- 图片二进制、文件、file-ref 与通用附件目前不迁移；未知媒体明确拒绝，不静默消失。

## 开发

```sh
pnpm install
pnpm run typecheck
pnpm run lint
pnpm run test
./node_modules/.bin/vitest run
pnpm run verify
node scripts/release-check.mjs
pnpm pack --dry-run
```

开发在 `dev` 分支进行。`main` 是正式发布分支，只接收正式上线版本的合并；不要从 `dev` 发布。

`lib/` 是 tsdown 构建产物，插件必须保留；任何脚本都不许删除已存在的产物。维护规则与强制验证见 [AGENTS.md](https://github.com/idoall/dsh-oath/blob/main/AGENTS.md)。

## 文档

**本源码树已实现：** Action Card 交接、SupervisorDock 督导、确定性 L2 运行、本地工作树合并/清理，以及已解耦的体检模块（保留但**无临时诊断入口**）。最新的护栏/工作树升级有自动化测试覆盖，但尚未以 `dsh-oath` 发布；人工视觉验收尚未发生。

**未实现**（范围外）：AI 重建、语义去重、历史检索、自动裁剪，以及任何面向模型的体检工具。

- [用户指南](https://github.com/idoall/dsh-oath/blob/main/docs/12-user-guide.md)
- [上下文迁移合同](https://github.com/idoall/dsh-oath/blob/main/docs/13-context-migration.md)
- [系统提示词与注入边界](https://github.com/idoall/dsh-oath/blob/main/docs/14-system-prompt-and-injection.md)
- [承载会话生命周期](https://github.com/idoall/dsh-oath/blob/main/docs/15-carrier-lifecycle.md)
- [规则护栏 L1](https://github.com/idoall/dsh-oath/blob/main/docs/16-goal-guard.md)
- [督导运行设计](https://github.com/idoall/dsh-oath/blob/main/docs/17-goal-supervisor-design.md)
- [上下文体检 V1 合同](https://github.com/idoall/dsh-oath/blob/main/docs/19-context-diagnostics-v1.md)
- [Action Card 优先与旧面板下线记录](https://github.com/idoall/dsh-oath/blob/main/docs/26-action-card-first.md)
- [规则执行清单](https://github.com/idoall/dsh-oath/blob/main/docs/27-rule-enforcement-table.md)
- [发车前体检](https://github.com/idoall/dsh-oath/blob/main/docs/30-preflight-exam.md)
- [上游来源与修改记录](https://github.com/idoall/dsh-oath/blob/main/UPSTREAM.md)

## 许可

原创部分采用 MIT；复制自 `dsh-context` 的部分保留 Apache-2.0。详见 [LICENSE](https://github.com/idoall/dsh-oath/blob/main/LICENSE)、[LICENSE-Apache-2.0](https://github.com/idoall/dsh-oath/blob/main/LICENSE-Apache-2.0)、[NOTICE](https://github.com/idoall/dsh-oath/blob/main/NOTICE) 和 [UPSTREAM.md](https://github.com/idoall/dsh-oath/blob/main/UPSTREAM.md)。本插件是独立 fork，不代表上游作者背书。
