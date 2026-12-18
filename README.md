<h1 align="center">Oath</h1>

<p align="center"><strong>Keep long-running agents true to the goal.</strong></p>

<p align="center">A DeepSeek Harness plugin for supervised long-running work: frozen objectives, deterministic acceptance, scope guardrails, and zero-history session relay.</p>

<p align="center">English | <a href="./README.zh.md">中文</a></p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-oath"><img src="https://img.shields.io/npm/v/dsh-oath?label=npm&color=CB3837" alt="npm version"></a>
</p>

> **Status: initial scaffold.** Published on npm as [dsh-oath](https://www.npmjs.com/package/dsh-oath). This repository currently contains only the installable DSH bundle skeleton. The capabilities below are planned and are not implemented yet.

## Why Oath

Long-running agent work tends to drift: the original goal fades behind the latest turn, scope grows, and the context window fills. Oath is being built as the contract that survives the whole run — the goal, acceptance criteria, and boundaries stay fixed and checkable, and work can continue in a clean session when the current one is full.

## Planned capabilities

- **Frozen goals** — freeze the objective, acceptance criteria, and discipline before execution starts.
- **Deterministic acceptance** — run task probes and acceptance checks outside the model.
- **Scope guardrails** — keep writes inside the scope declared for each task.
- **Zero-history session relay** — continue in a clean session with progress, ledgers, and the worktree intact.
- **Context review** — inspect and migrate context deliberately, with the evidence preserved.

## Current repository contents

- `package.json` — the `dsh-oath` bundle manifest.
- `cordis.patch.yml` — the bundle patch that inserts the Host plugin row.
- `index.js` — the Host entry point; it registers no runtime behavior yet.
- `locale/en.json`, `locale/zh.json` — plugin display metadata.
- `icon.svg` — the original Oath icon.

## Development

Requires Node.js `^24.22.3 || >=26.13.1` and DeepSeek Harness `^0.3.0-rc.3`.

```sh
node --check index.js
```

## Releasing

1. Bump `version` in `package.json` and push to `main`.
2. Run the [`publish` workflow](.github/workflows/publish.yml), for example:

   ```sh
   gh workflow run publish.yml --ref main
   ```

The workflow uses npm trusted publishing through GitHub Actions OIDC; no
long-lived `NPM_TOKEN` is stored in the repository.

## License

[MIT](./LICENSE)
