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
  <a href="#当前状态">当前状态</a> ·
  <a href="#安装">安装</a> ·
  <a href="#使用">使用</a> ·
  <a href="#边界">边界</a> ·
  <a href="https://github.com/idoall/dsh-oath/blob/main/CHANGELOG.md">更新记录</a>
</p>

> DeepSeek Harness 社区插件。它不修改 DSH 源码，也不改写来源会话日志。
>
> **源码版本 `0.11.1` — 支持 DSH <!-- dsh-range:start -->`>=0.2.3-alpha.4 <0.4.0`<!-- dsh-range:end -->。** 使用 <!-- dsh-baseline:start -->`0.2.3-alpha.4`<!-- dsh-baseline:end --> 完成构建与回归测试；覆盖 DSH `0.4.0` 的预发布版本；要求 Node.js `^24.22.3 || >=26.13.1`。

DSH 兼容范围截止到 `0.4.0` 之前，覆盖 `0.4.0` 的全部预发布版本（如 `0.4.0-alpha.1`、`0.4.0-rc.1` 及后续 RC）；`0.4.0` 正式版与更高版本暂不在声明范围内。官方在 `0.4.0` 线上继续发布新 RC 时，不需要跟着发新版插件。

## 为什么需要 Oath

DSH 原生 Agent 已经擅长听懂需求、读写文件、调用工具；Oath 要补的是另一件事：给长任务一份白纸黑字的「交付合同」，再配一个不会自己给自己打分的验收过程，让 AI 不能只靠一句“我做完了”就交差。

可以这样理解：原生 DSH 像一位能力很强的工程师；Oath 像开工前和你签好验收单、开工后拿着清单逐项检查的现场监理。开工前，你确认“怎样才算做完”以及“只准动哪些文件”；运行中，Oath 看命令结果和磁盘上的证据来验收，而不是让同一个模型自己给自己判卷。长跑途中遇到跑偏、卡住、额度或限流问题、会话太长，或者想换一个更合适的模型，你都能接手处理，不必从头重来。

### 和原生 DSH 相比，特别在哪

| 你真正关心的事 | 原生 Agent 的常见体验 | Oath 多做了什么 |
| --- | --- | --- |
| 目标说清楚，不跑偏 | 在对话里描述目标，任务一长，模型可能忘记细节或自己改口 | 一张可先检查的**交接 Action Card** 冻结目标、验收标准、纪律、任务表和允许改动的文件范围；发车前先做只读预检 |
| “做完了”真的算数 | 由模型自己判断工作是否看起来完成 | Oath 用确定性规则逐项验收：改动范围、证据文件、探针命令、冻结卡是否被改过；只有任务声明范围内的改动才能提交 |
| 不偷偷改别的地方 | 一句大范围指令，可能带来你没想到的改动 | 每个任务必须声明写域（scope）；越界改动会被拒绝；严格模式由宿主按卡片形状判定，不靠人手动打开开关 |
| 长任务能一直跑下去且不白花钱 | 一个会话越拖越长，成本高、上下文乱、容易丢线索 | 冻结目标卡和静态督导规则放进系统提示词分段，任务导航只追加消息，宿主压缩上下文后补一条短的当前任务指针——可复用的提示词前缀保持稳定，省掉重复计费 |
| 过程看得见，也接得住 | 多数时候只能等，发现不对再发一条消息问 | **SupervisorDock 督导栏**直接显示状态、进度、当前任务、模型路由与阻塞原因，并在这里暂停、继续、回退或切换模型 |
| 收尾和合并更安心 | 自己复制结果、切换分支、手工合并 | 提供完成汇总、工作树合并预览与确认、清理操作；Oath 自己绝不执行 `push` 或打 tag |

**最适合：** 要改多个文件、耗时较长、需要按测试或命令验收、希望每一步都留下证据，或者要交给别人复核后再合并的任务。

**简单任务不用硬上：** 改一个错别字、问一个问题、一次很小的单步修改，直接用原生 DSH 更快；Oath 会增加一次“确认计划”和运行台账，这对长任务是好事，对小事则是额外的麻烦。

