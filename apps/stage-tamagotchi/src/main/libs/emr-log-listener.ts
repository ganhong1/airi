/**
 * EMR Log Listener — Electron Main Process
 *
 * Listens for `emr:log` IPC events from the renderer and writes them
 * to the main process console (visible via --enable-logging) and
 * optionally to a rolling log file.
 *
 * Register in main/index.ts:
 *   import { registerEmrLogListener } from './libs/emr-log-listener'
 *   registerEmrLogListener()
 */

import { ipcMain, app } from 'electron'
import { appendFileSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const MAX_LOG_SIZE = 5 * 1024 * 1024 // 5 MB rotation threshold
const LOG_DIR = join(app.getPath('userData'), 'logs')

interface LogEntry {
  ts: number
  level: 'debug' | 'info' | 'error'
  tag: string
  message: string
  data?: Record<string, unknown>
}

let _logPath = ''

function _ensureLogDir() {
  try {
    mkdirSync(LOG_DIR, { recursive: true })
    _logPath = join(LOG_DIR, 'emr.log')
  } catch {
    /* best effort */
  }
}

function _rotateIfNeeded() {
  try {
    const stat = statSync(_logPath)
    if (stat.size > MAX_LOG_SIZE) {
      const rotated = _logPath.replace(/\.log$/, `.${Date.now()}.log`)
      require('node:fs').renameSync(_logPath, rotated)
    }
  } catch {
    /* file doesn't exist yet */
  }
}

function _formatLine(entry: LogEntry): string {
  const iso = new Date(entry.ts).toISOString()
  const dataStr = entry.data ? ` ${JSON.stringify(entry.data)}` : ''
  return `${iso} [${entry.level.toUpperCase()}] ${entry.tag} ${entry.message}${dataStr}\n`
}

export function registerEmrLogListener() {
  _ensureLogDir()

  ipcMain.on('emr:log', (_event, entry: LogEntry) => {
    // Console output (visible with --enable-logging / Electron debug)
    const line = _formatLine(entry)
    switch (entry.level) {
      case 'debug':
        console.debug(line.trim())
        break
      case 'info':
        console.info(line.trim())
        break
      case 'error':
        console.error(line.trim())
        break
      default:
        console.log(line.trim())
    }

    // File output
    if (_logPath) {
      try {
        _rotateIfNeeded()
        appendFileSync(_logPath, line)
      } catch {
        /* file write failure is non-fatal */
      }
    }
  })

  console.log('[EMR] Log listener registered, writing to', _logPath || 'console only')
}
