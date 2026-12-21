// U18 · 督导状态卡共享控件（分类修复行）与 WP2 共享督导链路守卫 —— 真 React + jsdom。
//
// 旧面板迁移弹窗（childCard.tsx）的档位/体检/探针用例已随 WP3 旧面板下线删除；
// 本文件保留的均为幸存 supervisorControls / supervisorDock 的行为与接线守卫。

import { act, createElement as h } from 'react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { describe, test } from 'vitest'
import {
  SupervisorBlockRow,
} from '../../src/client/components/supervisorControls'
import type { SupervisorBlockCategory, SupervisorStatusSummary } from '../../src/client/redlineChannel'
import { makeSupervisorDock } from '../../src/client/components/supervisorDock'
import { importBindingsFrom } from '../helpers/sourceGuard'
import { DICT_EN } from '../../src/client/i18n'
import { makeKit, mount, query, queryAll, text } from '../client/helpers/kit'

const kit = makeKit()
const t = kit.t

async function settle(ms = 40): Promise<void> {
  await act(async () => { await new Promise(resolve => setTimeout(resolve, ms)) })
}

async function clickAndSettle(el: HTMLElement, ms = 40): Promise<void> {
  await act(async () => { el.click() })
  await settle(ms)
}

describe('U18 · 状态卡：分类一键修复', () => {
  test('六类中断各有固定文案', async () => {
    const categories: SupervisorBlockCategory[] = ['infra-timeout', 'infra-quota', 'evidence-gap', 'drift-detected', 'scope-violation', 'human-gate']
    for (const category of categories) {
      const m = await mount(h(SupervisorBlockRow, { category, suggestedAction: '建议', suggestedActionId: 'review', t, onAct: () => {} }))
      assert.ok(text(m.container).includes(DICT_EN['supervisor.block.' + category]), category + ' 缺少固定文案')
      await m.unmount()
    }
  })

  test('已知 suggestedActionId 各自绑定按钮并回调该 id', async () => {
    const pairs: [SupervisorBlockCategory, string][] = [
      ['infra-timeout', 'switch-evaluator'], ['infra-quota', 'switch-executor'], ['evidence-gap', 'resume'],
      ['drift-detected', 'rollback'], ['human-gate', 'review'],
    ]
    for (const [category, id] of pairs) {
      const acts: string[] = []
      const m = await mount(h(SupervisorBlockRow, { category, suggestedAction: '建议', suggestedActionId: id, t, onAct: (next: string) => { acts.push(String(next)) } }))
      const button = query<HTMLButtonElement>(m.container, '[data-redline-supervisor-block-action="' + id + '"]')
      await clickAndSettle(button, 0)
      assert.deepEqual(acts, [id], id + ' 要绑定成按钮')
      await m.unmount()
    }
  })

  test('未知分类/动作 id 降级为只读文案，不崩也不渲染按钮', async () => {
    const m = await mount(h(SupervisorBlockRow, {
      category: 'mystery-category' as unknown as SupervisorBlockCategory,
      suggestedAction: '未知建议',
      suggestedActionId: 'mystery-action',
      t,
      onAct: () => { throw new Error('unknown action must not be clickable') },
    }))
    assert.ok(query(m.container, '[data-redline-supervisor-block-unknown]'))
    assert.ok(text(m.container).includes('未知建议'))
    assert.equal(queryAll(m.container, '[data-redline-supervisor-block-action]').length, 0)
    await m.unmount()
  })
})

describe('U18 · 负例与红线', () => {
  test('客户端零 Host runtime import（U18 改动与 WP2 共享督导链路）', () => {
    for (const file of [
      'src/client/components/supervisorControls.tsx',
      'src/client/components/supervisorDock.tsx',
      'src/client/components/worktreeMerge.tsx',
      'src/client/redlineChannel.ts',
    ]) {
      const body = readFileSync(join(process.cwd(), file), 'utf8')
      assert.ok(!/from\s+'[^']*\/host\//.test(body), file + ' 不许 import src/host')
      assert.ok(!/from\s+'\.\.\/\.\.\/host/.test(body), file + ' 不许 import src/host')
    }
    // Dock 必须真的从共享控件模块运行时导入分类修复行（注释与字符串不算）。
    const dockPath = join(process.cwd(), 'src/client/components/supervisorDock.tsx')
    const controlsPath = join(process.cwd(), 'src/client/components/supervisorControls.tsx')
    const bindings = importBindingsFrom(readFileSync(dockPath, 'utf8'), dockPath, controlsPath)
    for (const symbol of ['SupervisorBlockRow']) {
      assert.ok(
        bindings.some(binding => binding.importedName === symbol && !binding.typeOnly),
        'Dock 必须从 supervisorControls 导入 ' + symbol,
      )
    }
  })

  test('Dock 真实调用链：按 summary.guardTier 渲染档位、转发 runId，并由分类修复行派发 guard.switch', async () => {
    const switched: unknown[] = []
    const summary = {
      runId: '20261218-guard-chain',
      status: 'active',
      phase: 'running',
      guardTier: 'supervised',
      done: 1,
      total: 2,
      currentTaskId: 'T2',
      tasks: [{ id: 'T1', title: '一', status: 'DONE' }, { id: 'T2', title: '二', status: 'IN_PROGRESS' }],
      blockedReason: '评估器连续 3 次不可用',
      blockCategory: 'infra-timeout',
      suggestedAction: '换一个可用评估模型',
      suggestedActionId: 'switch-evaluator',
      evaluatorModel: 'p/judge',
      executorModel: 'p/coder',
      visualWitness: false,
    } as unknown as SupervisorStatusSummary
    const Dock = makeSupervisorDock(kit, {
      readSupervisor: async () => ({ ok: true, value: summary }),
      switchSupervisor: async (_sid, input) => { switched.push(input); return { ok: true, value: summary } },
      readCarrierModels: async () => ({ ok: true, value: { models: [] } }),
      pollMs: 0,
    })
    const m = await mount(h(Dock, { sessionId: 'sess-guard-chain' } as never))
    try {
      await settle(40)
      assert.equal(m.container.querySelector('[data-redline-supervisor-dock="1"]') !== null, true, 'Dock 必须挂载')
      if (m.container.querySelector('[data-redline-supervisor-dock-body="1"]') === null) {
        await clickAndSettle(query<HTMLButtonElement>(m.container, '[data-redline-supervisor-dock-toggle="1"]'), 0)
      }
      assert.equal(
        query<HTMLElement>(m.container, '[data-redline-supervisor-dock-tier]').getAttribute('data-redline-supervisor-dock-tier'),
        'supervised',
        'summary.guardTier 必须穿到 Dock 渲染',
      )
      assert.ok(text(m.container).includes(DICT_EN['guard.tier.supervised.label']), '档位标题按 guardTier 取词')
      assert.equal(m.container.querySelector('[title="20261218-guard-chain"]') !== null, true, 'summary.runId 必须转发到 Dock 渲染')
      const blockRow = query<HTMLElement>(m.container, '[data-redline-supervisor-block-category="infra-timeout"]')
      assert.ok(text(blockRow).includes(DICT_EN['supervisor.block.infra-timeout']), '分类修复行必须真实渲染')
      const action = query<HTMLButtonElement>(m.container, '[data-redline-supervisor-block-action="switch-evaluator"]')
      await clickAndSettle(action, 0)
      assert.equal(switched.length, 1, '分类修复行必须派发 guard.switch')
      assert.deepEqual(switched[0], { runId: '20261218-guard-chain', role: 'evaluator', resume: true })
    } finally { await m.unmount() }
  })
})
