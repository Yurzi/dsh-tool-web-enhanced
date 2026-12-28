import type { Context } from '@deepseek-ai/cordis'
import type { AgentStartOptions } from '@deepseek-ai/dsh-agent'
import { SessionLogOffset, type SessionEvent, type SessionHeaderMeta, type SessionId } from '@deepseek-ai/dsh-session'

export interface SessionAgentOptions extends AgentStartOptions {
  readonly meta?: SessionHeaderMeta
  readonly seed?: readonly SessionEvent[]
}

/** Exercise fresh starts and imported fork headers, including historical forks without a live parent. */
export async function createSessionAgent(ctx: Context, options: SessionAgentOptions & { sessionId: SessionId }) {
  const { sessionId, meta, seed, ...start } = options
  if (!meta?.isSeeded && seed === undefined) return ctx.agents.create(options)
  const history = seed ?? []
  const data = await ctx.sessionData.create(sessionId, meta, {
    seed: history,
    inheritedEventCount: SessionLogOffset(meta?.isSeeded ? history.length : 0),
  })
  return ctx.agents.createFromData(data, start)
}