**短目标怎么选：** 尽量保持一个普通任务，不带引入声明、也不勾独立工作树；宿主这时不会开严格模式，单个审阅者通过就结束本批，不必付三个审阅者的钱。多任务、引入声明或隔离工作树再留给真正需要严格验收的任务。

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

- **交接技能与 Action Card。** 运行时技能 `oath-handoff` 把目标变成一份冻结的 L2 督导运行包：首条任务、目标、验收标准、执行纪律、四列任务表（任务 ID、标题、验收、必填写域 scope）、不经 shell 的逐 token 探针，以及每项一句理由的决策表。宿主支持 Action Cards 时，同一条回答末尾附原生 `action-card` 块（`action: dsh-oath:supervised-handoff`），在对话内渲染为可点卡片：目标、任务数与探针数，监督/评估模型、执行模型与视觉取证的模型行及推理等级，可展开的高级评估/执行回退模型，以及开关。点「预检并创建」走只读的 `guard.preflight` → `guard.prepare` → `anchor.start`，创建唯一一个零历史 L2 会话；全程不需要复制文本，预检红灯挡住发车，已记录 `launched` 后不会重复创建。一次定时排期（立即执行或仅一次定时）复用同一条管线。宿主不支持 Action Cards 时 JSON 只作为纯文本展示。
- **SupervisorDock。** 唯一督导操作面位于输入框上方（`conversation.input.dock`，id `redline-supervisor`）：显示运行状态、阻塞原因行、停机文案、`hostGoal` / 暂停提示、模型与推理等级切换、动作错误提示、任务完成汇总，以及工作树合并与清理区。支持二次确认的继续/人工放行与回退，以及执行/评估模型切换。写动作受 `mergeActionBus` 并发互斥保护，回合进行中（`turnOpen`）禁用并说明原因。完成汇总显示会话缓存命中率，以及审阅/裁决/视觉取证的独立 Token 用量和它自己的缓存命中率。
- **任务验收是确定性的。** 六项检查决定一个任务，全程没有模型参与：改动不出本任务声明的 scope；验收项点名的证据文件存在且非空；配置的探针全部由插件判定通过：本轮执行，或沿用上一轮结论（工作区没变的重复审计不重跑），退出码 0；项目冒烟命令（卡上有声明时）通过；冻结卡哈希未变（冻结的探针定义一并核对）；本任务在 `evidence/` 之外至少有一条真实改动，且 `kind:'docs'` 的任务，每一处改动只能是 `.md` 或落在 `evidence/` 里。任一项不过，任务保持 `IN_PROGRESS`，缺什么写进台账并追加一条导航消息——`notes.md` 只是自由记录，不再是机器判定依据。L2 运行目录与台账的其余规则见下文「边界」。

## 当前状态

**最新发布。** npm 上的 `dsh-oath` 当前版本是 `0.11.1`，支持上方的 DSH 与 Node.js 版本要求。开发在 `dev` 进行，`main` 只接收正式发布的合并。

## 安装

npm 上的正式包已可直接安装：`dsh plugin --profile web add dsh-oath@0.11.1`（或 `dsh plugin --profile web add dsh-oath` 安装最新版）。本地开发仍使用下面的流程。

需要 DeepSeek Harness <!-- dsh-range:start -->`>=0.2.3-alpha.4 <0.4.0`<!-- dsh-range:end -->（最低 <!-- dsh-baseline:start -->`0.2.3-alpha.4`<!-- dsh-baseline:end -->）以及 Node.js `24.22.3+`（26.x 系列为 `26.13.1+`）。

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

