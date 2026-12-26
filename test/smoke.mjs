import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const clientPath = new URL('../client.js', import.meta.url)
let loaded
globalThis.window = {
  __ModuleLoader__: {
    load(definition) {
      loaded = definition
    },
  },
}

await import(clientPath.href + '?smoke=' + Date.now())
assert.ok(loaded, 'client bundle registered a module')
assert.equal(loaded.id, 'dsh-mcp-manager-panel')

const react = {
  createElement() {},
  useState() {},
  useEffect() {},
}
const plugin = loaded.factory(name => {
  assert.equal(name, 'react')
  return react
})

assert.deepEqual(plugin.inject, ['remote', 'remote:mcpManager', 'slots', 'locale'])

const tick = () => new Promise(resolve => setTimeout(resolve, 0))
const BASE_SERVERS = [
  { name: 'github', configured: true, status: { state: 'connected', toolCount: 28, connectedAt: 1_700_000_000_000 } },
  { name: 'context7', configured: true, status: { state: 'connected', toolCount: 2, connectedAt: 1_700_000_000_000 } },
]

class ScriptedStream {
  constructor(options, initial = []) {
    this.options = options
    this.queue = [...initial]
    this.waiter = undefined
    this.error = undefined
    this.disposed = false
    this.acceptCount = 0
  }

  push(value) {
    this.queue.push(value)
    this.wake()
  }

  fail(error) {
    this.error = error
    this.wake()
  }

  carrierFailed() {
    this.options.carrierFailed?.(new Error('carrier lost'))
  }

  wake() {
    const wake = this.waiter
    this.waiter = undefined
    wake?.()
  }

  async *[Symbol.asyncIterator]() {
    this.options.open(new AbortController().signal)
    while (!this.disposed) {
      if (this.error) throw this.error
      if (this.queue.length === 0) {
        await new Promise(resolve => { this.waiter = resolve })
        continue
      }
      const item = {
        value: this.queue.shift(),
        accept: () => { this.acceptCount += 1 },
      }
      yield item
    }
  }

  async dispose() {
    this.disposed = true
    this.wake()
  }
}

function createHarness() {
  const registrations = []
  const cleanups = []
  const streamFactories = []
  const calls = { watch: [], probe: [], restart: [] }
  let dictionaries
  let lastStream
  const remote = {
    async probe(name, signal) {
      calls.probe.push({ name, signal })
      return { ok: true, value: { ok: true, toolNames: ['one', 'two'], truncated: false, durationMs: 42, closeConfirmed: true } }
    },
    async restart(name) {
      calls.restart.push(name)
      return { ok: true }
    },
    watch(signal) {
      calls.watch.push(signal)
      return { signal }
    },
  }
  const ctx = {
    logger: { warn() {} },
    effect(fn) {
      const result = fn()
      if (result && typeof result.next === 'function') {
        for (const part of result) if (typeof part === 'function') cleanups.push(part)
      } else if (typeof result === 'function') {
        cleanups.push(result)
      }
      return () => {}
    },
    locale: {
      register(ns, value) {
        assert.equal(ns, 'mcpManagerPanel')
        dictionaries = value
        return () => {}
      },
      bind(ns) {
        assert.equal(ns, 'mcpManagerPanel')
        return (key, params) => {
          const template = dictionaries.en[key]
          assert.ok(template !== undefined, `missing EN key: ${key}`)
          if (!params) return template
          return template.replace(/\{(\w+)\}/g, (match, name) => name in params ? String(params[name]) : match)
        }
      },
    },
    slots: {
      inject(name, callback) {
        assert.ok(name === 'main' || name === 'sidebar.panellist')
        return callback()
      },
      register(options, component) {
        registrations.push({ options, component })
        return () => {}
      },
    },
    remote: {
      mcpManager: remote,
      $stream(options) {
        const factory = streamFactories.shift()
        assert.ok(factory, 'test queued a stream factory')
        lastStream = factory(options)
        return lastStream
      },
    },
  }
  return {
    ctx,
    registrations,
    cleanups,
    streamFactories,
    calls,
    remote,
    get dictionaries() { return dictionaries },
    get lastStream() { return lastStream },
  }
}

const harness = createHarness()
harness.streamFactories.push(options => new ScriptedStream(options, [BASE_SERVERS]))
plugin.apply(harness.ctx)
await tick()

assert.equal(harness.registrations.length, 2)
const main = harness.registrations.find(entry => entry.options.name === 'main')
const sidebar = harness.registrations.find(entry => entry.options.name === 'sidebar.panellist')
assert.equal(main.options.key, 'mcp-manager')
assert.equal(main.options.locale, 'mcpManagerPanel')
assert.equal(sidebar.options.id, 'mcp-manager')
assert.equal(sidebar.options.order, 30)
assert.equal(sidebar.options.label(), 'MCP Manager')
assert.equal(harness.calls.watch.length, 1)

