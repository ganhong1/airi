/** Version of the action map schema. */
export const BILIBILI_ACTION_MAP_VERSION = 1

export type MatchOperator = 'eq' | 'neq' | 'gte' | 'lte' | 'gt' | 'lt' | 'contains'

export interface ActionRuleCondition {
  field: string
  op: MatchOperator
  value: string | number
}

export interface BilibiliActionRule {
  type: string
  condition: ActionRuleCondition | null
  action: string
}

// ── default rules ────────────────────────────────────────────────────────

export const DEFAULT_BILIBILI_ACTION_RULES: BilibiliActionRule[] = [
  {
    type: 'super_chat',
    condition: null,
    action: '你必须朗读这条SC的内容并感谢用户',
  },
  {
    type: 'super_chat_delete',
    condition: null,
    action: '一条SC已被删除，你不需要回应',
  },
  {
    type: 'guard_buy',
    condition: null,
    action: '你必须热烈欢迎这位新舰长，称呼用户名字并表达感谢',
  },
  {
    type: 'entry_effect',
    condition: null,
    action: '你必须欢迎这位{{data.privilege_type}}进入直播间',
  },
  {
    type: 'gift',
    condition: { field: 'data.total_coin', op: 'gte', value: 10000 },
    action: '你必须感谢这份礼物，提及礼物名称和数量，语气热情',
  },
  {
    type: 'gift',
    condition: { field: 'data.total_coin', op: 'lt', value: 10000 },
    action: '收到一份小礼物，你必须简短致谢',
  },
  {
    type: 'danmaku',
    condition: null,
    action: '收到一条弹幕，你可以选择性回复',
  },
  {
    type: 'interact',
    condition: null,
    action: '有用户进入直播间，不需要特别回应',
  },
  {
    type: 'bridge_health_failure',
    condition: null,
    action: '来个人告诉绀鸿说我的b站弹幕检测功能出问题了',
  },
]

// ── matching ─────────────────────────────────────────────────────────────

/**
 * Resolves a dot-separated field path from a nested object.
 *
 * Before:
 * - "data.total_coin", { data: { total_coin: 10000 } }
 *
 * After:
 * - 10000
 */
function resolveField(obj: Record<string, unknown>, path: string): unknown {
  const parts = path.split('.')
  let current: unknown = obj
  for (const part of parts) {
    if (current == null || typeof current !== 'object')
      return undefined
    current = (current as Record<string, unknown>)[part]
  }
  return current
}

/**
 * Evaluates a single condition against an event object.
 */
function testCondition(event: Record<string, unknown>, condition: ActionRuleCondition): boolean {
  const fieldValue = resolveField(event, condition.field)
  if (fieldValue === undefined)
    return false

  switch (condition.op) {
    case 'eq':
      return fieldValue === condition.value
    case 'neq':
      return fieldValue !== condition.value
    case 'gte':
      return Number(fieldValue) >= Number(condition.value)
    case 'lte':
      return Number(fieldValue) <= Number(condition.value)
    case 'gt':
      return Number(fieldValue) > Number(condition.value)
    case 'lt':
      return Number(fieldValue) < Number(condition.value)
    case 'contains':
      return String(fieldValue).includes(String(condition.value))
    default:
      return false
  }
}

/**
 * Finds the first matching action rule for an event.
 *
 * Rules are checked in order. The first rule with a matching `type` and
 * satisfied `condition` (or null condition) wins.
 *
 * Returns undefined if no rule matches.
 */
export function matchActionRule(
  etype: string,
  data: Record<string, unknown>,
  rules: BilibiliActionRule[],
): BilibiliActionRule | undefined {
  const event: Record<string, unknown> = { type: etype, data }
  for (const rule of rules) {
    if (rule.type !== etype)
      continue
    if (rule.condition === null)
      return rule
    if (testCondition(event, rule.condition))
      return rule
  }
  return undefined
}

// ── template rendering ───────────────────────────────────────────────────

/**
 * Renders `{{field.path}}` template variables in an action string.
 *
 * Before:
 * - "欢迎{{data.uname}}进入", { data: { uname: "用户A" } }
 *
 * After:
 * - "欢迎用户A进入"
 */
export function renderActionTemplate(template: string, event: Record<string, unknown>): string {
  return template.replace(/\{\{([^}]+)\}\}/g, (_match, path: string) => {
    const value = resolveField(event, path.trim())
    return value != null ? String(value) : `{{${path}}}`
  })
}