SupervisorDock 操作、发车预检、工作树与合并的完整说明见[用户指南](https://github.com/idoall/dsh-oath/blob/main/docs/12-user-guide.md)。

## SupervisorDock 督导卡

SupervisorDock 是唯一督导界面，位于输入框上方；运行中收起为一行，完成、阻塞或异常时自动展开一次。它只读宿主摘要字段，不复制判据：

- **阻塞原因：** `supervisorControls.tsx` 渲染六类分类（`infra-timeout`、`infra-quota`、`evidence-gap`、`drift-detected`、`scope-violation`、`human-gate`）、建议动作与绑定按钮；未知分类只显示通用文案，不猜按钮。
- **停机与恢复：** 停机文案逐字来自宿主；继续/人工放行与回退需两次点击确认；审阅阻塞提供「回退并重开任务」与「人工放行本轮」。回合进行中（`redline/turn-open`）禁用动作并写明原因；失败时在错误区保留宿主原因。
- **模型与花费可见性：** 按建议行切换执行/评估模型；完成汇总显示会话流量的缓存命中率，以及审阅者、裁决者和视觉取证的独立 Token 用量及其缓存命中率。
- **hostGoal、完成汇总与合并：** 宿主 goal 暂停/停止时显示「继续运行」；完成后汇总主会话与递归子会话的墙钟耗时和 Token（不可读标出且绝不算 0）。内嵌的 `WorktreeMergeArea` 处理预览、本地合并、冲突/脏树/令牌过期提示、清理闸门与合并后的 `lib/` 重建提醒。
- **并发：** 所有写动作先查 `mergeActionBus` 并取得 owner token；迟到回包按代次丢弃；展开、折叠、轮询与会话切换会清零所有二次确认态。

## 边界

- 不改写或删除来源会话历史。
- 系统提示词和工具定义由目标预设拥有；Oath 不会修改这些平台层。
- 督导 L2 会话保留源预设；DSH <!-- dsh-baseline:start -->`0.2.3-alpha.4`<!-- dsh-baseline:end --> 起可直接督导 `ptc` 会话（嵌套 `tools.*` 调用逐个受守卫拦截，可执行的破坏性 git 命令被拒，回合末 git diff scope 强检查拒绝越界写入）。
- 严格模式由宿主按卡片形状判定，不由人设开关决定；卡片只读显示结论。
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

**本版本包含：** Action Card 交接、SupervisorDock 督导、确定性任务验收、带缓存的督导与审阅用量统计，以及本地工作树合并/清理。发布历史见 [CHANGELOG.md](https://github.com/idoall/dsh-oath/blob/main/CHANGELOG.md)。

- [用户指南](https://github.com/idoall/dsh-oath/blob/main/docs/12-user-guide.md)
- [上下文迁移合同](https://github.com/idoall/dsh-oath/blob/main/docs/13-context-migration.md)
- [系统提示词与注入边界](https://github.com/idoall/dsh-oath/blob/main/docs/14-system-prompt-and-injection.md)
- [承载会话生命周期](https://github.com/idoall/dsh-oath/blob/main/docs/15-carrier-lifecycle.md)
- [目标护栏](https://github.com/idoall/dsh-oath/blob/main/docs/16-goal-guard.md)
- [督导运行设计](https://github.com/idoall/dsh-oath/blob/main/docs/17-goal-supervisor-design.md)
- [规则执行清单](https://github.com/idoall/dsh-oath/blob/main/docs/27-rule-enforcement-table.md)
- [发车前体检](https://github.com/idoall/dsh-oath/blob/main/docs/30-preflight-exam.md)
- [上游来源与修改记录](https://github.com/idoall/dsh-oath/blob/main/UPSTREAM.md)

## 许可

原创部分采用 MIT；复制自 `dsh-context` 的部分保留 Apache-2.0。详见 [LICENSE](https://github.com/idoall/dsh-oath/blob/main/LICENSE)、[LICENSE-Apache-2.0](https://github.com/idoall/dsh-oath/blob/main/LICENSE-Apache-2.0)、[NOTICE](https://github.com/idoall/dsh-oath/blob/main/NOTICE) 和 [UPSTREAM.md](https://github.com/idoall/dsh-oath/blob/main/UPSTREAM.md)。本插件是独立 fork，不代表上游作者背书。
