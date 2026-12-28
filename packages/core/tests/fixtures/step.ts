/** Inspect the model-facing request through rc.1 step admission, in Native or PTC mode. */
import type { Context } from '@deepseek-ai/cordis'
import { assembleContextFor, type Agent } from '@deepseek-ai/dsh-agent'
import { ToolStep } from '@deepseek-ai/dsh-tools/pipeline'

export async function assembleStep(ctx: Context, agent: Agent) {
  const signal = new AbortController().signal
  const modelSelection = agent.model.current() ?? { provider: 'e2e', model: 'e2e' }
  return ctx.systemPrompt.assemble({
    ...assembleContextFor(agent, signal),
    modelSelection,
    toolStep: ToolStep.capture(ctx.tools, agent),
  })
}

/** Isolate one tool's return type from the PTC SDK's fenced TypeScript declarations. */
export function ptcOutputType(sdk: string, name: string): string {
  const declaration = sdk.split('```ts\n').find(block => block.startsWith('tools.' + name + ': (args: '))
  const output = declaration?.split(' => Promise<')[1]?.split('>\n```')[0]
  if (!output) throw new Error('Missing PTC output declaration for ' + name)
  return output
}
