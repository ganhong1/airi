<script setup lang="ts">
import type { ModelSettingsRuntimeSnapshot } from './runtime'

import { defaultModelParameters, useExpressionStore, useLive2dParams, useSettingsLive2d } from '@proj-airi/stage-ui-live2d'
import { emrLog } from '@proj-airi/stage-ui-live2d/utils/emr-logger'
import { OPFSCache } from '@proj-airi/stage-ui-live2d/utils/opfs-loader'
import { useSettings } from '../../../../stores/settings'
import { useDisplayModelsStore } from '../../../../stores/display-models'
import { Button, Checkbox, FieldCheckbox, FieldCombobox, FieldRange, SelectTab } from '@proj-airi/ui'
import { storeToRefs } from 'pinia'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import { PropertyPoint } from '../../../data-pane'
import { Section } from '../../../layouts'
import { ColorPalette } from '../../../widgets'

const props = withDefaults(defineProps<{
  palette: string[]
  allowExtractColors?: boolean
  runtimeSnapshot: ModelSettingsRuntimeSnapshot
}>(), {
  allowExtractColors: true,
})
defineEmits<{
  (e: 'extractColorsFromModel'): void
}>()

const { t } = useI18n()

const settings = useSettingsLive2d()
const {
  live2dEyeTracking,
  live2dModelEyeOffset,
  live2dIdleAnimationEnabled,
  live2dAutoBlinkEnabled,
  live2dForceAutoBlinkEnabled,
  live2dExpressionEnabled,
  live2dShadowEnabled,
  live2dMaxFps,
  live2dRenderScale,
  live2dForceIdleEyeAnimation,
} = storeToRefs(settings)

const live2d = useLive2dParams()
const {
  scale,
  position,
  modelParameters,
  currentMotion,
} = storeToRefs(live2d)

const expressionStore = useExpressionStore()
const { expressions, expressionGroups, _activeGroup } = storeToRefs(expressionStore)

function _toggleExprGroup(groupName: string) { expressionStore.toggle(groupName) }

const mainSettings = useSettings()
const displayModelsStore = useDisplayModelsStore()

// Populate expression store from modelId-scoped localStorage.
// Called on mount and whenever the selected model changes.
function _loadExprData(mid: string | undefined) {
  const gs = expressionStore.expressionGroups
  const es = expressionStore.expressions
  if (!mid) { gs.clear(); es.clear(); return }
  try {
    const raw = localStorage.getItem(`__AIRI_EXPR_DATA:${mid}`)
    if (!raw) { gs.clear(); es.clear(); return }
    const data = JSON.parse(raw) as { groups?: { name: string, params: unknown }[], entries?: { name: string, parameterId: string, blend: string, modelDefault: number, defaultValue: number, targetValue: number }[] }
    gs.clear()
    es.clear()
    const gList = data.groups || []
    for (let i = 0; i < gList.length; i++) {
      const g = gList[i]
      gs.set(g.name, { name: g.name, parameters: (g as any).params || [] })
    }
    const eList = data.entries || []
    for (let j = 0; j < eList.length; j++) {
      const ej = eList[j]
      const ejName = typeof ej === 'string' ? ej : (ej.name || ej.parameterId)
      es.set(ejName, {
        name: ejName,
        parameterId: typeof ej !== 'string' ? ej.parameterId : '',
        blend: (typeof ej !== 'string' ? ej.blend : 'Multiply') as any,
        modelDefault: typeof ej !== 'string' ? ej.modelDefault : 0,
        defaultValue: typeof ej !== 'string' ? ej.defaultValue : 0,
        targetValue: typeof ej !== 'string' ? ej.targetValue : 0,
        currentValue: typeof ej !== 'string' ? ej.modelDefault : 0,
      })
    }
  } catch { /* ignore */ }
}
watch(() => mainSettings.stageModelSelected, _loadExprData, { immediate: true })

// Poll for expression data changes written by the Stage window.
// Electron cross-BrowserWindow storage events are broken, so we use the
// same polling strategy as the Stage side's _pollExprState.
let _dataLastTs = 0
let _dataPollTimer: ReturnType<typeof setInterval> | null = null
function _pollExprData() {
  try {
    const raw = localStorage.getItem('__AIRI_EXPR_DATA_PUSH')
    if (!raw) return
    const push = JSON.parse(raw) as { ts: number, modelId: string }
    if (push.ts > _dataLastTs) {
      _dataLastTs = push.ts
      const mid = mainSettings.stageModelSelected
      if (mid) _loadExprData(mid)
    }
  } catch { /* ignore */ }
}
_dataPollTimer = setInterval(_pollExprData, 100)
onUnmounted(() => { if (_dataPollTimer) { clearInterval(_dataPollTimer); _dataPollTimer = null } })

window.addEventListener('storage', (e) => {
  if (e.key?.startsWith('__AIRI_EXPR_DATA:')) {
    const mid = mainSettings.stageModelSelected; if (!mid || e.key !== `__AIRI_EXPR_DATA:${mid}`) return
    const xs = useExpressionStore()
    const gs = xs.expressionGroups
    const es = xs.expressions
    gs.clear()
    es.clear()
    try {
      if (e.newValue) {
        const d = JSON.parse(e.newValue)
        const gL = d.groups || []
        for (let i = 0; i < gL.length; i++) {
          const g = gL[i]
          gs.set(g.name, { name: g.name, parameters: g.params || [] })
        }
        const eL = d.entries || []
        for (let j = 0; j < eL.length; j++) {
          const ejj = eL[j]
          const ejjName = typeof ejj === 'string' ? ejj : (ejj.name || ejj.parameterId)
          es.set(ejjName, {
            name: ejjName,
            parameterId: typeof ejj !== 'string' ? ejj.parameterId : '',
            blend: (typeof ejj !== 'string' ? ejj.blend : 'Multiply') as any,
            modelDefault: typeof ejj !== 'string' ? ejj.modelDefault : 0,
            defaultValue: typeof ejj !== 'string' ? ejj.defaultValue : 0,
            targetValue: typeof ejj !== 'string' ? ejj.targetValue : 0,
            currentValue: typeof ejj !== 'string' ? ejj.modelDefault : 0,
          })
        }
      }
    } catch { /* ignore */ }
      // Re-create default expression routes now that data is available
      loadEmotionRoutes()
  }
})

