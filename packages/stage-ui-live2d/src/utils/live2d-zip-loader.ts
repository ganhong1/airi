import type { ModelSettings } from 'pixi-live2d-display/cubism4'

import JSZip from 'jszip'

import { Cubism4ModelSettings, ZipLoader } from 'pixi-live2d-display/cubism4'

import { decodeExpressionName, writeExprDataToLocalStorage } from './live2d-expression-scanner'

// ModelSettings with the runtime expressions array (from cubism4 model3.json)
interface ModelSettingsWithExpressions extends ModelSettings {
  expressions?: Array<{ Name: string, File: string }>
}

ZipLoader.zipReader = (data: Blob, _url: string) => JSZip.loadAsync(data, {
  // NOTICE: Smart encoding detection for ZIP filenames.
  // JSZip defaults to UTF-8, but many Live2D model ZIPs use GBK/Shift-JIS.
  // This function compares UTF-8 and GBK decodes and picks the one with more CJK characters.
  decodeFileName: (bytes: Uint8Array) => {
    // Validate UTF-8
    let isValidUtf8 = true
    for (let i = 0; i < bytes.length;) {
      const b = bytes[i]
      if (b < 128) { i++ }
      else if ((b & 0xE0) === 0xC0) {
        if (i + 1 >= bytes.length || (bytes[i + 1] & 0xC0) !== 0x80) { isValidUtf8 = false; break }
        i += 2
      }
      else if ((b & 0xF0) === 0xE0) {
        if (i + 2 >= bytes.length || (bytes[i + 1] & 0xC0) !== 0x80 || (bytes[i + 2] & 0xC0) !== 0x80) { isValidUtf8 = false; break }
        i += 3
      }
      else if ((b & 0xF8) === 0xF0) {
        if (i + 3 >= bytes.length || (bytes[i + 1] & 0xC0) !== 0x80 || (bytes[i + 2] & 0xC0) !== 0x80 || (bytes[i + 3] & 0xC0) !== 0x80) { isValidUtf8 = false; break }
        i += 4
      }
      else { isValidUtf8 = false; break }
    }
    let utf8Str = ''
    if (isValidUtf8) utf8Str = new TextDecoder('utf-8').decode(bytes)

    let gbkStr = ''
    try { gbkStr = new TextDecoder('gbk').decode(bytes) } catch { /* ignore */ }

    if (isValidUtf8 && utf8Str === gbkStr) return utf8Str
    if (!isValidUtf8 && !gbkStr) {
      let fallback = ''
      for (let j = 0; j < bytes.length; j++) fallback += String.fromCharCode(bytes[j])
      return fallback
    }
    if (isValidUtf8 && !gbkStr) return utf8Str
    if (!isValidUtf8 && gbkStr) return gbkStr

    // Both valid and different: pick the one with more CJK characters
    function countCJK(s: string) {
      let n = 0
      for (let k = 0; k < s.length; k++) {
        const cp = s.charCodeAt(k)
        if ((cp >= 0x4E00 && cp <= 0x9FFF) || (cp >= 0x3400 && cp <= 0x4DFF) || (cp >= 0xF900 && cp <= 0xFAFF)) n++
      }
      return n
    }
    const utf8Cjk = countCJK(utf8Str)
    const gbkCjk = countCJK(gbkStr)
    if (gbkCjk > utf8Cjk) return gbkStr
    if (isValidUtf8) return utf8Str
    return gbkStr
  },
} as any)

const defaultCreateSettings = ZipLoader.createSettings
ZipLoader.createSettings = async (reader: JSZip) => {
  const filePaths = Object.keys(reader.files)
  const settings = await (async () => {
    if (!filePaths.some(file => isSettingsFile(file))) {
      return createFakeSettings(filePaths)
    }
    return defaultCreateSettings(reader)
  })() as ModelSettingsWithExpressions

  // Extract CDI data from the zip if available
  try {
    const metadataSettings = settings as ModelSettings & {
      _cdiData?: unknown
      _expFiles?: Array<{ name: string, fileName: string, data: unknown }>
    }

    // Find and parse CDI file
    const cdiPath = filePaths.find(f => f.toLowerCase().endsWith('.cdi3.json'))
    if (cdiPath) {
      const cdiText = await reader.file(cdiPath)!.async('text')
      metadataSettings._cdiData = JSON.parse(cdiText)
      console.info('[ZipLoader] Extracted CDI data from:', cdiPath)
    }

    // Find and collect expression files
    const expPaths = filePaths.filter(f => f.toLowerCase().endsWith('.exp3.json') && !f.endsWith('items_pinned_to_model.json'))
    if (expPaths.length > 0) {
      const expFiles: Array<{ name: string, fileName: string, data: unknown }> = []
      const existingExprFiles = new Set<string>(
        (settings.expressions || []).map((e: { File?: string }) => e.File).filter((f): f is string => !!f),
      )
      for (const expPath of expPaths) {
        const expText = await reader.file(expPath)!.async('text')
        const baseName = decodeExpressionName(expPath)
        expFiles.push({
          name: baseName,
          fileName: expPath,
          data: JSON.parse(expText),
        })

        if (!existingExprFiles.has(expPath)) {
          if (!settings.expressions) settings.expressions = []
          settings.expressions.push({ Name: baseName, File: expPath })
          existingExprFiles.add(expPath)
        }
      }
      metadataSettings._expFiles = expFiles
    }

    writeExprDataToLocalStorage(settings)
  }
  catch (e) {
    console.warn('[ZipLoader] Failed to extract CDI/EXP metadata:', e)
  }

  return settings
}