const { store, t } = main.options.inject()
assert.equal(store.getState().connection, 'ready')
assert.deepEqual(store.getState().servers.map(server => server.name), ['github', 'context7'])
assert.equal(harness.lastStream.acceptCount, 1)
assert.equal(t('title'), 'MCP Manager')

const enKeys = Object.keys(harness.dictionaries.en).sort()
const zhKeys = Object.keys(harness.dictionaries.zh).sort()
assert.deepEqual(zhKeys, enKeys, 'EN and zh dictionaries have the same keys')
for (const key of enKeys) {
  const enPlaceholders = [...harness.dictionaries.en[key].matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort()
  const zhPlaceholders = [...harness.dictionaries.zh[key].matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort()
  assert.deepEqual(zhPlaceholders, enPlaceholders, `placeholders match for ${key}`)
}

await store.probe('github')
assert.equal(store.getState().probes.github.status, 'passed')
assert.equal(store.getState().probes.github.tools, 2)
assert.equal(store.getState().probes.github.closeConfirmed, true)
assert.equal(harness.calls.probe.at(-1).name, 'github')
assert.ok(harness.calls.probe.at(-1).signal instanceof AbortSignal)

harness.remote.probe = async () => ({ ok: true, value: { ok: true, toolNames: ['one'], truncated: true, durationMs: 5, closeConfirmed: true, cleanupError: 'close took too long' } })
await store.probe('github')
assert.equal(store.getState().probes.github.truncated, true)
assert.equal(store.getState().probes.github.closeConfirmed, true)
assert.equal(store.getState().probes.github.cleanupError, 'close took too long')

harness.remote.probe = async () => ({ ok: true, value: { ok: true, toolNames: ['one'], truncated: false, durationMs: 5, closeConfirmed: false } })
await store.probe('github')
assert.equal(store.getState().probes.github.closeConfirmed, false)
assert.equal(store.getState().probes.github.cleanupError, undefined)

harness.remote.probe = async () => ({ ok: false, error: { message: 'bad token' } })
await store.probe('context7')
assert.equal(store.getState().probes.context7.status, 'failed')
assert.match(store.getState().probes.context7.message, /bad token/)

let finishRestart
harness.remote.restart = name => {
  harness.calls.restart.push(name)
  return new Promise(resolve => { finishRestart = () => resolve({ ok: true }) })
}
const pendingRestart = store.restart('github')
await tick()
assert.equal(store.getState().restarting.github, true)
assert.equal(store.getState().probes.github, undefined)
assert.match(store.getState().notices.github, /^Restarting github/)
finishRestart()
await pendingRestart
assert.deepEqual(harness.calls.restart, ['github'])
assert.equal(store.getState().restarting.github, undefined)
assert.equal(store.getState().probes.github, undefined)
assert.match(store.getState().notices.github, /^Restart requested for github/)

harness.remote.restart = async () => ({ ok: false, error: { message: 'cannot restart' } })
await store.restart('context7')
assert.equal(store.getState().restarting.context7, undefined)
assert.equal(store.getState().notices.context7, undefined)
assert.match(store.getState().probes.context7.message, /cannot restart/)

harness.lastStream.carrierFailed()
assert.equal(store.getState().connection, 'reconnecting')
harness.lastStream.push([{ name: 'github', configured: true, status: { state: 'connected', toolCount: 28, connectedAt: 1_700_000_000_000 } }])
await tick()
assert.equal(store.getState().connection, 'ready')
assert.equal(store.getState().servers.length, 1)

const firstStream = harness.lastStream
firstStream.fail(new Error('stream offline'))
await tick()
assert.equal(store.getState().connection, 'error')
assert.equal(store.getState().error, 'stream offline')

harness.streamFactories.push(options => new ScriptedStream(options, [BASE_SERVERS]))
await store.retry()
await tick()
assert.equal(firstStream.disposed, true)
assert.equal(store.getState().connection, 'ready')
assert.equal(store.getState().retrying, false)
assert.equal(harness.calls.watch.length, 2)

for (const cleanup of harness.cleanups.reverse()) await cleanup()
assert.equal(harness.lastStream.disposed, true)

const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
assert.equal(packageJson.name, 'dsh-mcp-manager-panel')
assert.equal(packageJson.license, 'MIT')
assert.equal(packageJson.repository.url, 'git+https://github.com/YanuarArif/dsh-mcp-manager-panel.git')
assert.equal(packageJson.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(packageJson.dsh.client.platform, 'web')
assert.ok(packageJson.exports['./client'])
assert.ok(packageJson.exports['./icon'])
assert.ok(packageJson.exports['./locale/*.json'])

console.log('smoke: ok — registration, dictionaries, live updates, probe, restart, retry, and disposal')
