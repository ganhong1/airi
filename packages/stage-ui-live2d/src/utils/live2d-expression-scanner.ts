import type { Middleware } from 'pixi-live2d-display/cubism4'

import type { Live2DFactoryContext } from 'pixi-live2d-display/cubism4'
import { Live2DFactory } from 'pixi-live2d-display/cubism4'
import { emrLog } from './emr-logger'

const log = emrLog.scope('expr-scan')

let _pendingModelId: string | null = null

/** Set the model ID that the next expression scan should write to. */
export function setModelIdForExpressionScan(id: string | null) {
  _pendingModelId = id
}

/**
 * Decodes an expression file name from a raw path segment.
 *
 * Handles UTF-8 percent-encoding and Shift-JIS encoded filenames
 * commonly found in Live2D model ZIPs.
 */
export function decodeExpressionName(rawPath: string): string {
  let name = rawPath.replace(/\.exp3\.json$/i, '').split('/').pop() || ''
  try { name = decodeURIComponent(name) } catch { /* keep raw */ }

  // NOTICE: Many Live2D model ZIPs use Shift-JIS encoding.
  // Detect single-byte high-bit characters (0x80-0xFF) which indicate
  // a legacy encoding, then try Shift-JIS decode.
  try {
    let maybeShiftJIS = false
    for (let i = 0; i < name.length; i++) {
      const c = name.charCodeAt(i)
      if (c > 127 && c < 256) { maybeShiftJIS = true; break }
      if (c > 255) { maybeShiftJIS = false; break }
    }
    if (maybeShiftJIS) {
      const bytes = new Uint8Array(name.length)
      for (let i = 0; i < name.length; i++) bytes[i] = name.charCodeAt(i)
      const decoded = new TextDecoder('shift_jis').decode(bytes)
      if (decoded && decoded.length > 0) {
        log.info('decodeExpressionName: Shift-JIS detected, decoded', { rawPath, name, decoded })
        name = decoded
      }
    }
  } catch { /* keep original */ }

  log.debug('decodeExpressionName: result', { rawPath, decodedName: name })
  return name
}

/**
 * Merges scanned expression names into existing modelId-scoped __AIRI_EXPR_DATA
 * in localStorage.
 *
 * The existing data (written by registerExpressions) already has full entries
 * with proper parameterId, blend, modelDefault etc. from the exp3.json parse.
 * This function only appends expression group names that were discovered by
 * scanning but are not yet in the existing data — without overwriting the
 * properly-parsed entries.
 */
export function writeExprDataToLocalStorage(settings: {
  url?: string
  expressions?: Array<{ Name: string }>
}) {
  try {
    if (!settings.expressions || settings.expressions.length === 0) return

    const modelId = _pendingModelId || settings.url || ''

    // Only preserve previous scan-discovered entries (those with empty
    // parameterId), not parsed entries that may belong to a different
    // model loaded under the same modelId.
    let existingScanGroups: { name: string, params?: unknown }[] = []
    let existingScanEntries: { name: string, parameterId: string, blend: string, modelDefault: number, defaultValue: number, targetValue: number }[] = []
    const existingNames = new Set<string>()
    try {
      const raw = localStorage.getItem(`__AIRI_EXPR_DATA:${modelId}`)
      if (raw) {
        const d = JSON.parse(raw)
        for (const g of d.groups || []) {
          if (!g.params || (g.params as any).length === 0) {
            existingScanGroups.push(g)
            existingNames.add(g.name)
          }
        }
        for (const e of d.entries || []) {
          if (!e.parameterId) {
            existingScanEntries.push(e)
            existingNames.add(e.name || e.parameterId)
          }
        }
      }
    } catch { /* ignore */ }

    const newGroups = settings.expressions
      .filter((e: { Name: string }) => !existingNames.has(e.Name))
      .map((e: { Name: string }) => ({ name: e.Name, params: [] }))

    const newEntries = settings.expressions
      .filter((e: { Name: string }) => !existingNames.has(e.Name))
      .map((e: { Name: string }) => ({
        name: e.Name,
        parameterId: '',
        blend: 'Multiply' as const,
        modelDefault: 0,
        defaultValue: 0,
        targetValue: 1,
      }))

    if (newGroups.length === 0 && newEntries.length === 0) return

    const merged = {
      modelId,
      groups: [...existingScanGroups, ...newGroups],
      entries: [...existingScanEntries, ...newEntries],
    }

    localStorage.setItem(`__AIRI_EXPR_DATA:${modelId}`, JSON.stringify(merged))
    try { localStorage.setItem('__AIRI_EXPR_DATA_PUSH', JSON.stringify({ ts: Date.now(), modelId })) } catch { /* ignore */ }
  } catch { /* ignore */ }
}

/**
 * Scans all files/ZIP entries for .exp3.json files that are NOT already
 * registered in settings.expressions, and adds them.
 *
 * This handles models where expression files exist in the archive but are
 * not referenced in model3.json's FileReferences.Expressions.
 */