// Emotion Mapping Registry
const emotionRouteForm = ref<Record<string, { concurrent: boolean, expression?: { target: string, intensity: number, duration: number }, motion?: { group: string, index: number } }>>({})
const logUi = emrLog.scope('emr-ui')
const durationOptions = [
  { value: 1, label: '1s' },
  { value: 2, label: '2s' },
  { value: 3, label: '3s' },
  { value: 5, label: '5s' },
  { value: 10, label: '10s' },
]

const _motionOpts = ref<{ value: string | null, label: string }[]>([{ value: null, label: 'None' }])
watch(() => live2d.availableMotions, (motions) => {
  const seen = new Set<string>()
  const opts: { value: string | null, label: string }[] = [{ value: null, label: 'None' }]
  for (const m of motions || []) {
    if (!seen.has(m.motionName)) {
      seen.add(m.motionName)
      opts.push({ value: `${m.motionName}|${m.motionIndex ?? 0}`, label: m.motionName })
    }
  }
  _motionOpts.value = opts
}, { immediate: true })
const motionSelectOptions = computed(() => _motionOpts.value)

const _exprOpts = ref<{ value: string | null, label: string }[]>([{ value: null, label: 'None' }])
watch(() => {
  const seen = new Set<string>()
  const opts: { value: string | null, label: string }[] = [{ value: null, label: 'None' }]
  for (const [key] of expressionGroups.value || new Map()) {
    seen.add(key)
    opts.push({ value: key, label: `${key} (group)` })
  }
  for (const [key] of expressions.value || new Map()) {
    if (!seen.has(key)) {
      seen.add(key)
      opts.push({ value: key, label: key })
    }
  }
  try {
    const mid = mainSettings.stageModelSelected; if (!mid) return opts
    const raw = localStorage.getItem(`__AIRI_EXPR_DATA:${mid}`)
    if (raw) {
      const data = JSON.parse(raw) as { groups?: { name: string }[], entries?: (string | { name: string, parameterId: string })[] }
      for (const g of data.groups || []) {
        const gn = typeof g === 'string' ? g : g.name
        if (!seen.has(gn)) { seen.add(gn); opts.push({ value: gn, label: `${gn} (group)` }) }
      }
      for (const e of data.entries || []) {
        const en = typeof e === 'string' ? e : (e.name || e.parameterId)
        if (!seen.has(en)) { seen.add(en); opts.push({ value: en, label: en }) }
      }
    }
  } catch { /* ignore */ }
  return opts
}, (v) => { _exprOpts.value = v }, { immediate: true, deep: true })
const expressionSelectOptions = computed(() => _exprOpts.value)

function loadEmotionRoutes() {
  logUi.debug('loadEmotionRoutes: invoked', { mid: mainSettings.stageModelSelected })
  const mid = mainSettings.stageModelSelected
  if (!mid) { emotionRouteForm.value = {}; return }
  const entry = live2d.emotionMapRegistry[mid]
  if (entry?.routes) {
    emotionRouteForm.value = JSON.parse(JSON.stringify(entry.routes))
  } else {
    const routes: Record<string, any> = {}
    // Populate defaults from available expressions
    const allExprs = Array.from(new Set([
      ...Array.from(expressionStore.expressionGroups.keys()),
      ...Array.from(expressionStore.expressions.keys()),
    ]))
    // Also include expressions discovered by scanner but not yet in the store
    try {
      const raw = localStorage.getItem(`__AIRI_EXPR_DATA:${mid}`)
      if (raw) {
        const data = JSON.parse(raw)
        for (const g of data.groups || []) allExprs.push(g.name)
        for (const e of data.entries || []) allExprs.push(e.name || e.parameterId)
      }
    } catch { /* ignore */ }
    for (const expr of allExprs) {
      if (!routes[expr])
        routes[expr] = { expression: { target: expr, intensity: 1, duration: 3 }, concurrent: false }
    }
    const displayName = mainSettings.stageModelSelectedDisplayModel?.name || mid
    live2d.emotionMapRegistry = { ...live2d.emotionMapRegistry, [mid]: { name: displayName, routes, _lastUpdated: Date.now() } }
    emotionRouteForm.value = JSON.parse(JSON.stringify(routes))
  }
}

function saveEmotionRoute(emotion: string) {
  logUi.debug('saveEmotionRoute: invoked', { emotion, mid: mainSettings.stageModelSelected })
  const mid = mainSettings.stageModelSelected
  if (!mid) return
  const slot = emotionRouteForm.value[emotion]
  if (!slot) { logUi.debug('saveEmotionRoute: empty slot', { emotion }); return }
  const reg = JSON.parse(JSON.stringify(live2d.emotionMapRegistry))
  const displayName = mainSettings.stageModelSelectedDisplayModel?.name || mid
  if (!reg[mid]) reg[mid] = { name: displayName, routes: {}, _lastUpdated: 0 }
  reg[mid].routes[emotion] = JSON.parse(JSON.stringify(slot))
  reg[mid]._lastUpdated = Date.now()
  live2d.emotionMapRegistry = reg
}

