/**
 * EMR (Emotion Mapping Registry) Logger
 *
 * Three-level logging system that outputs to both DevTools console and
 * the Electron main process (via ipcRenderer).
 *
 * Usage:
 *   import { emrLog } from './emr-logger'
 *   emrLog.debug('expression controller initialised', { groups: 5 })
 *   emrLog.info('emotion route activated', { emotion: 'happy' })
 *   emrLog.error('exp3 parse failed', { file: 'angry.exp3.json', error })
 */

type LogLevel = 'debug' | 'info' | 'error'

interface LogEntry {
  ts: number
  level: LogLevel
  tag: string
  message: string
  data?: Record<string, unknown>
}

const LOG_PREFIX = '[EMR]'

let _ipc: { send(channel: string, ...args: unknown[]): void } | null = null
try {
  if (typeof window !== 'undefined' && 'require' in window) {
    const electron = (window as any).require?.('electron')
    _ipc = electron?.ipcRenderer ?? null
  }
} catch {
  /* not in Electron, console-only */
}

const LS_KEY = '__AIRI_EMR_LOG'
const MAX_LOG_ENTRIES = 200

function _persistToLocalStorage(entry: LogEntry) {
  try {
    const raw = localStorage.getItem(LS_KEY)
    const entries: LogEntry[] = raw ? JSON.parse(raw) : []
    entries.push(entry)
    if (entries.length > MAX_LOG_ENTRIES) entries.splice(0, entries.length - MAX_LOG_ENTRIES)
    localStorage.setItem(LS_KEY, JSON.stringify(entries))
  } catch { /* localStorage may be unavailable */ }
}

function _emit(level: LogLevel, message: string, data?: Record<string, unknown>) {
  const entry: LogEntry = {
    ts: Date.now(),
    level,
    tag: `${LOG_PREFIX}`,
    message,
    data,
  }

  // DevTools console
  const consoleMsg = `${entry.tag} ${message}`
  switch (level) {
    case 'debug':
      console.debug(consoleMsg, data ?? '')
      break
    case 'info':
      console.info(consoleMsg, data ?? '')
      break
    case 'error':
      console.error(consoleMsg, data ?? '')
      break
  }

  // localStorage persistence for cross-window debugging
  _persistToLocalStorage(entry)

  // Electron main process (non-blocking)
  if (_ipc) {
    try {
      _ipc.send('emr:log', entry)
    } catch {
      /* ipc send failure is non-fatal */
    }
  }
}

export const emrLog = {
  debug(message: string, data?: Record<string, unknown>) {
    _emit('debug', message, data)
  },
  info(message: string, data?: Record<string, unknown>) {
    _emit('info', message, data)
  },
  error(message: string, data?: Record<string, unknown>) {
    _emit('error', message, data)
  },

  /**
   * Create a scoped logger with a sub-tag.
   * Example: const log = emrLog.scope('expression-controller')
   *          log.debug('parsing', { file: 'angry.exp3.json' })
   *          // -> [EMR][expression-controller] parsing
   */
  scope(subTag: string) {
    return {
      debug: (message: string, data?: Record<string, unknown>) => {
        emrLog.debug(`[${subTag}] ${message}`, data)
      },
      info: (message: string, data?: Record<string, unknown>) => {
        emrLog.info(`[${subTag}] ${message}`, data)
      },
      error: (message: string, data?: Record<string, unknown>) => {
        emrLog.error(`[${subTag}] ${message}`, data)
      },
    }
  },
}
