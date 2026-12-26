window.__ModuleLoader__.load({
  id: 'dsh-mcp-manager-panel',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const PANEL_ID = 'mcp-manager'
    const NS = 'mcpManagerPanel'

    const en = {
      'sidebar.label': 'MCP Manager',
      'title': 'MCP Manager',
      'subtitle': 'Monitor MCP server health, test connections, and restart servers from one place.',
      'live.label': 'Live updates',
      'live.paused': 'Updates paused',
      'live.connecting': 'Connecting…',
      'live.reconnecting': 'Reconnecting…',
      'loadError.title': 'MCP Manager is unavailable',
      'loadError.body': 'The live server list could not be loaded. {message}',
      'loadError.unknown': 'No diagnostic was provided.',
      'stream.ended': 'The MCP Manager status stream ended.',
      'actions.retry': 'Retry',
      'actions.retrying': 'Retrying…',
      'stats.label': 'MCP Manager summary',
      'stats.servers': 'Servers',
      'stats.connected': 'Connected',
      'stats.tools': 'Tools',
      'list.title': 'Configured servers',
      'list.meta': 'Live status from MCP Manager',
      'loading.title': 'Loading MCP servers…',
      'loading.body': 'Fetching live connection status from MCP Manager.',
      'empty.title': 'No MCP servers configured',
      'empty.body': 'Add an MCP server to this profile in Settings, then come back here to check its status.',
      'server.removed': 'Removed',
      'server.actions': 'Actions for {name}',
      'status.connected': 'Connected',
      'status.connecting': 'Connecting',
      'status.reconnecting': 'Reconnecting',
      'status.waiting-credentials': 'Waiting for credentials',
      'status.waiting-authorization': 'Needs authorization',
      'status.disabled': 'Disabled',
      'status.failed': 'Failed',
      'status.closed': 'Closed',
      'detail.connected': '{tools} tools available · connected at {time}',
      'detail.connecting': 'Connection attempt {attempt} is in progress.',
      'detail.reconnecting': 'Next retry at {time} · attempt {attempt} of {maxAttempts}. {message}',
      'detail.waiting-credentials': 'A credential required by this server is missing. {message}',
      'detail.waiting-authorization': 'This server needs authorization before it can connect. {message}',
      'detail.disabled': 'This server is switched off in the profile.',
      'detail.closed': 'The live connection is closed.',
      'detail.closedWithCleanup': 'The live connection is closed, but its cleanup is incomplete. Restart DSH before replacing this server. {message}',
      'detail.cleanupWarning': 'Cleanup warning: {message}',
      'detail.noDiagnostic': 'The manager did not provide more detail.',
      'detail.failedLoad': 'The server configuration could not be loaded. {message}',
      'detail.failedCleanup': 'The previous connection could not be cleaned up. Restart DSH before trying again. {message}',
      'detail.gaveUp': 'Automatic reconnection stopped after repeated failures. Restart the server to try again. {message}',
      'detail.reconnectDisabled': 'Automatic reconnection is disabled for this server. {message}',
      'detail.unclosed': 'The previous connection did not close cleanly. Restart DSH before trying again. {message}',
      'actions.test': 'Test connection',
      'actions.testing': 'Testing…',
      'actions.restart': 'Restart',
      'actions.restarting': 'Restarting…',
      'announce.restarting': 'Restarting {name}…',
      'announce.restartDone': 'Restart requested for {name}. Watching its connection status.',
      'result.running': 'Testing the connection and listing tools…',
      'result.passed': 'Connection OK · {tools} tools in {ms} ms.',
      'result.passedTruncated': 'Connection OK · at least {tools} tools in {ms} ms (list truncated).',
      'result.cleanupWarning': ' Cleanup warning: {message}',
      'result.closeUnconfirmed': ' The probe connection did not close cleanly. Restart DSH before probing or restarting this server.',
      'result.failed': 'Connection test failed: {message}',
      'result.restartFailed': 'Restart failed: {message}',
      'help': 'Test connection opens a separate probe without replacing the live connection. Restart rebuilds the server connection and resets its reconnect budget.',
    }

    const zh = {
      'sidebar.label': 'MCP 管理器',
      'title': 'MCP 管理器',
      'subtitle': '集中查看 MCP 服务器健康状态、测试连接并重启服务器。',
      'live.label': '实时更新',
      'live.paused': '更新已暂停',
      'live.connecting': '正在连接…',
      'live.reconnecting': '正在重新连接…',
      'loadError.title': 'MCP 管理器不可用',
      'loadError.body': '无法加载实时服务器列表。{message}',
      'loadError.unknown': '未提供诊断信息。',
      'stream.ended': 'MCP 管理器状态流已结束。',
      'actions.retry': '重试',
      'actions.retrying': '正在重试…',
      'stats.label': 'MCP 管理器概览',
      'stats.servers': '服务器',
      'stats.connected': '已连接',
      'stats.tools': '工具',
      'list.title': '已配置的服务器',
      'list.meta': '来自 MCP 管理器的实时状态',
      'loading.title': '正在加载 MCP 服务器…',
      'loading.body': '正在从 MCP 管理器获取实时连接状态。',
      'empty.title': '尚未配置 MCP 服务器',
      'empty.body': '请在设置中为此配置文件添加 MCP 服务器，然后返回这里查看状态。',
      'server.removed': '已移除',
      'server.actions': '{name} 的操作',
      'status.connected': '已连接',
      'status.connecting': '正在连接',
      'status.reconnecting': '正在重新连接',
      'status.waiting-credentials': '等待凭据',
      'status.waiting-authorization': '需要授权',
      'status.disabled': '已禁用',
      'status.failed': '失败',
      'status.closed': '已关闭',
      'detail.connected': '可用工具 {tools} 个 · 连接于 {time}',
      'detail.connecting': '正在进行第 {attempt} 次连接尝试。',
      'detail.reconnecting': '下次重试：{time} · 第 {attempt} 次，共 {maxAttempts} 次。{message}',
      'detail.waiting-credentials': '此服务器所需的凭据缺失。{message}',
      'detail.waiting-authorization': '此服务器需要授权才能连接。{message}',
      'detail.disabled': '此服务器已在配置中关闭。',
      'detail.closed': '实时连接已关闭。',
      'detail.closedWithCleanup': '实时连接已关闭，但清理尚未完成。请先重启 DSH，再替换此服务器。{message}',
      'detail.cleanupWarning': '清理警告：{message}',
      'detail.noDiagnostic': '管理器未提供更多详细信息。',
      'detail.failedLoad': '无法加载服务器配置。{message}',
      'detail.failedCleanup': '无法清理上一个连接。请先重启 DSH，再重试。{message}',
      'detail.gaveUp': '多次失败后已停止自动重连。请重启服务器以重试。{message}',
      'detail.reconnectDisabled': '此服务器已禁用自动重连。{message}',
      'detail.unclosed': '上一个连接未正常关闭。请先重启 DSH，再重试。{message}',
      'actions.test': '测试连接',
      'actions.testing': '正在测试…',
      'actions.restart': '重启',
      'actions.restarting': '正在重启…',
      'announce.restarting': '正在重启 {name}…',
      'announce.restartDone': '已请求重启 {name}。正在观察其连接状态。',
      'result.running': '正在测试连接并列出工具…',
      'result.passed': '连接正常 · 在 {ms} 毫秒内发现 {tools} 个工具。',
      'result.passedTruncated': '连接正常 · 在 {ms} 毫秒内发现至少 {tools} 个工具（列表已截断）。',
      'result.cleanupWarning': ' 清理警告：{message}',
      'result.closeUnconfirmed': ' 探测连接未正常关闭。请先重启 DSH，再探测或重启此服务器。',
      'result.failed': '连接测试失败：{message}',
      'result.restartFailed': '重启失败：{message}',
      'help': '“测试连接”会打开独立的探测连接，不会替换实时连接。“重启”会重建服务器连接并重置重连次数。',
    }

    const CSS = `
.mcp-mgr {
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
  padding: 28px 36px 56px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
}
html[data-platform='darwin'] .mcp-mgr {
  padding-top: calc(28px + var(--dsh-frame-top-clearance, 0px));
}
.mcp-mgr *, .mcp-mgr *::before, .mcp-mgr *::after { box-sizing: border-box; }
.mcp-mgr__inner {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.mcp-mgr__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}
.mcp-mgr__heading {
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 500;
  letter-spacing: 0;
}
.mcp-mgr__subtitle {
  margin: 7px 0 0;
  max-width: 620px;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary);
}
.mcp-mgr__live {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  padding: 5px 9px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.2;
  white-space: nowrap;
}
.mcp-mgr__live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
  flex: none;
}
.mcp-mgr__live-dot--success { background: var(--dsw-alias-state-success-primary); }
.mcp-mgr__live-dot--warn { background: var(--dsw-alias-state-warn-primary); }
.mcp-mgr__live-dot--error { background: var(--dsw-alias-state-error-primary); }
.mcp-mgr__banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}
.mcp-mgr__banner-body { min-width: 0; }
.mcp-mgr__banner-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--dsw-alias-state-error-primary);
}
.mcp-mgr__banner-text {
  margin: 4px 0 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
}
.mcp-mgr__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.mcp-stat {
  min-width: 0;
  padding: 14px 16px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}
.mcp-stat__label {
  display: block;
  font-size: 12px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
}
.mcp-stat__value {
  display: block;
  margin-top: 5px;
  font-size: 22px;
  line-height: 1.15;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}
.mcp-mgr__section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mcp-mgr__section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.mcp-mgr__section-title {
  margin: 0;
  font-size: 13px;
  line-height: 1.4;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.mcp-mgr__section-meta {
  flex: none;
  font-size: 12px;
  line-height: 1.4;
  color: var(--dsw-alias-label-secondary);
}
.mcp-mgr__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mcp-server {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 18px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
}
.mcp-server__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.mcp-server__identity {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  flex: 1 1 260px;
  min-width: 0;
}
.mcp-server__glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 36px;
  height: 36px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
}
.mcp-server__content { min-width: 0; }
.mcp-server__name-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.mcp-server__name {
  margin: 0;
  font-size: 15px;
  line-height: 1.4;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.mcp-server__state {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  line-height: 1.4;
  font-weight: 550;
  color: var(--dsw-alias-label-secondary);
}
.mcp-server__state-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
}
.mcp-server__state--success { color: var(--dsw-alias-state-success-primary); }
.mcp-server__state--success .mcp-server__state-dot { background: var(--dsw-alias-state-success-primary); }
.mcp-server__state--warn { color: var(--dsw-alias-state-warn-primary); }
.mcp-server__state--warn .mcp-server__state-dot { background: var(--dsw-alias-state-warn-primary); }
.mcp-server__state--error { color: var(--dsw-alias-state-error-primary); }
.mcp-server__state--error .mcp-server__state-dot { background: var(--dsw-alias-state-error-primary); }
.mcp-server__state--idle { color: var(--dsw-alias-label-secondary); }
.mcp-server__state--idle .mcp-server__state-dot { background: var(--dsw-alias-state-idle-primary); }
.mcp-server__badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 6px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1;
}
.mcp-server__detail {
  margin: 5px 0 0;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--dsw-alias-label-secondary);
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.mcp-server__actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  flex: none;
}
.mcp-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 32px;
  padding: 0 11px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 8px;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12.5px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease, opacity 0.12s ease;
}
.mcp-btn:hover:not(:disabled):not([aria-disabled='true']) {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l2);
}
.mcp-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.mcp-btn:disabled,
.mcp-btn[aria-disabled='true'] {
  opacity: 0.55;
  cursor: default;
}
.mcp-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.mcp-probe {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding-top: 10px;
  border-top: 1px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary);
  font-size: 12.5px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.mcp-probe--running { color: var(--dsw-alias-label-secondary); }
.mcp-probe--passed { color: var(--dsw-alias-state-success-primary); }
.mcp-probe--warning { color: var(--dsw-alias-state-warn-primary); }
.mcp-probe--failed { color: var(--dsw-alias-state-error-primary); }
.mcp-probe__dot {
  flex: none;
  width: 6px;
  height: 6px;
  margin-top: 6px;
  border-radius: 50%;
  background: currentColor;
}
.mcp-probe__content { min-width: 0; }
.mcp-spinner {
  display: inline-block;
  flex: none;
  width: 13px;
  height: 13px;
  border: 1.5px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: mcp-mgr-spin 0.75s linear infinite;
}
.mcp-spinner--large { width: 20px; height: 20px; border-width: 2px; }
@keyframes mcp-mgr-spin { to { transform: rotate(360deg); } }
.mcp-mgr__state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 44px 24px;
  border: 1px dashed var(--dsw-alias-border-l2);
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
  text-align: center;
}
.mcp-mgr__state-icon {
  display: inline-flex;
  margin-bottom: 4px;
  color: var(--dsw-alias-label-secondary);
}
.mcp-mgr__state-title {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
  font-weight: 600;
}
.mcp-mgr__state-body {
  max-width: 460px;
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12.5px;
  line-height: 1.55;
}
.mcp-mgr__help {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.6;
}
@media (max-width: 720px) {
  .mcp-mgr { padding: 20px 16px 40px; }
  .mcp-mgr__header { flex-direction: column; gap: 12px; }
  .mcp-mgr__stats { grid-template-columns: 1fr; }
  .mcp-stat { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .mcp-stat__value { margin-top: 0; font-size: 18px; }
  .mcp-server { padding: 14px; }
  .mcp-server__actions { width: 100%; }
  .mcp-server__actions .mcp-btn { flex: 1 1 auto; }
  .mcp-mgr__banner { align-items: flex-start; flex-direction: column; }
}
@media (prefers-reduced-motion: reduce) {
  .mcp-spinner { animation: none; border-right-color: currentColor; opacity: 0.6; }
  .mcp-btn { transition: none; }
}
`

    function messageOf(error) {
      if (error && typeof error === 'object' && 'message' in error) return String(error.message)
      return String(error)
    }

    function clean(text) {
      return text.replace(/\s+$/, '')
    }

    function withoutKey(object, key) {
      const next = { ...object }
      delete next[key]
      return next
    }

    function formatTime(timestamp) {
      if (!Number.isFinite(timestamp)) return ''
      try {
        return new Date(timestamp).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      } catch {
        return ''
      }
    }

    function statusTone(status) {
      switch (status.state) {
        case 'connected':
          return 'success'
        case 'failed':
          return 'error'
        case 'connecting':
        case 'reconnecting':
        case 'waiting-credentials':
        case 'waiting-authorization':
          return 'warn'
        default:
          return 'idle'
      }
    }

    function statusLabel(status, t) {
      return t('status.' + status.state)
    }

    function cleanupIncomplete(status) {
      if (status.state === 'failed' && (status.reason === 'cleanup' || status.reason === 'unclosed-generation')) return true
      return Boolean(status.result && (status.result.closeConfirmed === false || status.result.cleanupError !== undefined))
    }

    function actionsBlocked(server) {
      return server.configured === false || cleanupIncomplete(server.status)
    }

    function statusDetail(status, t) {
      switch (status.state) {
        case 'connected':
          return t('detail.connected', { tools: status.toolCount, time: formatTime(status.connectedAt) })
        case 'connecting':
          return t('detail.connecting', { attempt: status.attempt + 1 })
        case 'reconnecting':
          return clean(t('detail.reconnecting', {
            time: formatTime(status.nextRetryAtMs),
            attempt: status.attempt,
            maxAttempts: status.maxAttempts,
            message: status.lastError || '',
          }))
        case 'waiting-credentials':
          return clean(t('detail.waiting-credentials', { message: status.lastError || t('detail.noDiagnostic') }))
        case 'waiting-authorization':
          return clean(t('detail.waiting-authorization', { message: status.lastError || t('detail.noDiagnostic') }))
        case 'disabled':
          return t('detail.disabled')
        case 'closed': {
          const result = status.result
          if (result && (result.closeConfirmed === false || result.cleanupError !== undefined)) {
            return clean(t('detail.closedWithCleanup', { message: result.cleanupError || t('detail.noDiagnostic') }))
          }
          return t('detail.closed')
        }
        case 'failed': {
          if (status.reason === 'load') {
            return clean(t('detail.failedLoad', { message: status.lastError || t('detail.noDiagnostic') }))
          }
          if (status.reason === 'cleanup') {
            const cleanup = status.result && status.result.cleanupError
            const message = cleanup || t('detail.noDiagnostic')
            return clean(t('detail.failedCleanup', { message }))
          }
          const message = status.lastError || ''
          if (status.reason === 'gave-up') return clean(t('detail.gaveUp', { message }))
          if (status.reason === 'reconnect-disabled') return clean(t('detail.reconnectDisabled', { message }))
          if (status.reason === 'unclosed-generation') {
            return clean(t('detail.unclosed', { message: status.lastError || t('detail.noDiagnostic') }))
          }
          return t('detail.noDiagnostic')
        }
        default:
          return t('detail.noDiagnostic')
      }
    }

    function probeTone(probe) {
      if (!probe) return 'none'
      if (probe.status === 'passed') {
        return probe.cleanupError !== undefined || probe.closeConfirmed === false ? 'warning' : 'passed'
      }
      return probe.status
    }

    function probeText(probe, t) {
      if (!probe) return ''
      if (probe.status === 'running') return t('result.running')
      if (probe.status === 'passed') {
        const base = probe.truncated
          ? t('result.passedTruncated', { tools: probe.tools, ms: probe.durationMs })
          : t('result.passed', { tools: probe.tools, ms: probe.durationMs })
        let text = base
        if (probe.cleanupError !== undefined) text += t('result.cleanupWarning', { message: probe.cleanupError })
        if (probe.closeConfirmed === false) text += t('result.closeUnconfirmed')
        return text
      }
      return probe.message || t('loadError.unknown')
    }

    class ManagerStore {
      constructor(ctx, remote, t) {
        this.ctx = ctx
        this.remote = remote
        this.t = t
        this.listeners = new Set()
        this.probeControllers = new Map()
        this.disposed = false
        this.retrying = false
        this.generation = 0
        this.state = {
          connection: 'connecting',
          servers: [],
          error: undefined,
          probes: {},
          restarting: {},
          notices: {},
          retrying: false,
        }
        this.attach(++this.generation)
      }

      getState() {
        return this.state
      }

      subscribe(listener) {
        this.listeners.add(listener)
        return () => {
          this.listeners.delete(listener)
        }
      }

      patch(change) {
        if (this.disposed) return
        this.state = Object.freeze({ ...this.state, ...change })
        for (const listener of [...this.listeners]) listener()
      }

      attach(generation) {
        const stream = this.ctx.remote.$stream({
          name: 'MCP Manager servers',
          open: signal => this.remote.watch(signal),
          ended: () => new Error(this.t('stream.ended')),
          carrierFailed: () => {
            if (!this.disposed && generation === this.generation) this.patch({ connection: 'reconnecting' })
          },
        })
        this.stream = stream
        this.observing = this.observe(stream, generation)
      }

      async observe(stream, generation) {
        try {
          for await (const item of stream) {
            if (this.disposed || generation !== this.generation) {
              try {
                item.accept()
              } catch {}
              return
            }
            const servers = Array.isArray(item.value) ? item.value : []
            const names = new Set(servers.map(server => server.name))
            const notices = Object.fromEntries(Object.entries(this.state.notices).filter(([name]) => names.has(name)))
            this.patch({ connection: 'ready', servers, error: undefined, notices })
            item.accept()
          }
          if (!this.disposed && generation === this.generation) {
            this.patch({ connection: 'error', error: this.t('stream.ended') })
          }
        } catch (error) {
          if (this.disposed || generation !== this.generation) return
          const message = messageOf(error)
          this.patch({ connection: 'error', error: message })
          try {
            this.ctx.logger && this.ctx.logger.warn && this.ctx.logger.warn('mcp-manager-panel: status stream failed: %s', message)
          } catch {}
        }
      }

      async retry() {
        if (this.disposed || this.retrying || this.state.connection !== 'error') return
        this.retrying = true
        const previous = this.stream
        const previousObserving = this.observing
        const generation = ++this.generation
        this.patch({ retrying: true })
        try {
          try {
            await previous.dispose()
          } catch {}
          try {
            await previousObserving
          } catch {}
          if (this.disposed) return
          this.patch({ connection: 'connecting', error: undefined })
          this.attach(generation)
        } catch (error) {
          if (!this.disposed && generation === this.generation) {
            this.patch({ connection: 'error', error: messageOf(error) })
          }
        } finally {
          this.retrying = false
          if (!this.disposed) this.patch({ retrying: false })
        }
      }

      setProbe(name, value) {
        this.patch({ probes: { ...this.state.probes, [name]: value } })
      }

      async probe(name) {
        if (this.disposed) return
        const previous = this.probeControllers.get(name)
        if (previous) previous.abort()
        const controller = new AbortController()
        this.probeControllers.set(name, controller)
        this.setProbe(name, { status: 'running' })
        try {
          const answer = await this.remote.probe(name, controller.signal)
          if (this.disposed || this.probeControllers.get(name) !== controller) return
          this.probeControllers.delete(name)
          if (!answer.ok) {
            this.setProbe(name, { status: 'failed', message: this.t('result.failed', { message: answer.error ? answer.error.message : this.t('loadError.unknown') }) })
            return
          }
          const result = answer.value
          if (result.ok) {
            const next = {
              status: 'passed',
              tools: result.toolNames.length,
              truncated: result.truncated,
              durationMs: result.durationMs,
              closeConfirmed: result.closeConfirmed !== false,
            }
            if (result.cleanupError) next.cleanupError = result.cleanupError
            this.setProbe(name, next)
          } else {
            this.setProbe(name, { status: 'failed', message: this.t('result.failed', { message: result.message || this.t('loadError.unknown') }) })
          }
        } catch (error) {
          if (this.disposed || this.probeControllers.get(name) !== controller) return
          this.probeControllers.delete(name)
          this.setProbe(name, { status: 'failed', message: this.t('result.failed', { message: messageOf(error) }) })
        }
      }

      async restart(name) {
        if (this.disposed || this.state.restarting[name]) return
        const controller = this.probeControllers.get(name)
        if (controller) {
          controller.abort()
          this.probeControllers.delete(name)
        }
        this.patch({
          restarting: { ...this.state.restarting, [name]: true },
          probes: withoutKey(this.state.probes, name),
          notices: { ...this.state.notices, [name]: this.t('announce.restarting', { name }) },
        })
        try {
          const answer = await this.remote.restart(name)
          if (this.disposed) return
          if (!answer || answer.ok === false) {
            const reason = answer && answer.error ? answer.error.message : this.t('loadError.unknown')
            this.patch({ notices: withoutKey(this.state.notices, name) })
            this.setProbe(name, { status: 'failed', message: this.t('result.restartFailed', { message: reason }) })
          } else {
            this.patch({ notices: { ...this.state.notices, [name]: this.t('announce.restartDone', { name }) } })
          }
        } catch (error) {
          if (!this.disposed) {
            this.patch({ notices: withoutKey(this.state.notices, name) })
            this.setProbe(name, { status: 'failed', message: this.t('result.restartFailed', { message: messageOf(error) }) })
          }
        } finally {
          if (!this.disposed) this.patch({ restarting: withoutKey(this.state.restarting, name) })
        }
      }

      async dispose() {
        if (this.disposed) return
        this.disposed = true
        this.generation += 1
        for (const controller of this.probeControllers.values()) controller.abort()
        this.probeControllers.clear()
        try {
          await this.stream.dispose()
        } finally {
          try {
            await this.observing
          } catch {}
        }
      }
    }

    function ManagerMark({ size = 16 }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block' },
      },
      h('rect', { x: 3.5, y: 4, width: 17, height: 7, rx: 2 }),
      h('rect', { x: 3.5, y: 13, width: 17, height: 7, rx: 2 }),
      h('circle', { cx: 7.5, cy: 7.5, r: 0.85, fill: 'currentColor', stroke: 'none' }),
      h('path', { d: 'M11 7.5h5.5' }),
      h('circle', { cx: 7.5, cy: 16.5, r: 0.85, fill: 'currentColor', stroke: 'none' }),
      h('path', { d: 'M11 16.5h5.5' }))
    }

    function SidebarIcon({ size = 16 }) {
      return h(ManagerMark, { size: typeof size === 'number' ? size : 16 })
    }

    function Spinner({ large = false }) {
      return h('span', { className: large ? 'mcp-spinner mcp-spinner--large' : 'mcp-spinner', 'aria-hidden': true })
    }

    function useStore(store) {
      const [snapshot, setSnapshot] = React.useState(() => store.getState())
      React.useEffect(() => {
        setSnapshot(store.getState())
        return store.subscribe(() => setSnapshot(store.getState()))
      }, [store])
      return snapshot
    }

    function Stat({ label, value, t }) {
      return h('div', { className: 'mcp-stat' },
        h('span', { className: 'mcp-stat__label' }, t(label)),
        h('span', { className: 'mcp-stat__value' }, String(value)))
    }

    function ServerCard({ server, t, probe, restarting, notice, onProbe, onRestart }) {
      const { name, configured, status } = server
      const tone = statusTone(status)
      const label = statusLabel(status, t)
      const detail = statusDetail(status, t)
      const probeRunning = Boolean(probe && probe.status === 'running')
      const transientBusy = probeRunning || Boolean(restarting)
      const blocked = actionsBlocked(server)
      const testBlocked = blocked
      const restartBlocked = blocked || status.state === 'disabled'
      const testDisabled = testBlocked || transientBusy
      const restartDisabled = restartBlocked || transientBusy
      const testNativeDisabled = testBlocked && !transientBusy
      const restartNativeDisabled = restartBlocked && !transientBusy
      const resultText = probeText(probe, t)
      return h('article', { className: 'mcp-server', 'data-mcp-server': name },
        h('div', { className: 'mcp-server__head' },
          h('div', { className: 'mcp-server__identity' },
            h('span', { className: 'mcp-server__glyph', 'aria-hidden': true }, h(ManagerMark, { size: 18 })),
            h('div', { className: 'mcp-server__content' },
              h('div', { className: 'mcp-server__name-row' },
                h('h3', { className: 'mcp-server__name' }, name),
                h('span', { className: 'mcp-server__state mcp-server__state--' + tone },
                  h('span', { className: 'mcp-server__state-dot', 'aria-hidden': true }),
                  label),
                configured ? null : h('span', { className: 'mcp-server__badge' }, t('server.removed'))),
              h('p', { className: 'mcp-server__detail' }, detail))),
          h('div', { className: 'mcp-server__actions', role: 'group', 'aria-label': t('server.actions', { name }) },
            h('button', {
              type: 'button',
              className: 'mcp-btn',
              onClick: () => { if (!testDisabled) onProbe(name) },
              disabled: testNativeDisabled ? true : undefined,
              'aria-disabled': testDisabled && !testNativeDisabled ? true : undefined,
              'aria-busy': probeRunning ? true : undefined,
            }, probeRunning ? h(Spinner) : null, t(probeRunning ? 'actions.testing' : 'actions.test')),
            h('button', {
              type: 'button',
              className: 'mcp-btn',
              onClick: () => { if (!restartDisabled) onRestart(name) },
              disabled: restartNativeDisabled ? true : undefined,
              'aria-disabled': restartDisabled && !restartNativeDisabled ? true : undefined,
              'aria-busy': restarting ? true : undefined,
            }, restarting ? h(Spinner) : null, t(restarting ? 'actions.restarting' : 'actions.restart')))),
        probe ? h('div', {
          className: 'mcp-probe mcp-probe--' + probeTone(probe),
          role: 'status',
          'aria-live': 'polite',
          'aria-atomic': true,
        },
        probeRunning ? h(Spinner) : h('span', { className: 'mcp-probe__dot', 'aria-hidden': true }),
        h('span', { className: 'mcp-probe__content' }, resultText)) : null,
        h('span', {
          className: 'mcp-sr-only',
          role: 'status',
          'aria-live': 'polite',
          'aria-atomic': true,
        }, notice || ''))
    }

    function ManagerPanel({ store, t }) {
      const snapshot = useStore(store)
      const { connection, servers, error, probes, restarting, notices, retrying } = snapshot
      const connected = servers.filter(server => server.status.state === 'connected').length
      const tools = servers.reduce((sum, server) => sum + (server.status.state === 'connected' ? server.status.toolCount : 0), 0)
      const showStats = connection === 'ready' || servers.length > 0
      const loading = servers.length === 0 && (connection === 'connecting' || connection === 'reconnecting')
      const empty = servers.length === 0 && connection === 'ready'
      let liveDot = 'mcp-mgr__live-dot'
      let liveText = t('live.connecting')
      if (connection === 'ready') {
        liveDot += ' mcp-mgr__live-dot--success'
        liveText = t('live.label')
      } else if (connection === 'reconnecting') {
        liveDot += ' mcp-mgr__live-dot--warn'
        liveText = t('live.reconnecting')
      } else if (connection === 'error') {
        liveDot += ' mcp-mgr__live-dot--error'
        liveText = t('live.paused')
      } else {
        liveDot += ' mcp-mgr__live-dot--warn'
      }
      return h('div', { className: 'mcp-mgr', 'data-mcp-manager-panel': '' },
        h('style', null, CSS),
        h('div', { className: 'mcp-mgr__inner' },
          h('header', { className: 'mcp-mgr__header' },
            h('div', null,
              h('h1', { className: 'mcp-mgr__heading' }, t('title')),
              h('p', { className: 'mcp-mgr__subtitle' }, t('subtitle'))),
            h('span', { className: 'mcp-mgr__live', 'aria-live': 'polite' },
              h('span', { className: liveDot, 'aria-hidden': true }),
              liveText)),
          connection === 'error' ? h('div', { className: 'mcp-mgr__banner', role: 'alert' },
            h('div', { className: 'mcp-mgr__banner-body' },
              h('div', { className: 'mcp-mgr__banner-title' }, t('loadError.title')),
              h('p', { className: 'mcp-mgr__banner-text' },
                t('loadError.body', { message: error || t('loadError.unknown') }))),
            h('button', {
              type: 'button',
              className: 'mcp-btn',
              onClick: () => { if (!retrying) store.retry() },
              'aria-disabled': retrying ? true : undefined,
              'aria-busy': retrying ? true : undefined,
            }, retrying ? h(Spinner) : null, t(retrying ? 'actions.retrying' : 'actions.retry'))) : null,
          showStats ? h('div', { className: 'mcp-mgr__stats', role: 'group', 'aria-label': t('stats.label') },
            h(Stat, { label: 'stats.servers', value: servers.length, t }),
            h(Stat, { label: 'stats.connected', value: connected, t }),
            h(Stat, { label: 'stats.tools', value: tools, t })) : null,
          loading ? h('div', { className: 'mcp-mgr__state', role: 'status', 'aria-live': 'polite' },
            h(Spinner, { large: true }),
            h('h2', { className: 'mcp-mgr__state-title' }, t('loading.title')),
            h('p', { className: 'mcp-mgr__state-body' }, t('loading.body'))) : null,
          empty ? h('div', { className: 'mcp-mgr__state' },
            h('span', { className: 'mcp-mgr__state-icon', 'aria-hidden': true }, h(ManagerMark, { size: 26 })),
            h('h2', { className: 'mcp-mgr__state-title' }, t('empty.title')),
            h('p', { className: 'mcp-mgr__state-body' }, t('empty.body'))) : null,
          servers.length > 0 ? h('section', { className: 'mcp-mgr__section', 'aria-labelledby': 'mcp-mgr-list-title' },
            h('div', { className: 'mcp-mgr__section-head' },
              h('h2', { className: 'mcp-mgr__section-title', id: 'mcp-mgr-list-title' }, t('list.title')),
              h('span', { className: 'mcp-mgr__section-meta' }, t('list.meta'))),
            h('div', { className: 'mcp-mgr__list' },
              servers.map(server => h(ServerCard, {
                key: server.name,
                server,
                t,
                probe: probes[server.name],
                restarting: Boolean(restarting[server.name]),
                notice: notices[server.name],
                onProbe: name => { store.probe(name) },
                onRestart: name => { store.restart(name) },
              })))) : null,
          h('p', { className: 'mcp-mgr__help' }, t('help'))))
    }

    const inject = ['remote', 'remote:mcpManager', 'slots', 'locale']

    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { en, zh }), 'mcp-manager-panel: dictionaries')
      const t = ctx.locale.bind(NS)
      const store = new ManagerStore(ctx, ctx.remote.mcpManager, t)
      ctx.effect(() => async () => { await store.dispose() }, 'mcp-manager-panel: status stream')
      ctx.effect(function* () {
        yield ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main',
          key: PANEL_ID,
          locale: NS,
          inject: () => ({ store, t }),
        }, ManagerPanel))
        yield ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist',
          id: PANEL_ID,
          order: 30,
          label: () => t('sidebar.label'),
          locale: NS,
        }, SidebarIcon))
      }, 'mcp-manager-panel: sidebar and page slots')
    }

    return { inject, apply }
  },
})
