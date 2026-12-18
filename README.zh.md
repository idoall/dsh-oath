<h1 align="center">Oath · 守约</h1>

<p align="center"><strong>让长程运行的 AI 守住目标。</strong></p>

<p align="center">DeepSeek Harness 的长程任务督导插件：冻结目标、确定性验收、范围护栏与零历史会话接力。</p>

<p align="center"><a href="./README.md">English</a> | 中文</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-oath"><img src="https://img.shields.io/npm/v/dsh-oath?label=npm&color=CB3837" alt="npm version"></a>
</p>

> **状态：初始骨架。** 包已发布到 npm：[dsh-oath](https://www.npmjs.com/package/dsh-oath)。本仓库目前只包含可加载的 DSH 插件包骨架；下面列出的能力是规划，尚未实现。

## 为什么叫 Oath

长程任务很容易走偏：最初的目标被最新一轮对话冲淡，范围越做越大，上下文窗口最终写满。Oath 想守住的是整段长跑里的那份“约定”——目标、验收标准与边界始终固定、可核查；当前会话满了，就在保留进度、台账和工作树的前提下换到一条干净会话继续。

## 规划中的能力

- **冻结目标** —— 开工前冻结目标、验收标准与执行纪律。
- **确定性验收** —— 由插件在模型之外运行任务探针与验收检查。
- **范围护栏** —— 每次写入都不超出该任务声明的范围。
- **零历史会话接力** —— 保留进度、台账与工作树，在干净会话中继续。
- **上下文体检** —— 有依据地检查与迁移上下文，并保留出处。

## 当前仓库内容

- `package.json` —— `dsh-oath` 插件包清单。
- `cordis.patch.yml` —— 插入 Host 插件行的 bundle patch。
- `index.js` —— Host 入口；目前尚未注册任何运行时能力。
- `locale/en.json`、`locale/zh.json` —— 插件展示元数据。
- `icon.svg` —— Oath 的原创图标。

## 开发

需要 Node.js `^24.22.3 || >=26.13.1` 与 DeepSeek Harness `^0.3.0-rc.3`。

```sh
node --check index.js
```

## 发布

1. 修改 `package.json` 中的 `version` 并推送到 `main`。
2. 运行 [`publish` 工作流](.github/workflows/publish.yml)，例如：

   ```sh
   gh workflow run publish.yml --ref main
   ```

工作流通过 GitHub Actions OIDC 使用 npm 可信发布，不需要在仓库里保存长期 `NPM_TOKEN`。

## 许可证

[MIT](./LICENSE)
