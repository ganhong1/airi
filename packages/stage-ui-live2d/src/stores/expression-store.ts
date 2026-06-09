import { defineStore } from 'pinia'
import { ref } from 'vue'
import { emrLog } from '../utils/emr-logger'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ExpressionBlendMode = 'Add' | 'Multiply' | 'Overwrite'

/**
 * A single expression parameter entry tracked by the store.
 *
 * Each entry maps to a Live2D parameter that is controlled through the
 * expression system (either via exp3 files or direct parameter access).
 */
export interface ExpressionEntry {
  /** Human-readable name (Expression name or raw parameter ID). */
  name: string
  /** Live2D parameter ID (e.g. "ParamWatermarkOFF"). */
  parameterId: string
  /** How this value is applied on top of the base value. */
  blend: ExpressionBlendMode
  /** Runtime value that will be applied every frame. */
  currentValue: number
  /** Application-level default (may be overridden by the user via saveDefaults). */
  defaultValue: number
  /** Original default baked into the moc3 / exp3 file. */
  modelDefault: number
  /**
   * The exp3-specified target value for this parameter (e.g. -1, 1, 10).
   * Used by toggle to know what value to set when activating.
   * For parameters referenced by multiple groups, this stores the first
   * non-zero value encountered.
   */
  targetValue: number
  /** Active auto-reset timer handle, if any. */
  resetTimer?: ReturnType<typeof setTimeout>
}

/**
 * Describes a named expression group loaded from model3.json / exp3.json.
 *
 * One expression group can contain multiple parameter entries (e.g. "Cry"
 * may set both "ParamTear" and "ParamEyeWet").
 */
export interface ExpressionGroupDefinition {
  /** Expression name as declared in model3.json Expressions[].Name. */
  name: string
  /** Parameter entries that belong to this expression group. */
  parameters: {
    parameterId: string
    blend: ExpressionBlendMode
    value: number
  }[]
}

/** Serialisable snapshot returned to the LLM. */
export interface ExpressionState {
  name: string
  value: number
  default: number
  active: boolean
  autoResetAt?: number
}

/** Unified tool result envelope. */
export interface ExpressionToolResult {
  success: boolean
  error?: string
  state?: ExpressionState | ExpressionState[]
  available?: string[]
}

// ---------------------------------------------------------------------------
// Persistence helpers  (localStorage – no extra dependency needed)
// ---------------------------------------------------------------------------

function persistenceKey(modelId: string): string {
  return `expression-defaults:${modelId}`
}

function loadPersistedDefaults(modelId: string): Record<string, number> | null {
  try {
    const raw = localStorage.getItem(persistenceKey(modelId))
    if (!raw)
      return null
    return JSON.parse(raw) as Record<string, number>
  }
  catch {
    return null
  }
}

function savePersistedDefaults(modelId: string, defaults: Record<string, number>): void {
  try {
    localStorage.setItem(persistenceKey(modelId), JSON.stringify(defaults))
  }
  catch (err) {
    console.warn('[expression-store] Failed to persist defaults:', err)
  }
}

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------