export function isSettingsFile(file: string) {
  return file.endsWith('.model3.json') || file.endsWith('.model.json')
}

export function isMocFile(file: string) {
  return file.endsWith('.moc3')
}

export function basename(path: string): string {
  // https://stackoverflow.com/a/15270931
  return path.split(/[\\/]/).pop()!
}

// copy and modified from https://github.com/guansss/live2d-viewer-web/blob/f6060b2ce52c2e26b6b61fa903c837fe343f72d1/src/app/upload.ts#L81-L142
function createFakeSettings(files: string[]): ModelSettings {
  const mocFiles = files.filter(file => isMocFile(file))

  if (mocFiles.length !== 1) {
    const fileList = mocFiles.length ? `(${mocFiles.map(f => `"${f}"`).join(',')})` : ''

    throw new Error(`Expected exactly one moc file, got ${mocFiles.length} ${fileList}`)
  }

  const mocFile = mocFiles[0]
  const modelName = basename(mocFile).replace(/\.moc3?/, '')

  const textures = files.filter(f => f.endsWith('.png'))

  if (!textures.length) {
    throw new Error('Textures not found')
  }

  const motions = files.filter(f => f.endsWith('.mtn') || f.endsWith('.motion3.json'))
  const physics = files.find(f => f.includes('physics'))
  const pose = files.find(f => f.includes('pose'))

  const settings = new Cubism4ModelSettings({
    url: `${modelName}.model3.json`,
    Version: 3,
    FileReferences: {
      Moc: mocFile,
      Textures: textures,
      Physics: physics,
      Pose: pose,
      Motions: motions.length
        ? {
            '': motions.map(motion => ({ File: motion })),
          }
        : undefined,
    },
  })

  settings.name = modelName

  // provide this property for FileLoader
  Object.assign(settings, { _objectURL: `example://${settings.url}` })

  return settings
}

ZipLoader.readText = (jsZip: JSZip, path: string) => {
  const file = jsZip.file(path)

  if (!file) {
    throw new Error(`Cannot find file: ${path}`)
  }

  return file.async('text')
}

ZipLoader.getFilePaths = (jsZip: JSZip) => {
  const paths: string[] = []

  jsZip.forEach((relativePath, file) => {
    if (!file.dir) {
      paths.push(relativePath)
    }
  })

  return Promise.resolve(paths)
}

ZipLoader.getFiles = (jsZip: JSZip, paths: string[]) =>
  Promise.all(paths.map(
    async (path) => {
      const fileName = path.slice(path.lastIndexOf('/') + 1)

      const blob = await jsZip.file(path)!.async('blob')

      return new File([blob], fileName)
    },
  ))

// NOTICE: Override unzip to include expression files discovered by scanning.
// Standard cubism4 only extracts expression files listed in model3.json's
// FileReferences.Expressions. Models with extra .exp3.json files not referenced
// in model3.json need those files extracted so resolveURL can fetch them.
const _defaultUnzip = ZipLoader.unzip.bind(ZipLoader)
ZipLoader.unzip = async (reader: JSZip, settings: ModelSettingsWithExpressions) => {
  const result = await _defaultUnzip(reader, settings)

  // If settings has extra expression files not already extracted, add them
  if (settings.expressions && settings.expressions.length > 0) {
    const existingFileNames = new Set(result.map(f => f.name))
    const extraPaths: string[] = []

    for (const expr of settings.expressions as Array<{ File?: string }>) {
      if (expr.File && !existingFileNames.has(expr.File.split('/').pop()!)) {
        const file = reader.file(expr.File)
        if (file) extraPaths.push(expr.File)
      }
    }

    if (extraPaths.length > 0) {
      const extraFiles = await ZipLoader.getFiles(reader, extraPaths)
      result.push(...extraFiles)
    }
  }

  return result
}
