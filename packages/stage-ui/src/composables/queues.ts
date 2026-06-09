import type { UseQueueReturn } from '@proj-airi/stream-kit'

import type { EmotionPayload } from '../constants/emotions'

import { sleep } from '@moeru/std'
import { createQueue } from '@proj-airi/stream-kit'

export function useEmotionsMessageQueue(emotionsQueue: UseQueueReturn<EmotionPayload>) {
  const normalizeEmotionName = (value: string): string | null => {
    const normalized = value.trim().toLowerCase()
    if (normalized.length > 0)
      return normalized
    return null
  }

  const normalizeIntensity = (value: unknown): number => {
    if (typeof value !== 'number' || Number.isNaN(value))
      return 1
    return Math.min(1, Math.max(0, value))
  }

  function parseActEmotion(content: string) {
    if (!content || typeof content !== 'string')
      return { ok: false, emotion: null as EmotionPayload | null }

    // JSON format: <|ACT:{"emotion":"happy"}|>
    const jsonMatch = /<\|ACT\s*(?::\s*)?(\{[\s\S]*\})\|>/i.exec(content)
    if (jsonMatch) {
      const payloadText = jsonMatch[1]
      try {
        const parsed = JSON.parse(payloadText) as Record<string, unknown>
        // Try "emotion" key first (legacy), then first string-valued key
        const emotion = parsed?.emotion
        if (typeof emotion === 'string') {
          const normalized = normalizeEmotionName(emotion)
          if (normalized)
            return { ok: true, emotion: { name: normalized, intensity: 1 } }
        } else if (emotion && typeof emotion === 'object' && !Array.isArray(emotion)) {
          if ('name' in emotion && typeof (emotion as { name?: unknown }).name === 'string') {
            const normalized = normalizeEmotionName((emotion as { name: string }).name)
            if (normalized) {
              const intensity = normalizeIntensity((emotion as { intensity?: unknown }).intensity)
              return { ok: true, emotion: { name: normalized, intensity } }
            }
          }
        } else if (parsed && typeof parsed === 'object') {
          // General: first string-valued key
          for (const k in parsed) {
            if (Object.prototype.hasOwnProperty.call(parsed, k) && typeof parsed[k] === 'string') {
              const normalized = normalizeEmotionName(parsed[k] as string)
              if (normalized)
                return { ok: true, emotion: { name: normalized, intensity: 1 } }
            }
          }
          // General: first truthy non-emotion key (boolean shortcut: {"qqy":true})
          for (const k2 in parsed) {
            if (Object.prototype.hasOwnProperty.call(parsed, k2) && parsed[k2] && k2 !== 'emotion') {
              const normalized = normalizeEmotionName(k2)
              if (normalized)
                return { ok: true, emotion: { name: normalized, intensity: 1 } }
            }
          }
        }
      } catch (e) {
        console.warn(`[parseActEmotion] JSON parse failed: ${payloadText}`, e)
      }
    }

    // Bare keyword format: <|ACT:qqy|>
    const bareMatch = /<\|ACT\s*:\s*([^\s|{}]+)\s*\|>/i.exec(content)
    if (bareMatch) {
      const normalized = normalizeEmotionName(bareMatch[1])
      if (normalized)
        return { ok: true, emotion: { name: normalized, intensity: 1 } }
    }

    // Legacy format: <|ACT:"emotion":"happy"|>
    const legacyMatch = /<\|ACT\s*(?::\s*)?\"emotion\"\s*:\s*\"([^\"]+)\"[^|]*\|>/i.exec(content)
    if (legacyMatch) {
      const normalized = normalizeEmotionName(legacyMatch[1])
      if (normalized)
        return { ok: true, emotion: { name: normalized, intensity: 1 } }
    }

    return { ok: false, emotion: null as EmotionPayload | null }
  }

  return createQueue<string>({
    handlers: [
      async (ctx) => {
        // NOTICE: EMR debug probe — maps compiled composables-Sq_jp5XP.js line 349.
        // Remove after prod verification per three-env logging policy.
        console.log('[emo-dbg] queue ctx.data:', JSON.stringify(ctx.data))
        const actParsed = parseActEmotion(ctx.data)
        // NOTICE: EMR debug probe — maps compiled composables-Sq_jp5XP.js line 351.
        // Remove after prod verification per three-env logging policy.
        console.log('[emo-dbg] parseAct ok:', JSON.stringify(actParsed.emotion))
        if (actParsed.ok && actParsed.emotion) {
          ctx.emit('emotion', actParsed.emotion)
          emotionsQueue.enqueue(actParsed.emotion)
        }
      },
    ],
  })
}

export function useDelayMessageQueue() {
  function splitDelays(content: string) {
    if (!(/<\|DELAY:\d+\|>/i.test(content))) {
      return {
        ok: false,
        delay: 0,
      }
    }

    const delayExecArray = /<\|DELAY:(\d+)\|>/i.exec(content)

    const delay = delayExecArray?.[1]
    if (!delay) {
      return {
        ok: false,
        delay: 0,
      }
    }

    const delaySeconds = Number.parseFloat(delay)

    if (delaySeconds <= 0 || Number.isNaN(delaySeconds)) {
      return {
        ok: true,
        delay: 0,
      }
    }

    return {
      ok: true,
      delay: delaySeconds,
    }
  }

  return createQueue<string>({
    handlers: [
      async (ctx) => {
        const { ok, delay } = splitDelays(ctx.data)
        if (ok) {
          ctx.emit('delay', delay)
          await sleep(delay * 1000)
        }
      },
    ],
  })
}