export const useExpressionStore = defineStore('live2d-expressions', () => {
  // ---- state ---------------------------------------------------------------

  /** Map keyed by expression/parameter name -> entry. */
  const expressions = ref<Map<string, ExpressionEntry>>(new Map())

  /** Currently loaded model ID (used for persistence scoping). */
  const modelId = ref<string>('')

  /**
   * Named expression groups parsed from model3.json + exp3.json.
   * Keyed by expression name.
   */
  const expressionGroups = ref<Map<string, ExpressionGroupDefinition>>(new Map())

  /** LLM exposure mode: 'all' exposes everything, 'none' exposes nothing, 'custom' uses per-group map. */
  const llmMode = ref<'all' | 'none' | 'custom'>('none')

  /** Currently toggled-on group name (for mutual exclusion). */
  const _activeGroup = ref<string | null>(null)

  const log = emrLog.scope('expr-store')

  /** Per-group LLM exposure flags (only used when llmMode === 'custom'). */
  const llmExposed = ref<Map<string, boolean>>(new Map())

  // ---- internal helpers ----------------------------------------------------

  function clearAllTimers() {
    for (const entry of expressions.value.values()) {
      if (entry.resetTimer != null) {
        clearTimeout(entry.resetTimer)
        entry.resetTimer = undefined
      }
    }
  }

  function toState(entry: ExpressionEntry): ExpressionState {
    return {
      name: entry.name,
      value: entry.currentValue,
      default: entry.defaultValue,
      active: entry.currentValue !== entry.defaultValue,
      autoResetAt: entry.resetTimer != null ? Date.now() : undefined,
    }
  }

  function allNames(): string[] {
    return Array.from(expressions.value.keys())
  }

  // ---- public API ----------------------------------------------------------

  /**
   * Register all expression entries parsed from the model.
   * Called by the expression-controller after parsing exp3 data.
   */
  function registerExpressions(
    id: string,
    groups: ExpressionGroupDefinition[],
    parameterEntries: ExpressionEntry[],
  ) {
    log.debug('registerExpressions: invoked', { id, groupCount: groups.length, entryCount: parameterEntries.length })
    clearAllTimers()
    expressions.value.clear()
    expressionGroups.value.clear()
    _activeGroup.value = null
    modelId.value = id
    try { localStorage.removeItem('__AIRI_EXPR_STATE') } catch { /* ignore */ }
    try { localStorage.removeItem('__AIRI_EXPR_PUSH') } catch { /* ignore */ }

    for (const group of groups)
      expressionGroups.value.set(group.name, group)

    for (const entry of parameterEntries)
      expressions.value.set(entry.name, { ...entry })

    try {
      // Merge scan-discovered entries from the expression scanner (which
      // has already written to this key via writeExprDataToLocalStorage
      // during model setup, before registerExpressions is called).
      let scanGroups: { name: string, params: unknown }[] = []
      let scanEntries: { name: string, parameterId: string, blend: string, modelDefault: number, defaultValue: number, targetValue: number }[] = []
      try {
        const scanRaw = localStorage.getItem(`__AIRI_EXPR_DATA:${id}`)
        if (scanRaw) {
          const scanData = JSON.parse(scanRaw)
          const knownNames = new Set(parameterEntries.map(e => e.name || e.parameterId))
          for (const e of scanData.entries || []) {
            // Only keep scan entries that have no parameterId (these were
            // discovered by scanning exp3 files but not parsed by us).
            if (!knownNames.has(e.name || e.parameterId) && !e.parameterId)
              scanEntries.push(e)
          }
          const knownGroups = new Set(groups.map(g => g.name))
          for (const g of scanData.groups || []) {
            if (!knownGroups.has(g.name))
              scanGroups.push(g)
          }
        }
      } catch { /* ignore */ }

      localStorage.setItem(`__AIRI_EXPR_DATA:${id}`, JSON.stringify({
        modelId: id,
        groups: [
          ...groups.map(g => ({ name: g.name, params: g.parameters })),
          ...scanGroups,
        ],
        entries: [
          ...Array.from(expressions.value.values()).map(e => ({
            name: e.name, parameterId: e.parameterId, blend: e.blend,
            modelDefault: e.modelDefault, defaultValue: e.defaultValue, targetValue: e.targetValue,
          })),
          ...scanEntries,
        ],
      }))
      // Notify Settings window that expression data has been updated.
      // Electron cross-BrowserWindow storage events are unreliable, so
      // the Settings side polls __AIRI_EXPR_DATA_PUSH to detect changes.
      try { localStorage.setItem('__AIRI_EXPR_DATA_PUSH', JSON.stringify({ ts: Date.now(), modelId: id })) } catch { /* ignore */ }
    } catch { /* ignore */ }

    const persisted = loadPersistedDefaults(id)
    if (persisted) {
      for (const [name, defaultVal] of Object.entries(persisted)) {
        const entry = expressions.value.get(name)
        if (entry) {
          entry.defaultValue = defaultVal
          entry.currentValue = defaultVal
        }
      }
    }
  }

  /**
   * Resolve a name to either an expression group or a direct parameter entry.
   * Returns `'group'`, `'param'`, or `null`.
   */
  function resolve(name: string): { kind: 'group', group: ExpressionGroupDefinition } | { kind: 'param', entry: ExpressionEntry } | null {
    const group = expressionGroups.value.get(name)
    if (group)
      return { kind: 'group', group }

    const entry = expressions.value.get(name)
    if (entry)
      return { kind: 'param', entry }

    log.debug('resolve: not found', { name, available: [...expressionGroups.value.keys(), ...expressions.value.keys()] })
    return null
  }

  /**
   * Set an expression or parameter value.
   */
  function set(name: string, value: boolean | number, duration?: number): ExpressionToolResult {
    const resolved = resolve(name)

    if (!resolved) {
      return {
        success: false,
        error: `Expression or parameter "${name}" not found.`,
        available: allNames(),
      }
    }

    const numericValue = typeof value === 'boolean' ? (value ? 1 : 0) : value

    if (resolved.kind === 'group') {
      const states: ExpressionState[] = []
      for (const param of resolved.group.parameters) {
        const entry = expressions.value.get(param.parameterId)
        if (entry) {
          applyValue(entry, numericValue, duration)
          states.push(toState(entry))
        }
      }
      _pushExprState()
      return { success: true, state: states }
    }

    // Direct parameter
    applyValue(resolved.entry, numericValue, duration)
    _pushExprState()
    return { success: true, state: toState(resolved.entry) }
  }

  /**
   * Get expression state.
   */
  function get(name?: string): ExpressionToolResult {
    if (!name) {
      // Return all
      const states: ExpressionState[] = []
      for (const entry of expressions.value.values()) {
        states.push(toState(entry))
      }
      return { success: true, state: states }
    }

    const resolved = resolve(name)
    if (!resolved) {
      return {
        success: false,
        error: `Expression or parameter "${name}" not found.`,
        available: allNames(),
      }
    }

    if (resolved.kind === 'group') {
      const states: ExpressionState[] = []
      for (const param of resolved.group.parameters) {
        const entry = expressions.value.get(param.parameterId)
        if (entry)
          states.push(toState(entry))
      }
      return { success: true, state: states }
    }

    return { success: true, state: toState(resolved.entry) }
  }

  /**
   * Toggle an expression (flip between default and non-default).
   * Supports mutual exclusion for groups via `_activeGroup`.
   */
  function toggle(name: string, duration?: number, intensity?: number): ExpressionToolResult {
    log.debug('toggle: invoked', { name, duration, intensity })
    const resolved = resolve(name)
    if (!resolved) {
      return {
        success: false,
        error: `Expression or parameter "${name}" not found.`,
        available: allNames(),
      }
    }

    if (resolved.kind === 'group') {
      const isActive = _activeGroup.value === name
      const states: ExpressionState[] = []

      if (!isActive) {
        // mutual exclusion: reset all entries to defaults before activating
        for (const [, entry] of expressions.value.entries())
          applyValue(entry, entry.modelDefault)
        _activeGroup.value = name
        try { localStorage.setItem('__AIRI_ACTIVE_GROUP', name) } catch { /* ignore */ }
      } else {
        _activeGroup.value = null
        try { localStorage.removeItem('__AIRI_ACTIVE_GROUP') } catch { /* ignore */ }
      }

      const scale = intensity ?? 1
      for (const param of resolved.group.parameters) {
        const entry = expressions.value.get(param.parameterId)
        if (entry) {
          applyValue(entry, isActive ? entry.modelDefault : param.value * scale, duration)
          states.push(toState(entry))
        }
      }
      _pushExprState()
      return { success: true, state: states }
    }

    // Direct parameter toggle: flip between modelDefault and exp3 target value
    const entry = resolved.entry
    const newValue = entry.currentValue !== entry.modelDefault ? entry.modelDefault : entry.targetValue
    applyValue(entry, newValue, duration)
    _pushExprState()
    return { success: true, state: toState(entry) }
  }

  /**
   * One-shot activate an expression (no toggle). Does not flip off if already active.
   * Used by the emotion routing system.
   */
  function activate(name: string, duration?: number, intensity?: number): ExpressionToolResult {
    log.debug('activate: invoked', { name, duration, intensity })
    const resolved = resolve(name)
    if (!resolved)
      return { success: false, error: `Expression or parameter "${name}" not found.`, available: allNames() }

    const scale = intensity ?? 1

    if (resolved.kind === 'group') {
      for (const [, entry] of expressions.value.entries())
        applyValue(entry, entry.modelDefault)
      _activeGroup.value = name
      try { localStorage.setItem('__AIRI_ACTIVE_GROUP', name) } catch { /* ignore */ }

      const states: ExpressionState[] = []
      for (const param of resolved.group.parameters) {
        const entry = expressions.value.get(param.parameterId)
        if (entry) {
          applyValue(entry, param.value * scale, duration)
          states.push(toState(entry))
        }
      }
      _pushExprState()
      return { success: true, state: states }
    }

    const entry = resolved.entry
    applyValue(entry, entry.targetValue * scale, duration)
    _pushExprState()
    return { success: true, state: toState(entry) }
  }

  /**
   * Save current values as defaults (persisted across restarts).
   */
  function saveDefaults(): ExpressionToolResult {
    if (!modelId.value) {
      return { success: false, error: 'No model loaded.' }
    }

    const defaults: Record<string, number> = {}
    for (const [name, entry] of expressions.value) {
      entry.defaultValue = entry.currentValue
      defaults[name] = entry.currentValue
    }

    savePersistedDefaults(modelId.value, defaults)
    return { success: true }
  }

  /**
   * Reset all expressions to their default values.
   */
  function resetAll(): ExpressionToolResult {
    _activeGroup.value = null
    try { localStorage.removeItem('__AIRI_ACTIVE_GROUP') } catch { /* ignore */ }
    clearAllTimers()
    const states: ExpressionState[] = []
    for (const entry of expressions.value.values()) {
      entry.currentValue = entry.modelDefault
      states.push(toState(entry))
    }
    _pushExprState()
    return { success: true, state: states }
  }

  /**
   * Full cleanup when a model is unloaded.
   */
  function dispose() {
    clearAllTimers()
    expressions.value.clear()
    expressionGroups.value.clear()
    llmMode.value = 'none'
    llmExposed.value = new Map()
    modelId.value = ''
  }

  // ---- LLM exposure --------------------------------------------------------

  function setLlmMode(mode: 'all' | 'none' | 'custom') {
    llmMode.value = mode
  }

  function setLlmExposed(name: string, value: boolean) {
    llmExposed.value.set(name, value)
  }

  /** Check if a specific expression group is exposed to LLM tools. */
  function isExposedToLlm(name: string): boolean {
    if (llmMode.value === 'all')
      return true
    if (llmMode.value === 'none')
      return false
    return llmExposed.value.get(name) ?? false
  }

  // ---- private -------------------------------------------------------------

  function applyValue(entry: ExpressionEntry, value: number, duration?: number) {
    // Cancel existing timer
    if (entry.resetTimer != null) {
      clearTimeout(entry.resetTimer)
      entry.resetTimer = undefined
    }

    entry.currentValue = value

    // Schedule auto-reset if duration > 0
    if (duration && duration > 0) {
      const resetTo = entry.defaultValue
      entry.resetTimer = setTimeout(() => {
        entry.currentValue = resetTo
        entry.resetTimer = undefined
        _pushExprState()
      }, duration * 1000)
    }
  }

  function _pushExprState() {
    const state: { ts: number, entries: Record<string, number> } = { ts: Date.now(), entries: {} }
    for (const e of expressions.value.values()) {
      if (e.currentValue !== e.modelDefault)
        state.entries[e.parameterId || e.name] = e.currentValue
    }
    log.debug('_pushExprState: writing to localStorage', { ts: state.ts, entryCount: Object.keys(state.entries).length, keys: Object.keys(state.entries) })
    try { localStorage.setItem('__AIRI_EXPR_STATE', JSON.stringify(state)) } catch { /* ignore */ }
    try { localStorage.setItem('__AIRI_EXPR_PUSH', JSON.stringify({ ts: state.ts, keys: Object.keys(state.entries), full: state.entries })) } catch { /* ignore */ }
  }

  function _pullExprState() {
    try {
      const raw = localStorage.getItem('__AIRI_EXPR_STATE')
      if (!raw) return
      const state = JSON.parse(raw) as { ts: number, entries: Record<string, number> }
      let changed = 0
      for (const e of expressions.value.values()) {
        const id = e.parameterId || e.name
        if (id in state.entries) {
          if (e.currentValue !== state.entries[id]) changed++
          e.currentValue = state.entries[id]
        }
        else if (e.currentValue !== e.modelDefault && !e.resetTimer) {
          e.currentValue = e.modelDefault
          changed++
        }
      }
      log.debug('_pullExprState: synced from localStorage', { ts: state.ts, keys: Object.keys(state.entries).length, changed })
    } catch { /* ignore */ }
  }

  return {
    // State (read-only externally, but reactive)
    expressions,
    modelId,
    expressionGroups,
    _activeGroup,
    llmMode,
    llmExposed,

    // Actions
    registerExpressions,
    resolve,
    set,
    get,
    toggle,
    activate,
    saveDefaults,
    resetAll,
    dispose,
    setLlmMode,
    setLlmExposed,
    isExposedToLlm,
    _pushExprState,
    _pullExprState,
  }
})
