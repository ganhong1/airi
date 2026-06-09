import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('emrLog', () => {
  let emrLog: typeof import('./emr-logger').emrLog

  beforeEach(async () => {
    vi.resetModules()
    vi.stubGlobal('window', undefined)
    const mod = await import('./emr-logger')
    emrLog = mod.emrLog
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('calls console.debug for debug-level messages', () => {
    const spy = vi.spyOn(console, 'debug').mockImplementation(() => {})
    emrLog.debug('test message', { key: 'value' })
    expect(spy).toHaveBeenCalledWith('[EMR] test message', { key: 'value' })
    spy.mockRestore()
  })

  it('calls console.info for info-level messages', () => {
    const spy = vi.spyOn(console, 'info').mockImplementation(() => {})
    emrLog.info('info message')
    expect(spy).toHaveBeenCalledWith('[EMR] info message', '')
    spy.mockRestore()
  })

  it('calls console.error for error-level messages', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
    emrLog.error('error message', { detail: 'boom' })
    expect(spy).toHaveBeenCalledWith('[EMR] error message', { detail: 'boom' })
    spy.mockRestore()
  })

  it('handles missing data parameter', () => {
    const spy = vi.spyOn(console, 'debug').mockImplementation(() => {})
    emrLog.debug('no data')
    expect(spy).toHaveBeenCalledWith('[EMR] no data', '')
    spy.mockRestore()
  })

  describe('scope()', () => {
    it('creates a scoped logger with sub-tag prefix', () => {
      const spy = vi.spyOn(console, 'debug').mockImplementation(() => {})
      const log = emrLog.scope('test-tag')
      log.debug('scoped message', { x: 1 })
      expect(spy).toHaveBeenCalledWith('[EMR] [test-tag] scoped message', { x: 1 })
      spy.mockRestore()
    })

    it('scoped info level', () => {
      const spy = vi.spyOn(console, 'info').mockImplementation(() => {})
      const log = emrLog.scope('expr-store')
      log.info('registered', { count: 5 })
      expect(spy).toHaveBeenCalledWith('[EMR] [expr-store] registered', { count: 5 })
      spy.mockRestore()
    })

    it('scoped error level', () => {
      const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const log = emrLog.scope('scanner')
      log.error('parse failed', { file: 'test.exp3.json' })
      expect(spy).toHaveBeenCalledWith('[EMR] [scanner] parse failed', { file: 'test.exp3.json' })
      spy.mockRestore()
    })

    it('each scope call returns independent logger', () => {
      const spy = vi.spyOn(console, 'debug').mockImplementation(() => {})
      const logA = emrLog.scope('A')
      const logB = emrLog.scope('B')
      logA.debug('msg')
      logB.debug('msg')
      expect(spy).toHaveBeenNthCalledWith(1, '[EMR] [A] msg', '')
      expect(spy).toHaveBeenNthCalledWith(2, '[EMR] [B] msg', '')
      spy.mockRestore()
    })
  })

  describe('IPC integration', () => {
    it('survives without window.require (no Electron)', () => {
      // window is stubbed as undefined globally in beforeEach
      const spy = vi.spyOn(console, 'debug').mockImplementation(() => {})
      expect(() => emrLog.debug('no electron')).not.toThrow()
      expect(spy).toHaveBeenCalled()
      spy.mockRestore()
    })

    it('survives require throwing an error', async () => {
      vi.stubGlobal('window', {
        require: () => { throw new Error('require not available') },
      })
      vi.resetModules()
      const mod = await import('./emr-logger')
      const log = mod.emrLog
      const spy = vi.spyOn(console, 'debug').mockImplementation(() => {})
      expect(() => log.debug('graceful fallback')).not.toThrow()
      expect(spy).toHaveBeenCalled()
      spy.mockRestore()
    })
  })
})
