import { beforeEach, describe, expect, it, vi } from 'vitest'

// Stub browser-only globals before any imports
vi.stubGlobal('window', {
  Live2DCubismCore: {},
})

const mockScopedDebug = vi.fn()
const mockScopedInfo = vi.fn()
const mockScopedError = vi.fn()
const mockScope = vi.fn(() => ({
  debug: mockScopedDebug,
  info: mockScopedInfo,
  error: mockScopedError,
}))

vi.mock('../utils/emr-logger', () => ({
  emrLog: {
    debug: vi.fn(),
    info: vi.fn(),
    error: vi.fn(),
    scope: mockScope,
  },
}))

const { decodeExpressionName } = await import('./live2d-expression-scanner')

describe('expressionScanner logging', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('decodeExpressionName', () => {
    it('logs decoded result for a normal path', () => {
      const result = decodeExpressionName('expressions/happy.exp3.json')
      expect(result).toBe('happy')
      expect(mockScopedDebug).toHaveBeenCalledWith(
        'decodeExpressionName: result',
        expect.objectContaining({ rawPath: 'expressions/happy.exp3.json', decodedName: 'happy' }),
      )
    })

    it('logs Shift-JIS detection', () => {
      // Provide raw bytes that look like Shift-JIS
      // The character '' triggers the high-bit detection
      const shiftJISPath = 'expressions/.exp3.json'
      decodeExpressionName(shiftJISPath)
      expect(mockScopedInfo).toHaveBeenCalledWith(
        'decodeExpressionName: Shift-JIS detected, decoded',
        expect.any(Object),
      )
    })
  })
})