function addKeywordRoute() {
  logUi.debug('addKeywordRoute: invoked')
  const mid = mainSettings.stageModelSelected
  if (!mid) { logUi.debug('addKeywordRoute: no model selected'); alert('Please select a model first.'); return }
  const keyword = prompt('Enter keyword name:')
  logUi.debug('addKeywordRoute: prompt returned', { raw: keyword })
  if (!keyword?.trim()) return
  const kw = keyword.trim().toLowerCase()
  if (emotionRouteForm.value[kw]) { logUi.debug('addKeywordRoute: duplicate keyword', { kw }); alert(`Keyword '${kw}' already exists.`); return }
  emotionRouteForm.value = { ...emotionRouteForm.value, [kw]: { concurrent: false } }
  saveEmotionRoute(kw)
  alert(`Keyword '${kw}' added.`)
}

function _confirmDelete(emotion: string) {
  return confirm(`Delete keyword '${emotion}'?`)
}

function manageRegistries() {
  const reg = live2d.emotionMapRegistry || {}
  const entries = Object.keys(reg).filter(k => Object.prototype.hasOwnProperty.call(reg, k))
  const lines: string[] = []
  lines.push('=== Emotion Mapping Registry Manager ===\n')
  lines.push(`Registered models: ${entries.length}\n\n`)
  if (entries.length === 0) {
    alert('No registered models. Registry is empty.')
    return
  }
  const currentMid = mainSettings.stageModelSelected || ''
  for (let i = 0; i < entries.length; i++) {
    const mid = entries[i]
    const entry = reg[mid] || {}
    const name = entry.name || mid
    const kwCount = entry.routes ? Object.keys(entry.routes).length : 0
    const lastUpd = entry._lastUpdated ? new Date(entry._lastUpdated).toLocaleString() : 'N/A'
    const isActive = mid === currentMid
    lines.push(`${i + 1}. ${name}${isActive ? ' [ACTIVE]' : ''}\n`)
    lines.push(`   Model ID: ${mid}\n`)
    lines.push(`   Keywords: ${kwCount}\n`)
    lines.push(`   Updated: ${lastUpd}\n\n`)
  }
  lines.push('---\nEnter a number to DELETE that model registry, or 0 to cancel.\n')
  lines.push('Type "purge" to remove orphaned registries.\n')
  const action = prompt(lines.join(''))
  if (!action) return
  if (action.toLowerCase() === 'purge') {
    if (confirm('Remove all registries for models that no longer exist?')) {
      const knownIds = [currentMid]
      const displayModels = displayModelsStore.displayModels || []
      for (const dm of displayModels) {
        if (dm.id) knownIds.push(dm.id)
      }
      live2d.purgeOrphanedRegistries(knownIds)
      alert('Orphaned registries cleaned.')
    }
    return
  }
  const num = parseInt(action, 10)
  if (num > 0 && num <= entries.length) {
    const targetId = entries[num - 1]
    if (targetId === currentMid) {
      alert('Cannot delete the currently active model registry. Switch models first.')
      return
    }
    const targetName = reg[targetId]?.name || targetId
    if (confirm(`Delete ENTIRE registry for "${targetName}"?\nThis removes all ${reg[targetId]?.routes ? Object.keys(reg[targetId].routes).length : 0} keyword mappings.\nThis action cannot be undone.`)) {
      live2d.deleteModelRegistry(targetId)
      alert(`Deleted registry for: ${targetName}`)
      manageRegistries()
    }
  }
}

function resetEmotionRoutes() {
  const mid = mainSettings.stageModelSelected
  if (!mid || !live2d.DEFAULT_EMOTION_MAP) return
  const displayName = mainSettings.stageModelSelectedDisplayModel?.name || mid
  live2d.emotionMapRegistry = { ...live2d.emotionMapRegistry, [mid]: { name: displayName, routes: JSON.parse(JSON.stringify(live2d.DEFAULT_EMOTION_MAP)), _lastUpdated: Date.now() } }
  emotionRouteForm.value = JSON.parse(JSON.stringify(live2d.emotionMapRegistry[mid].routes))
}

const _emotionActive: Record<string, boolean> = {}
function previewEmotion(emotion: string) {
  logUi.debug('previewEmotion: invoked', { emotion })
  const slot = emotionRouteForm.value[emotion]
  if (!slot) { logUi.debug('previewEmotion: no route', { emotion }); return }
  const isActive = _emotionActive[emotion]

  if (slot.expression?.target) {
    logUi.debug('previewEmotion: expression', { target: slot.expression.target, isActive })
    const target = slot.expression.target
    const intensity = slot.expression.intensity ?? 1
    if (isActive) {
      expressionStore.toggle(target, 0)
    } else {
      expressionStore.toggle(target, 0, intensity)
    }
  }

  if (slot.motion?.group) {
    logUi.debug('previewEmotion: motion', { group: slot.motion.group, isActive })
    if (isActive) {
      live2d.currentMotion = { group: '', index: -1 }
    } else {
      live2d.currentMotion = { group: slot.motion.group, index: slot.motion.index ?? 0 }
    }
  }

  _emotionActive[emotion] = !isActive
}

function updateEmotionRouteForm(emotion: string, field: string, value: any) {
  const form = JSON.parse(JSON.stringify(emotionRouteForm.value))
  if (!form[emotion]) form[emotion] = { concurrent: false }
  if (field === 'motionGroup') {
    if (value) {
      const parts = String(value).split('|')
      form[emotion].motion = { group: parts[0], index: parseInt(parts[1]) || 0 }
    } else { delete form[emotion].motion }
  } else if (field === 'expressionTarget') {
    if (value) {
      const defs = live2d.globalEmotionDefaults
      form[emotion].expression = { target: value, intensity: defs?.intensity ?? 1, duration: defs?.duration ?? 3 }
    } else { delete form[emotion].expression }
  } else if (field === 'intensity') {
    if (form[emotion].expression) form[emotion].expression.intensity = value
  } else if (field === 'duration') {
    if (form[emotion].expression) form[emotion].expression.duration = value
  } else if (field === 'concurrent') {
    form[emotion].concurrent = value
  }
  emotionRouteForm.value = form
  saveEmotionRoute(emotion)
}

