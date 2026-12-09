import assert from 'node:assert/strict'
import test from 'node:test'
import { createAppearance } from '../src/utils/appearance.js'

test('未保存或保存值无效时跟随系统，并响应系统变化', () => {
  const system = { matches: false }
  let rendered
  const model = createAppearance({ getItem: () => 'unknown' }, system, (value) => {
    rendered = value
  })
  assert.equal(model.preference, 'system')
  model.apply()
  assert.equal(rendered, 'light')
  system.matches = true
  model.apply()
  assert.equal(rendered, 'dark')
})

test('恢复本地保存的深色、浅色和跟随系统设置', () => {
  let saved
  let rendered
  const storage = {
    getItem: () => saved,
    setItem: (_, value) => {
      saved = value
    }
  }
  const system = { matches: true }
  const create = () =>
    createAppearance(storage, system, (value) => {
      rendered = value
    })
  const model = create()
  for (const [mode, expected] of [
    ['dark', 'dark'],
    ['light', 'light'],
    ['system', 'dark']
  ]) {
    model.set(mode)
    assert.equal(rendered, expected)
    const restarted = create()
    assert.equal(restarted.preference, mode)
    restarted.apply()
    assert.equal(rendered, expected)
  }
})
