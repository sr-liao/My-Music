import assert from 'node:assert/strict'
import test from 'node:test'
import { nextTrackId } from '../src/hooks/usePreviewPlayer.js'
import { dailyIds, demoLibrary, songById } from '../src/utils/preview-library.js'

test('播放队列的上一首和下一首沿用原型顺序，并在首尾环绕', () => {
  assert.equal(nextTrackId(dailyIds, 'rainbow', 1), 'shore')
  assert.equal(nextTrackId(dailyIds, dailyIds[0], -1), dailyIds.at(-1))
  assert.equal(nextTrackId(dailyIds, dailyIds.at(-1), 1), dailyIds[0])
  assert.equal(nextTrackId(dailyIds, 'letters', -1), dailyIds[0])
  assert.equal(nextTrackId([], 'rainbow', 1), undefined)
})

test('发现页及最近播放的演示曲目均有可用的标题、封面与时长', () => {
  for (const id of [...dailyIds, ...demoLibrary.history]) {
    assert.ok(songById[id].title)
    assert.match(songById[id].cover, /media\/.+\.webp$/)
    assert.ok(songById[id].seconds > 0)
  }
})
