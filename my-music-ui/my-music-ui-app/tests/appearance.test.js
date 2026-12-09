import assert from 'node:assert/strict'
import test from 'node:test'
import { readAppearance, resolveAppearance, saveAppearance } from '../src/appearance.js'

test('首次打开及缓存无效时跟随系统', () => {
  for (const value of [undefined, '', 'invalid']) {
    assert.equal(readAppearance({ getStorageSync: () => value }), 'system')
  }
  assert.equal(resolveAppearance('system', 'dark'), 'dark')
  assert.equal(resolveAppearance('system', 'light'), 'light')
})

test('恢复三个外观选项，显式外观优先于系统设置', () => {
  const values = new Map()
  const storage = {
    getStorageSync: key => values.get(key),
    setStorageSync: (key, value) => values.set(key, value)
  }
  for (const preference of ['light', 'dark', 'system']) {
    assert.equal(saveAppearance(storage, preference), preference)
    assert.equal(readAppearance(storage), preference)
  }
  assert.equal(resolveAppearance('light', 'dark'), 'light')
  assert.equal(resolveAppearance('dark', 'light'), 'dark')
  assert.equal(saveAppearance(storage, 'invalid'), 'system')
})
