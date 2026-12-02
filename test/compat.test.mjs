import test from 'node:test'
import assert from 'node:assert/strict'
import { launchTokenFromEntries, withPluginRouteAuth } from '../lib/compat.js'
import { normalizeAddress, normalizeToken } from '../bridge.js'

test('launchTokenFromEntries reads new entry-url entries', () => {
  assert.equal(launchTokenFromEntries([
    { label: 'DSH', url: 'http://127.0.0.1:3000/?token=abc' },
    { label: 'other', url: 'http://127.0.0.1:3000/other' },
  ]), 'abc')
})

test('launchTokenFromEntries accepts plain URL strings and rejects malformed entries', () => {
  assert.equal(launchTokenFromEntries(['not a url', 'http://host/?token=xyz']), 'xyz')
  assert.equal(launchTokenFromEntries(undefined), undefined)
  assert.equal(launchTokenFromEntries([{ url: 'http://host/?token=' }]), undefined)
})

test('withPluginRouteAuth makes plugin-owned routes explicit anonymous', () => {
  const route = { kind: 'exact', path: '/x', handler() {} }
  assert.equal(withPluginRouteAuth(route).auth, 'anonymous')
  assert.equal(route.auth, undefined)
})

test('withPluginRouteAuth preserves an explicit policy', () => {
  const route = { kind: 'exact', path: '/x', auth: 'required', handler() {} }
  assert.equal(withPluginRouteAuth(route), route)
})

test('bridge addresses keep the public legacy behavior', () => {
  assert.deepEqual(normalizeAddress('127.0.0.1:7400'), {
    host: '127.0.0.1', port: 7400, address: '127.0.0.1:7400',
  })
  assert.equal(normalizeToken('token-value'), 'token-value')
  assert.throws(() => normalizeToken(''))
  assert.throws(() => normalizeToken('two words'))
})