watch(() => mainSettings.stageModelSelected, () => { loadEmotionRoutes() }, { immediate: true })

const selectedRuntimeMotion = ref<string>('')
const runtimeMotions = ref<Array<{ name: string, displayPath: string, group: string, index: number }>>([])
const canExtractColors = computed(() => props.runtimeSnapshot.canCapturePreview)
const runtimeMotionOptions = computed(() => {
  const options = runtimeMotions.value.map(motion => ({
    label: motion.name,
    value: motion.displayPath,
    description: motion.displayPath,
  }))
  if (options.length > 0) {
    options.unshift({
      label: t('settings.live2d.animation.idle-motion.disable-motion'),
      value: '<motion disabled>',
      description: t('settings.live2d.animation.idle-motion.disable-motion-description'),
    })
  }
  return options
})
const fpsOptions = computed(() => [
  { value: 30, label: '30' },
  { value: 60, label: '60' },
  { value: 0, label: t('settings.live2d.parameters.fps.options.unlimited') },
])
const blinkModeOptions = computed(() => [
  {
    value: 'auto',
    label: t('settings.live2d.animation.auto-blink.title'),
    description: t('settings.live2d.animation.auto-blink.description'),
  },
  {
    value: 'force',
    label: t('settings.live2d.animation.force-auto-blink.title'),
    description: t('settings.live2d.animation.force-auto-blink.description'),
  },
])
const live2dBlinkMode = computed<'auto' | 'force'>({
  get() {
    return live2dForceAutoBlinkEnabled.value ? 'force' : 'auto'
  },
  set(mode) {
    live2dAutoBlinkEnabled.value = true
    live2dForceAutoBlinkEnabled.value = mode === 'force'
  },
})

watch(() => live2d.availableMotions, (motions) => {
  runtimeMotions.value = motions.map(m => ({
    name: m.fileName.split('/').pop() || m.fileName,
    displayPath: m.fileName,
    group: m.motionName,
    index: m.motionIndex,
  }))

  console.info('Available motions:', runtimeMotions.value)
}, { immediate: true })

const llmModeOptions = computed(() => [
  { value: 'none', label: t('settings.live2d.expressions.expose-to-llm-options.none') },
  { value: 'all', label: t('settings.live2d.expressions.expose-to-llm-options.all') },
  { value: 'custom', label: t('settings.live2d.expressions.expose-to-llm-options.custom') },
])

// Get available runtime motions from the model
onMounted(() => {
  // Restore selected motion
  const savedPath = localStorage.getItem('selected-runtime-motion')
  if (savedPath) {
    selectedRuntimeMotion.value = savedPath
  }
})

// Function to reset all parameters to default values
function resetToDefaultParameters() {
  modelParameters.value = { ...defaultModelParameters }
}

const clearingCache = ref(false)

async function clearModelCache() {
  clearingCache.value = true
  try {
    await OPFSCache.clearAll()
  }
  finally {
    clearingCache.value = false
  }
}

function handleMotionSelect(selectedMotionPath: string | number | undefined) {
  if (typeof selectedMotionPath !== 'string') {
    return
  }

  const motion = runtimeMotions.value.find(item => item.displayPath === selectedMotionPath)
  if (!motion) {
    live2dIdleAnimationEnabled.value = false
    return
  }

  localStorage.setItem('selected-runtime-motion', motion.displayPath)
  localStorage.setItem('selected-runtime-motion-group', motion.group)
  localStorage.setItem('selected-runtime-motion-index', motion.index.toString())

  // Enable idle animation
  live2dIdleAnimationEnabled.value = true

  // Set the current motion to the selected runtime motion
  currentMotion.value = { group: motion.group, index: motion.index }

  console.info('Selected runtime motion:', motion.name)
  console.info('Full path:', motion.displayPath)
  console.info('Group:', motion.group, 'Index:', motion.index)
}

// async function patchMotionMap(source: File, motionMap: Record<string, string>): Promise<File> {
//   if (!Object.keys(motionMap).length)
//     return source

//   const jsZip = new JSZip()
//   const zip = await jsZip.loadAsync(source)
//   const fileName = Object.keys(zip.files).find(key => key.endsWith('model3.json'))
//   if (!fileName) {
//     throw new Error('model3.json not found')
//   }

//   const model3Json = await zip.file(fileName)!.async('string')
//   const model3JsonObject = JSON.parse(model3Json)

//   const motions: Record<string, { File: string }[]> = {}
//   Object.entries(motionMap).forEach(([key, value]) => {
//     if (motions[value]) {
//       motions[value].push({ File: key })
//       return
//     }
//     motions[value] = [{ File: key }]
//   })

//   model3JsonObject.FileReferences.Motions = motions

//   zip.file(fileName, JSON.stringify(model3JsonObject, null, 2))
//   const zipBlob = await zip.generateAsync({ type: 'blob' })

//   return new File([zipBlob], source.name, {
//     type: source.type,
//     lastModified: source.lastModified,
//   })
// }

// async function saveMotionMap() {
//   const fileFromIndexedDB = await localforage.getItem<File>('live2dModel')
//   if (!fileFromIndexedDB) {
//     return
//   }

//   const patchedFile = await patchMotionMap(fileFromIndexedDB, motionMap.value)
//   modelFile.value = patchedFile
// }
</script>