function scanExpressionFiles(source: unknown) {
  if (!Array.isArray(source)) return

  const settings = (source as any).settings
  if (!settings) return

  if (!settings.expressions) settings.expressions = []

  const existingFiles = new Set<string>(
    settings.expressions.map((e: { File?: string }) => e.File),
  )

  for (const file of source as Array<{ webkitRelativePath?: string, name?: string }>) {
    const path = file.webkitRelativePath || file.name || ''
    if (!path.toLowerCase().endsWith('.exp3.json') || path.toLowerCase().endsWith('items_pinned_to_model.json'))
      continue

    if (existingFiles.has(path)) continue

    const displayName = decodeExpressionName(path)
    log.debug('scanExpressionFiles: found exp3', { path, displayName })

    settings.expressions.push({ Name: displayName, File: path })
    existingFiles.add(path)
  }

  writeExprDataToLocalStorage(settings)
}

/**
 * Middleware that runs after settings are created to discover expression files
 * that are not explicitly listed in model3.json.
 *
 * Also handles FileLoader.filesMap registration so expression files discovered
 * by scanning are accessible via settings.resolveURL().
 */
export const expressionScanMiddleware: Middleware<Live2DFactoryContext> = async (context, next) => {
  await next()

  const ctx = context as any
  const source = ctx.source
  log.debug('expressionScanMiddleware: running', { hasFileArray: !!(ctx.__opfsSourceFiles || Array.isArray(source)) })

  // After all middlewares complete, context.source may be:
  // - A ModelSettings instance (FileLoader path) — source IS the settings
  // - A File array with .settings attached (ZipLoader path when FileLoader
  //   hasn't processed it yet — though in practice FileLoader runs first)
  const settings = source?._objectURL
    ? source  // source is already a settings object
    : source?.settings  // source is a File array with attached settings

  // Retrieve the original File array for expression file registration.
  // For OPFS cache hits, checkMiddleware stashes it on context.__opfsSourceFiles
  // because FileLoader.factory replaces context.source with settings and the
  // original File objects are no longer reachable. For ZipLoader models, the
  // _objectURL starts with zip:// so this block is skipped entirely.
  const fileArray: Array<{ webkitRelativePath?: string, name?: string }> | undefined =
    ctx.__opfsSourceFiles || (Array.isArray(source) ? source : undefined)

  // Scan for exp3.json files not referenced in model3.json. This only runs
  // when we have the original File array; when we don't (e.g. settings-only),
  // the model3.json expressions are already in settings.expressions.
  if (fileArray) {
    scanExpressionFiles(fileArray)
  }
  else if (settings) {
    // When the file array is not available (OPFS cache hit, FileLoader path),
    // still sync expression data to localStorage so the Settings window can
    // display the expression list. scanExpressionFiles would do this but it
    // needs the File array to have .settings attached.
    writeExprDataToLocalStorage(settings)
  }

  // NOTICE: _FileLoader.upload() only registers files from
  // settings.getDefinedFiles() which excludes FileReferences.Expressions.
  // We must explicitly register expression files in FileLoader.filesMap
  // so that settings.resolveURL() (which delegates to _FileLoader.resolveURL)
  // can find them. For zip:// URLs, resolution goes through the zip reader
  // instead, so this block is skipped.
  if (settings?._objectURL && !settings._objectURL.startsWith('zip://')) {
    try {
      const { FileLoader } = await import('pixi-live2d-display/cubism4')
      const fileMap = FileLoader.filesMap?.[settings._objectURL]
      if (fileMap && settings.expressions) {
        for (const expr of settings.expressions as Array<{ File?: string }>) {
          if (expr.File && !fileMap[expr.File]) {
            if (fileArray) {
              // NOTICE: model3.json expression File paths may be URL-encoded
              // (encodeModelSettings in opfs-loader.ts). File.webkitRelativePath
              // is always the raw path. Try both to find the match.
              let match = fileArray.find(f => (f.webkitRelativePath || f.name || '') === expr.File)
              if (!match) {
                try {
                  const decoded = decodeURI(expr.File)
                  if (decoded !== expr.File) {
                    match = fileArray.find(f => (f.webkitRelativePath || f.name || '') === decoded)
                  }
                } catch { /* keep original */ }
              }
              if (match) {
                fileMap[expr.File] = URL.createObjectURL(match as unknown as Blob)
              }
            }
          }
        }
      }
    } catch { /* FileLoader not available or not needed */ }
  }
}

/**
 * Register the expression scan middleware in the Live2D pipeline.
 */
export function registerExpressionScanner() {
  if (Live2DFactory.live2DModelMiddlewares.includes(expressionScanMiddleware))
    return

  // Insert after all existing middlewares so settings are already created
  Live2DFactory.live2DModelMiddlewares.push(expressionScanMiddleware)
}
