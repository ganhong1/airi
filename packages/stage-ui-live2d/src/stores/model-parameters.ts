import { useLocalStorageManualReset } from '@proj-airi/stage-shared/composables'
import { useBroadcastChannel } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

import { Emotion } from '../constants/emotions'
import { supportedControl, useL2dViewControl } from './view-control'

type BroadcastChannelEvents
  = | BroadcastChannelEventShouldUpdateView

interface BroadcastChannelEventShouldUpdateView {
  type: 'live2d-should-update-view'
}

export const defaultModelParameters = {
  angleX: 0,
  angleY: 0,
  angleZ: 0,
  leftEyeOpen: 1,
  rightEyeOpen: 1,
  leftEyeSmile: 0,
  rightEyeSmile: 0,
  leftEyebrowLR: 0,
  rightEyebrowLR: 0,
  leftEyebrowY: 0,
  rightEyebrowY: 0,
  leftEyebrowAngle: 0,
  rightEyebrowAngle: 0,
  leftEyebrowForm: 0,
  rightEyebrowForm: 0,
  mouthOpen: 0,
  mouthForm: 0,
  cheek: 0,
  bodyAngleX: 0,
  bodyAngleY: 0,
  bodyAngleZ: 0,
  breath: 0,
}

export const useLive2dParams = defineStore('live2d', () => {
  const { post, data } = useBroadcastChannel<BroadcastChannelEvents, BroadcastChannelEvents>({ name: 'airi-stores-stage-ui-live2d' })
  const shouldUpdateViewHooks = ref(new Set<() => void>())

  const onShouldUpdateView = (hook: () => void) => {
    shouldUpdateViewHooks.value.add(hook)
    return () => {
      shouldUpdateViewHooks.value.delete(hook)
    }
  }

  function shouldUpdateView() {
    post({ type: 'live2d-should-update-view' })
    shouldUpdateViewHooks.value.forEach(hook => hook())
  }

  watch(data, (event) => {
    if (event?.type === 'live2d-should-update-view') {
      shouldUpdateViewHooks.value.forEach(hook => hook())
    }
  })

  const currentMotion = useLocalStorageManualReset<{ group: string, index?: number }>('settings/live2d/current-motion', () => ({ group: 'Idle', index: 0 }))
  const availableMotions = useLocalStorageManualReset<{ motionName: string, motionIndex: number, fileName: string }[]>('settings/live2d/available-motions', () => [])
  const motionMap = useLocalStorageManualReset<Record<string, string>>('settings/live2d/motion-map', {})
  const { position, scale, set: setViewControl } = useL2dViewControl()

  // Live2D model parameters
  const modelParameters = useLocalStorageManualReset<Record<string, number>>('settings/live2d/parameters', defaultModelParameters)

  // ---- Emotion Mapping Registry ----------------------------------------------

  interface EmotionRoute {
    concurrent: boolean
    expression?: { target: string, intensity: number, duration: number }
    motion?: { group: string, index: number }
  }

  interface EmotionRegistryEntry {
    name: string
    routes: Record<string, EmotionRoute>
    _lastUpdated: number
  }

  type EmotionMapRegistry = Record<string, EmotionRegistryEntry>

  const DEFAULT_EMOTION_MAP: Record<string, EmotionRoute> = {}

  const emotionMapRegistry = useLocalStorageManualReset<EmotionMapRegistry>(
    'settings/live2d/emotion-map-registry',
    () => ({}),
  )
  const globalEmotionDefaults = useLocalStorageManualReset<{ intensity: number, duration: number }>(
    'settings/live2d/emotion-global-defaults',
    () => ({ intensity: 1, duration: 3 }),
  )

  let _migratedEmotionMap = false
  function _migrateOldEmotionMap() {
    if (_migratedEmotionMap) return
    _migratedEmotionMap = true
    try {
      const oldRaw = localStorage.getItem('settings/live2d/emotion-map-v2')
      if (!oldRaw) return
      const oldMap = JSON.parse(oldRaw) as Record<string, { type: string, target: string, intensity?: number, motionIndex?: number }>
      if (!oldMap || typeof oldMap !== 'object' || Object.keys(emotionMapRegistry.value).length > 0) return
      const newRoutes: Record<string, EmotionRoute> = {}
      for (const emo in oldMap) {
        if (!Object.prototype.hasOwnProperty.call(oldMap, emo)) continue
        const old = oldMap[emo]
        const slot: EmotionRoute = { concurrent: false }
        if (old.type === 'expression')
          slot.expression = { target: old.target, intensity: old.intensity ?? 1, duration: 3 }
        else
          slot.motion = { group: old.target, index: old.motionIndex ?? 0 }
        newRoutes[emo] = slot
      }
      emotionMapRegistry.value = { __migrated__: { name: 'Migrated Preset', routes: newRoutes, _lastUpdated: Date.now() } }
      localStorage.removeItem('settings/live2d/emotion-map-v2')
    } catch { /* silent */ }
  }
  setTimeout(_migrateOldEmotionMap, 0)

  const supportsNativeEmotionMotions = computed(() =>
    availableMotions.value.some(m => m.motionName in Emotion),
  )

  function deleteKeywordRoute(modelId: string, keyword: string) {
    const reg = emotionMapRegistry.value
    if (reg[modelId]?.routes) {
      delete reg[modelId].routes[keyword]
      reg[modelId]._lastUpdated = Date.now()
      emotionMapRegistry.value = JSON.parse(JSON.stringify(reg))
    }
  }

  function deleteModelRegistry(modelId: string) {
    const reg = JSON.parse(JSON.stringify(emotionMapRegistry.value)) as EmotionMapRegistry
    delete reg[modelId]
    emotionMapRegistry.value = reg
  }

  function purgeOrphanedRegistries(knownModelIds: string[]) {
    const reg = JSON.parse(JSON.stringify(emotionMapRegistry.value)) as EmotionMapRegistry
    for (const mid in reg) {
      if (Object.prototype.hasOwnProperty.call(reg, mid) && !knownModelIds.includes(mid))
        delete reg[mid]
    }
    emotionMapRegistry.value = reg
  }

  function resetState() {
    supportedControl.forEach(c => setViewControl(c))
    currentMotion.reset()
    availableMotions.reset()
    motionMap.reset()
    modelParameters.reset()
    emotionMapRegistry.reset()
    shouldUpdateView()
  }

  return {
    position,
    currentMotion,
    availableMotions,
    motionMap,
    scale,
    modelParameters,

    emotionMapRegistry,
    DEFAULT_EMOTION_MAP,
    globalEmotionDefaults,
    supportsNativeEmotionMotions,
    deleteKeywordRoute,
    deleteModelRegistry,
    purgeOrphanedRegistries,

    onShouldUpdateView,
    shouldUpdateView,
    resetState,
  }
})
export { useL2dViewControl }
