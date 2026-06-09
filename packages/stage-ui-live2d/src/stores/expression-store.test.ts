import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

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

const { useExpressionStore } = await import('./expression-store')

function makeEntry(overrides: Partial<{
  name: string
  parameterId: string
  blend: 'Add' | 'Multiply' | 'Overwrite'
  currentValue: number
  defaultValue: number
  modelDefault: number
  targetValue: number
}> = {}) {
  return {
    name: 'Param1',
    parameterId: 'Param1',
    blend: 'Add' as const,
    currentValue: 0,
    defaultValue: 0,
    modelDefault: 0,
    targetValue: 1,
    ...overrides,
  }
}

describe('expressionStore logging', () => {
  let store: ReturnType<typeof useExpressionStore>

  beforeEach(() => {
    vi.clearAllMocks()
    setActivePinia(createPinia())
    store = useExpressionStore()
  })

  describe('registerExpressions', () => {
    it('logs registered counts', () => {
      const group = { name: 'happy', parameters: [{ parameterId: 'Param1', blend: 'Add' as const, value: 1 }] }
      store.registerExpressions('model-1', [group], [makeEntry()])
      expect(mockScopedDebug).toHaveBeenCalledWith(
        'registerExpressions: invoked',
        expect.objectContaining({ id: 'model-1', groupCount: 1, entryCount: 1 }),
      )
    })
  })

  describe('resolve', () => {
    it('logs when name is not found', () => {
      const result = store.resolve('nonexistent')
      expect(result).toBeNull()
      expect(mockScopedDebug).toHaveBeenCalledWith(
        'resolve: not found',
        expect.objectContaining({ name: 'nonexistent' }),
      )
    })
  })

  describe('toggle', () => {
    it('logs toggle invocation with name and duration', () => {
      store.registerExpressions('m1', [], [makeEntry()])
      vi.clearAllMocks()
      store.toggle('Param1', 5, 1)
      expect(mockScopedDebug).toHaveBeenCalledWith(
        'toggle: invoked',
        expect.objectContaining({ name: 'Param1', duration: 5, intensity: 1 }),
      )
    })
  })

  describe('activate', () => {
    it('logs activate with scaled intensity', () => {
      store.registerExpressions('m1', [], [makeEntry()])
      vi.clearAllMocks()
      store.activate('Param1', 3, 0.5)
      expect(mockScopedDebug).toHaveBeenCalledWith(
        'activate: invoked',
        expect.objectContaining({ name: 'Param1', duration: 3, intensity: 0.5 }),
      )
    })
  })
})