<template>
  <Section
    :title="t('settings.live2d.scale-and-position.title')"
    icon="i-solar:scale-bold-duotone"
    :class="[
      'rounded-xl',
      'bg-white/80  dark:bg-black/75',
      'backdrop-blur-lg',
    ]"
    size="sm"
    :expand="true"
  >
    <FieldRange v-model="scale" as="div" :min="0.1" :max="3" :step="0.01" :label="t('settings.live2d.scale-and-position.scale')">
      <template #label>
        <div flex items-center>
          <div>{{ t('settings.live2d.scale-and-position.scale') }}</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => scale = 1">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="position.x" as="div" :min="-3000" :max="3000" :step="1" :label="t('settings.live2d.scale-and-position.x')">
      <template #label>
        <div flex items-center>
          <div>{{ t('settings.live2d.scale-and-position.x') }}</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => position.x = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="position.y" as="div" :min="-3000" :max="3000" :step="1" :label="t('settings.live2d.scale-and-position.y')">
      <template #label>
        <div flex items-center>
          <div>{{ t('settings.live2d.scale-and-position.y') }}</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => position.y = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
  </Section>
  <Section
    v-if="allowExtractColors"
    :title="t('settings.live2d.theme-color-from-model.title')"
    icon="i-solar:magic-stick-3-bold-duotone"
    inner-class="text-sm"
    :class="[
      'rounded-xl',
      'bg-white/80  dark:bg-black/75',
      'backdrop-blur-lg',
    ]"
    size="sm"
    :expand="false"
  >
    <p text="neutral-500 dark:neutral-400">
      {{ t('settings.live2d.theme-color-from-model.description') }}
    </p>
    <ColorPalette class="mb-4 mt-2" :colors="palette.map(hex => ({ hex, name: hex }))" mx-auto />
    <Button variant="secondary" :disabled="!canExtractColors" @click="$emit('extractColorsFromModel')">
      {{ t('settings.live2d.theme-color-from-model.button-extract.title') }}
    </Button>
  </Section>
  <!-- <Section
    v-if="modelFile"
    :title="t('settings.live2d.edit-motion-map.title')"
    icon="i-solar:face-scan-circle-bold-duotone"
    :class="[
      'rounded-xl',
      'bg-white/80  dark:bg-black/75',
      'backdrop-blur-lg',
    ]"
    size="sm"
    :expand="false"
  >
    <div v-for="motion in availableMotions" :key="motion.fileName" flex items-center justify-between text-sm>
      <span font-medium font-mono>{{ motion.fileName }}</span>

      <div flex gap-2>
        <select v-model="motionMap[motion.fileName]">
          <option v-for="emotion in Object.keys(Emotion)" :key="emotion">
            {{ emotion }}
          </option>
        </select>

        <Button
          class="form-control"
          @click="currentMotion = { group: motion.motionName, index: motion.motionIndex }"
        >
          Play
        </Button>
      </div>
    </div>
    <Button @click="saveMotionMap">
      Save and patch
    </Button>
    <a
      mt-2 block :href="exportObjectUrl"
      :download="`${modelFile?.name || 'live2d'}-motion-edited.zip`"
    >
      <Button w-full>Export</button>
    </a>
  </Section> -->
  <Section
    :title="t('settings.live2d.animation.title')"
    icon="i-solar:settings-bold-duotone"
    :class="[
      'rounded-xl',
      'bg-white/80  dark:bg-black/75',
      'backdrop-blur-lg',
    ]"
    size="sm"
    :expand="false"
  >
    <FieldCheckbox
      v-model="live2dEyeTracking"
      :label="t('settings.live2d.animation.focus.title')"
      :description="t('settings.live2d.animation.focus.description')"
      placement="right"
    />
    <div v-if="live2dEyeTracking" class="grid grid-cols-4">
      <PropertyPoint
        v-model:x="live2dModelEyeOffset.x"
        v-model:y="live2dModelEyeOffset.y"

        :x-config="{ min: -100, max: 100, step: 0.01, label: 'X', formatValue: (val: number) => val?.toFixed(2) }"
        :y-config="{ min: -100, max: 100, step: 0.01, label: 'Y', formatValue: (val: number) => val?.toFixed(2) }"
      >
        <template #label>
          <p class="text-xs text-neutral-500 dark:text-neutral-400">
            {{ t('settings.live2d.animation.focus.offset') }}
          </p>
        </template>
      </PropertyPoint>
    </div>
    <FieldCheckbox
      v-model="live2dForceIdleEyeAnimation"
      :label="t('settings.live2d.animation.force-idle-eye-animation.title')"
      :description="t('settings.live2d.animation.force-idle-eye-animation.description')"
      placement="right"
    />
    <FieldCheckbox
      v-model="live2dAutoBlinkEnabled"
      :label="t('settings.live2d.animation.blink-enable.title')"
      :description="t('settings.live2d.animation.blink-enable.description')"
      placement="right"
    />
    <label v-if="live2dAutoBlinkEnabled" class="flex flex-wrap gap-4">
      <div class="flex-1">
        <div class="flex items-center gap-1 text-sm font-medium">
          {{ t('settings.live2d.animation.blink-mode.title') }}
        </div>
        <div class="text-xs text-neutral-500 dark:text-neutral-400">
          {{ t('settings.live2d.animation.blink-mode.description') }}
        </div>
      </div>
      <SelectTab v-model="live2dBlinkMode" :options="blinkModeOptions" size="sm" :class="['shrink-0']" />
    </label>
    <FieldCombobox
      v-model="selectedRuntimeMotion"
      :label="t('settings.live2d.animation.idle-motion.title')"
      :options="runtimeMotionOptions"
      :placeholder="t('settings.live2d.animation.idle-motion.placeholder')"
      :select-class="['w-full']"
      :content-min-width="256"
      @update:model-value="handleMotionSelect"
    >
      <template #empty>
        {{ t('settings.live2d.animation.idle-motion.no-motion') }}
      </template>
    </FieldCombobox>
  </Section>
  <Section
    :title="t('settings.live2d.parameters.title')"
    icon="i-solar:settings-bold-duotone"
    :class="[
      'rounded-xl',
      'bg-white/80  dark:bg-black/75',
      'backdrop-blur-lg',
    ]"
    size="sm"
    :expand="false"
  >
    <FieldRange
      v-model="live2dRenderScale"
      as="div"
      :min="0.5"
      :max="2"
      :step="0.25"
      :label="t('settings.live2d.parameters.render-scale.title')"
    />

    <label class="flex flex-wrap gap-4">
      <div class="flex-1">
        <div class="flex items-center gap-1 text-sm font-medium">
          <slot name="label">
            {{ t('settings.live2d.parameters.fps.title') }}
          </slot>
        </div>
        <div class="text-xs text-neutral-500 dark:text-neutral-400">
          <slot name="description">
            {{ t('settings.live2d.parameters.fps.description') }}
          </slot>
        </div>
      </div>
      <SelectTab v-model="live2dMaxFps" :options="fpsOptions" size="sm" :class="['shrink-0']" />
    </label>

    <div mt-4 flex items-center justify-between>
      <span text-sm>{{ t('settings.live2d.parameters.shadow') }}</span>
      <Checkbox v-model="live2dShadowEnabled" />
    </div>

    <Button
      variant="secondary"
      class="mt-4 w-full"
      @click="resetToDefaultParameters"
    >
      {{ t('settings.live2d.parameters.reset-parameters') }}
    </Button>

    <Button
      variant="secondary"
      class="mt-2 w-full"
      :disabled="clearingCache"
      :loading="clearingCache"
      @click="clearModelCache"
    >
      {{ t('settings.live2d.clear-model-cache') }}
    </Button>

    <!-- Head Rotation -->
    <div mb-2 mt-4 text-xs text-neutral-500 font-semibold dark:text-neutral-400>
      Head Rotation
    </div>
    <FieldRange v-model="modelParameters.angleX" as="div" :min="-30" :max="30" :step="0.1" label="Angle X">
      <template #label>
        <div flex items-center>
          <div>Angle X</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.angleX = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.angleY" as="div" :min="-30" :max="30" :step="0.1" label="Angle Y">
      <template #label>
        <div flex items-center>
          <div>Angle Y</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.angleY = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.angleZ" as="div" :min="-30" :max="30" :step="0.1" label="Angle Z">
      <template #label>
        <div flex items-center>
          <div>Angle Z</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.angleZ = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>

    <!-- Eyes -->
    <div mb-2 mt-4 text-xs text-neutral-500 font-semibold dark:text-neutral-400>
      Eyes
    </div>
    <FieldRange v-model="modelParameters.leftEyeOpen" as="div" :min="0" :max="1" :step="0.01" label="Left Eye Open/Close">
      <template #label>
        <div flex items-center>
          <div>Left Eye Open/Close</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.leftEyeOpen = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.rightEyeOpen" as="div" :min="0" :max="1" :step="0.01" label="Right Eye Open/Close">
      <template #label>
        <div flex items-center>
          <div>Right Eye Open/Close</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.rightEyeOpen = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.leftEyeSmile" as="div" :min="0" :max="1" :step="0.01" label="Left Eye Smiling">
      <template #label>
        <div flex items-center>
          <div>Left Eye Smiling</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.leftEyeSmile = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.rightEyeSmile" as="div" :min="0" :max="1" :step="0.01" label="Right Eye Smiling">
      <template #label>
        <div flex items-center>
          <div>Right Eye Smiling</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.rightEyeSmile = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>

    <!-- Eyebrows -->
    <div mb-2 mt-4 text-xs text-neutral-500 font-semibold dark:text-neutral-400>
      Eyebrows
    </div>
    <FieldRange v-model="modelParameters.leftEyebrowLR" as="div" :min="-1" :max="1" :step="0.01" label="Left eyebrow Left/Right">
      <template #label>
        <div flex items-center>
          <div>Left eyebrow Left/Right</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.leftEyebrowLR = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.rightEyebrowLR" as="div" :min="-1" :max="1" :step="0.01" label="Right eyebrow Left/Right">
      <template #label>
        <div flex items-center>
          <div>Right eyebrow Left/Right</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.rightEyebrowLR = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.leftEyebrowY" as="div" :min="-1" :max="1" :step="0.01" label="Left Eyebrow Y (Up/Down)">
      <template #label>
        <div flex items-center>
          <div>Left Eyebrow Y</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.leftEyebrowY = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.rightEyebrowY" as="div" :min="-1" :max="1" :step="0.01" label="Right Eyebrow Y (Up/Down)">
      <template #label>
        <div flex items-center>
          <div>Right Eyebrow Y</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.rightEyebrowY = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.leftEyebrowAngle" as="div" :min="-1" :max="1" :step="0.01" label="Left Eyebrow Angle">
      <template #label>
        <div flex items-center>
          <div>Left Eyebrow Angle</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.leftEyebrowAngle = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.rightEyebrowAngle" as="div" :min="-1" :max="1" :step="0.01" label="Right Eyebrow Angle">
      <template #label>
        <div flex items-center>
          <div>Right Eyebrow Angle</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.rightEyebrowAngle = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.leftEyebrowForm" as="div" :min="-1" :max="1" :step="0.01" label="Left Eyebrow Form (Deformation)">
      <template #label>
        <div flex items-center>
          <div>Left Eyebrow Form</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.leftEyebrowForm = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.rightEyebrowForm" as="div" :min="-1" :max="1" :step="0.01" label="Right Eyebrow Form (Deformation)">
      <template #label>
        <div flex items-center>
          <div>Right Eyebrow Form</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.rightEyebrowForm = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>

    <!-- Mouth -->
    <div mb-2 mt-4 text-xs text-neutral-500 font-semibold dark:text-neutral-400>
      Mouth
    </div>
    <FieldRange v-model="modelParameters.mouthOpen" as="div" :min="0" :max="1" :step="0.01" label="Mouth Open/Close">
      <template #label>
        <div flex items-center>
          <div>Mouth Open/Close</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.mouthOpen = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.mouthForm" as="div" :min="-1" :max="1" :step="0.01" label="Mouth Form (Deformation)">
      <template #label>
        <div flex items-center>
          <div>Mouth Form</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.mouthForm = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>

    <!-- Face -->
    <div mb-2 mt-4 text-xs text-neutral-500 font-semibold dark:text-neutral-400>
      Face
    </div>
    <FieldRange v-model="modelParameters.cheek" as="div" :min="0" :max="1" :step="0.01" label="Cheek">
      <template #label>
        <div flex items-center>
          <div>Cheek</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.cheek = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>

    <!-- Body -->
    <div mb-2 mt-4 text-xs text-neutral-500 font-semibold dark:text-neutral-400>
      Body
    </div>
    <FieldRange v-model="modelParameters.bodyAngleX" as="div" :min="-10" :max="10" :step="0.1" label="Body rotation X">
      <template #label>
        <div flex items-center>
          <div>Body rotation X</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.bodyAngleX = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.bodyAngleY" as="div" :min="-10" :max="10" :step="0.1" label="Body rotation Y">
      <template #label>
        <div flex items-center>
          <div>Body rotation Y</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.bodyAngleY = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.bodyAngleZ" as="div" :min="-10" :max="10" :step="0.1" label="Body rotation Z">
      <template #label>
        <div flex items-center>
          <div>Body rotation Z</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.bodyAngleZ = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
    <FieldRange v-model="modelParameters.breath" as="div" :min="0" :max="1" :step="0.01" label="Breath">
      <template #label>
        <div flex items-center>
          <div>Breath</div>
          <button px-2 text-xs outline-none title="Reset value to default" @click="() => modelParameters.breath = 0">
            <div i-solar:forward-linear transform-scale-x--100 text="neutral-500 dark:neutral-400" />
          </button>
        </div>
      </template>
    </FieldRange>
  </Section>
  <Section
    :title="t('settings.live2d.expressions.title')"
    icon="i-solar:face-scan-circle-bold-duotone"
    :class="[
      'rounded-xl',
      'bg-white/80  dark:bg-black/75',
      'backdrop-blur-lg',
    ]"
    size="sm"
    :expand="false"
  >
    <div flex items-center justify-between>
      <span text-sm text-neutral-600 dark:text-neutral-400>{{ t('settings.live2d.expressions.override-toggle') }}</span>
      <Checkbox v-model="live2dExpressionEnabled" />
    </div>
    <div v-if="!live2dExpressionEnabled" py-2 text-xs text-neutral-500 dark:text-neutral-400>
      {{ t('settings.live2d.expressions.sdk-preset-preserved-notice') }}
    </div>
    <template v-else-if="expressionGroups.size === 0">
      <div py-2 text-sm text-neutral-500 dark:text-neutral-400>
        {{ t('settings.live2d.expressions.no-expression') }}
      </div>
    </template>
    <template v-else>
      <!-- Expression preview toggles -->
      <div flex flex-col gap-2>
        <div
          v-for="[groupName] in expressionGroups"
          :key="groupName"
          flex items-center justify-between
        >
          <span text-sm text-neutral-700 dark:text-neutral-300>{{ groupName }}</span>
          <Checkbox
            :model-value="_activeGroup === groupName"
            @update:model-value="_toggleExprGroup(groupName)"
          />
        </div>
      </div>

      <div mt-4 flex flex-wrap items-center gap-3>
        <span whitespace-nowrap text-sm text-neutral-600 dark:text-neutral-400>{{ t('settings.live2d.expressions.expose-to-llm-toggle') }}</span>
        <SelectTab
          :model-value="expressionStore.llmMode"
          :options="llmModeOptions"
          size="sm"
          @update:model-value="(v: string) => expressionStore.setLlmMode(v as 'all' | 'none' | 'custom')"
        />
      </div>
      <span v-if="expressionStore.llmMode !== 'none'" text-xs text-neutral-500 dark:text-neutral-400>
        {{ t('settings.live2d.expressions.llm-integration-wip') }}
      </span>

      <!-- Custom per-expression LLM toggles (only when mode = 'custom') -->
      <div v-if="expressionStore.llmMode === 'custom'" mt-2 flex flex-col gap-2 border-l-2 border-neutral-200 pl-3 dark:border-neutral-700>
        <div
          v-for="[groupName] in expressionGroups"
          :key="`llm-${groupName}`"
          flex items-center justify-between
        >
          <span text-xs text-neutral-600 dark:text-neutral-400>{{ groupName }}</span>
          <Checkbox
            :model-value="expressionStore.llmExposed.get(groupName) ?? false"
            @update:model-value="(v: boolean) => expressionStore.setLlmExposed(groupName, v)"
          />
        </div>
      </div>

      <!-- Action buttons -->
      <div mt-4 flex gap-2>
        <Button variant="secondary" @click="expressionStore.saveDefaults()">
          {{ t('settings.live2d.expressions.save-default') }}
        </Button>
        <Button variant="secondary" @click="expressionStore.resetAll()">
          {{ t('settings.live2d.expressions.reset') }}
        </Button>
      </div>
    </template>
  </Section>
  <Section
    title="Emotion Mapping Registry"
    icon="i-solar:emoji-funny-square-bold-duotone"
    :class="[
      'rounded-xl',
      'bg-white/80  dark:bg-black/75',
      'backdrop-blur-lg',
    ]"
    size="sm"
    :expand="true"
  >
    <div class="flex flex-col gap-2 mb-4">
      <span class="text-xs font-semibold text-neutral-500">Global Defaults</span>
      <div class="flex items-center gap-4">
        <FieldRange
          :model-value="live2d.globalEmotionDefaults?.intensity ?? 1"
          @update:model-value="(v: number) => { const gd = live2d.globalEmotionDefaults; if (gd) gd.intensity = v }"
          :min="0" :max="2" :step="0.1"
          label="Default Intensity"
        />
        <FieldCombobox
          :model-value="String(live2d.globalEmotionDefaults?.duration ?? 3)"
          @update:model-value="(v) => { const gd = live2d.globalEmotionDefaults; if (gd && v !== undefined) gd.duration = Number(v) }"
          :options="durationOptions"
          label="Default Duration"
          select-class="w-16"
          :content-min-width="120"
        />
      </div>
    </div>
    <Button variant="ghost" size="sm" class="mb-2 text-xs" @click="manageRegistries">
      Manage Registries
    </Button>
    <button
      class="mb-2 rounded-lg backdrop-blur-md bg-neutral-100/55 hover:bg-neutral-400/20 active:bg-neutral-400/30 dark:bg-neutral-700/60 dark:hover:bg-neutral-700/80 dark:active:bg-neutral-700/60 focus:ring-none border-2 border-solid border-neutral-300/30 dark:border-neutral-700/30 text-neutral-950 dark:text-neutral-100 focus:ring-2 font-medium outline-none transition-all duration-200 ease-in-out px-4 py-2 text-sm"
      @click="addKeywordRoute"
    >
      + Add Keyword
    </button>
    <Button variant="secondary" class="mb-3" @click="resetEmotionRoutes">
      Reset to Defaults
    </Button>
    <div
      v-for="emotion in Object.keys(emotionRouteForm).sort()"
      :key="emotion"
      class="flex items-center gap-2 py-1 border-b border-neutral-100 dark:border-neutral-800 last:border-0 flex-wrap"
    >
      <span class="text-xs font-medium w-16 shrink-0 text-neutral-600 capitalize">{{ emotion }}</span>
      <FieldCombobox
        :model-value="(emotionRouteForm[emotion]?.motion ? emotionRouteForm[emotion].motion!.group + '|' + (emotionRouteForm[emotion].motion!.index || 0) : undefined)"
        @update:model-value="(v: any) => updateEmotionRouteForm(emotion, 'motionGroup', v)"
        :options="motionSelectOptions as any"
        label=""
        placeholder="Motion"
        select-class="w-20"
        :content-min-width="160"
      />
      <FieldCombobox
        :model-value="emotionRouteForm[emotion]?.expression?.target ?? undefined"
        @update:model-value="(v: any) => updateEmotionRouteForm(emotion, 'expressionTarget', v)"
        :options="expressionSelectOptions as any"
        label=""
        placeholder="Expr"
        select-class="w-20"
        :content-min-width="160"
      />
      <FieldRange
        :model-value="emotionRouteForm[emotion]?.expression?.intensity ?? 1"
        @update:model-value="(v: number) => updateEmotionRouteForm(emotion, 'intensity', v)"
        :min="0" :max="2" :step="0.1"
        label=""
      />
      <FieldCombobox
        :model-value="String(emotionRouteForm[emotion]?.expression?.duration ?? 3)"
        @update:model-value="(v) => updateEmotionRouteForm(emotion, 'duration', v)"
        :options="durationOptions"
        label=""
        placeholder="Dur"
        select-class="w-16"
        :content-min-width="100"
      />
      <Checkbox
        :model-value="emotionRouteForm[emotion]?.concurrent || false"
        @update:model-value="(v: boolean) => updateEmotionRouteForm(emotion, 'concurrent', v)"
        title="C"
      />
      <Button size="sm" @click="previewEmotion(emotion)">
        Test
      </Button>
      <Button size="sm" variant="ghost" @click="() => { if (_confirmDelete(emotion)) { const md = mainSettings.stageModelSelected; if (md) { live2d.deleteKeywordRoute(md, emotion); delete emotionRouteForm[emotion]; emotionRouteForm = { ...emotionRouteForm } } } }">
        ×
      </Button>
    </div>
    <Button variant="ghost" size="sm" class="mt-2" @click="() => {
      const gd = live2d.globalEmotionDefaults || { intensity: 1, duration: 3 }
      const form = JSON.parse(JSON.stringify(emotionRouteForm))
      for (const e in form) {
        if (!Object.prototype.hasOwnProperty.call(form, e)) continue
        if (form[e].expression) {
          form[e].expression.intensity = gd.intensity
          form[e].expression.duration = gd.duration
        }
      }
      emotionRouteForm = form
      const mid = mainSettings.stageModelSelected
      if (mid) {
        const reg = JSON.parse(JSON.stringify(live2d.emotionMapRegistry))
        const dn = mainSettings.stageModelSelectedDisplayModel?.name || mid
        if (!reg[mid]) reg[mid] = { name: dn, routes: {}, _lastUpdated: 0 }
        for (const e in form) {
          if (Object.prototype.hasOwnProperty.call(form, e))
            reg[mid].routes[e] = JSON.parse(JSON.stringify(form[e]))
        }
        reg[mid]._lastUpdated = Date.now()
        live2d.emotionMapRegistry = reg
      }
    }">
      Apply Global Defaults to All
    </Button>
  </Section>
</template>
