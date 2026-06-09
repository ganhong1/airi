import type { BilibiliActionRule } from '../../shared/bilibili-action-map'

import { createContext } from '@moeru/eventa/adapters/electron/renderer'
import { defineStore } from 'pinia'
import { ref } from 'vue'

import {

  matchActionRule,
  renderActionTemplate,
} from '../../shared/bilibili-action-map'
import { electronMcpNotification } from '../../shared/eventa'

// ── event formatting (mirrors Python _event_type_label / _format_event_detail) ──

const EVENT_TYPE_LABELS: Record<string, string> = {
  danmaku: '弹幕',
  gift: '礼物',
  guard_buy: '舰长',
  super_chat: 'SC',
  super_chat_delete: 'SC删除',
  entry_effect: '进场',
  interact: '互动',
  heartbeat: '心跳',
  bridge_health_failure: '心跳故障',
}

function eventTypeLabel(etype: string, priority: number): string {
  const base = EVENT_TYPE_LABELS[etype] ?? etype
  if (priority >= 30)
    return `!!! ${base}`
  if (priority >= 20)
    return `!! ${base}`
  if (priority >= 15)
    return `! ${base}`
  return base
}

function formatEventDetail(etype: string, data: Record<string, unknown>): string {
  const uname = String(data.uname ?? '')
  const msg = String(data.msg ?? data.message ?? '')

  switch (etype) {
    case 'danmaku':
      return `${uname}: ${msg}`
    case 'gift': {
      const giftName = String(data.gift_name ?? '')
      const num = Number(data.num ?? 1)
      const total = Number(data.total_coin ?? 0)
      const yuan = total / 1000
      return `${uname} 赠送 ${giftName} x${num} (¥${yuan.toFixed(1)})`
    }
    case 'guard_buy': {
      const toast = String(data.toast_msg ?? '')
      return toast || `${uname} 开通了舰长`
    }
    case 'super_chat': {
      const price = Number(data.price ?? 0)
      return `¥${price} ${uname}: ${msg}`
    }
    case 'super_chat_delete': {
      const ids = data.ids
      return `IDs: ${JSON.stringify(ids)}`
    }
    case 'entry_effect': {
      const guardLevel = Number(data.guard_level ?? 0)
      const guardNames: Record<number, string> = { 0: '普通', 1: '总督', 2: '提督', 3: '舰长' }
      const guardName = guardNames[guardLevel] ?? String(guardLevel)
      return `${uname} (${guardName}) 进入直播间`
    }
    case 'interact':
      return uname
    case 'heartbeat': {
      const pop = Number(data.popularity ?? 0)
      return `人气值: ${pop}`
    }
    case 'bridge_health_failure': {
      const reason = String(data.reason ?? 'MCP 服务器无响应')
      return reason
    }
    default:
      return ''
  }
}

// ── formatted event ──────────────────────────────────────────────────────

export interface FormattedBilibiliEvent {
  type: string
  priority: number
  timestamp: number
  label: string
  detail: string
  action: string
}

function formatBilibiliEvent(
  params: Record<string, unknown>,
  actionRules: BilibiliActionRule[],
): FormattedBilibiliEvent {
  const etype = String(params.type ?? 'unknown')
  const priority = Number(params.priority ?? 0)
  const data = (params.data as Record<string, unknown>) ?? {}
  const timestamp = Number(params.timestamp ?? Date.now() / 1000)

  const label = eventTypeLabel(etype, priority)
  const detail = formatEventDetail(etype, data)
  const rule = matchActionRule(etype, data, actionRules)
  const action = rule ? renderActionTemplate(rule.action, params) : ''

  return { type: etype, priority, timestamp, label, detail, action }
}

// ── store ────────────────────────────────────────────────────────────────

export const useMcpNotificationsStore = defineStore('mcp-notifications', () => {
  const recentEvents = ref<FormattedBilibiliEvent[]>([])
  const pendingEvent = ref<FormattedBilibiliEvent | null>(null)
  const actionRules = ref<BilibiliActionRule[]>([])
  let contextDispose: (() => void) | null = null

  function start() {
    if (contextDispose)
      return

    const { context } = createContext(window.electron.ipcRenderer)
    const unlisten = context.on(electronMcpNotification, (event) => {
      const payload = event.body
      if (!payload || (payload.method !== 'bilibili/high-priority-event' && payload.method !== 'bilibili/health-failure'))
        return

      const formatted = formatBilibiliEvent(payload.params, actionRules.value)
      recentEvents.value = [formatted, ...recentEvents.value].slice(0, 50)
      pendingEvent.value = formatted
    })

    contextDispose = () => {
      unlisten()
      contextDispose = null
    }
  }

  function stop() {
    contextDispose?.()
  }

  function consumePendingEvent(): FormattedBilibiliEvent | null {
    const event = pendingEvent.value
    pendingEvent.value = null
    return event
  }

  function loadActionRules(rules: BilibiliActionRule[]) {
    actionRules.value = rules
  }

  return {
    actionRules,
    loadActionRules,
    pendingEvent,
    recentEvents,
    consumePendingEvent,
    start,
    stop,
  }
})
