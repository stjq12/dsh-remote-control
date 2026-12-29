import test from 'node:test'
import assert from 'node:assert/strict'
import { adapterArgs } from '../bridge.js'

const resources = Object.freeze([
  Object.freeze({ kind: 'dir', path: 'C:/example/first' }),
  Object.freeze({ kind: 'dir', path: 'D:/example/第二个目录' }),
])

test('checkResources wraps a flat list and keeps an explicit empty list', () => {
  for (const items of [resources, []]) {
    const args = Object.freeze({ resources: items, localMetadata: true })
    assert.deepEqual(adapterArgs('workspace', 'checkResources', args), { request: { resources: items } })
  }
})

test('updateEnvironment retains the environment and ordered directory list', () => {
  const args = Object.freeze({ environmentId: 'env-one', resources })
  assert.deepEqual(adapterArgs('workspace', 'updateEnvironment', args), { request: { ...args } })
})

test('an existing request wins over sibling fields without double wrapping', () => {
  for (const method of ['checkResources', 'updateEnvironment']) {
    const request = Object.freeze({ resources, futureField: 1 })
    const out = adapterArgs('workspace', method, { request, resources: [], environmentId: 'other' })
    assert.deepEqual(out, { request })
    assert.strictEqual(out.request, request)
  }
})

test('job feeds keep session scope with both stream spellings', () => {
  for (const name of ['job/list', 'job.list']) {
    for (const args of [{ sessionId: 'a' }, { request: { sessionId: 'a' } }]) {
      assert.deepEqual(adapterArgs('job', 'list', args, name), { request: { sessionId: 'a' } })
    }
    assert.deepEqual(adapterArgs('job', 'list', {}, name), { request: {} })
  }
})

test('older workspace entry points keep their original argument shape', () => {
  assert.deepEqual(adapterArgs('workspace', 'create', { path: 'C:/example' }), { request: { path: 'C:/example' } })
  assert.deepEqual(adapterArgs('workspace', 'follow', {}), {})
})
