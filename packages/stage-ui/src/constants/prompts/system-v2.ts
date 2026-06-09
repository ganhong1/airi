import type { SystemMessage } from '@xsai/shared-chat'

import { EMOTION_EmotionMotionName_value, EMOTION_VALUES } from '../emotions'

function message(prefix: string, suffix: string) {
  const emotionList = (() => {
    try {
      const raw = localStorage.getItem('settings/live2d/emotion-map-registry')
      if (raw) {
        const reg = JSON.parse(raw) as Record<string, { routes?: Record<string, unknown> }>
        const names: string[] = []
        const seen = new Set<string>()
        for (const mid in reg) {
          if (!Object.prototype.hasOwnProperty.call(reg, mid)) continue
          const routes = reg[mid]?.routes
          if (!routes) continue
          for (const k of Object.keys(routes)) {
            if (!seen.has(k)) {
              seen.add(k)
              names.push(k)
            }
          }
        }
        if (names.length > 0)
          return names.map(k => `- ${k}`).join('\n')
      }
    } catch { /* fall through to default */ }
    return EMOTION_VALUES
      .map(emotion => `- ${emotion} (Emotion for feeling ${EMOTION_EmotionMotionName_value[emotion]})`)
      .join('\n')
  })()

  return {
    role: 'system',
    content: [
      prefix,
      emotionList,
      suffix,
    ].join('\n\n'),
  } satisfies SystemMessage
}

export default message
