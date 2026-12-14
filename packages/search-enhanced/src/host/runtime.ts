import type { Context } from '@deepseek-ai/cordis'
import type { WebSearchRequest, WebSearchResult } from '@deepseek-ai/dsh-web'
import { accountCredentialFor, installCapability, requestModel, resolveApiKey, routeApiKey, type Capability } from 'dsh-tool-web-enhanced-core/host'
import { SEARCH } from 'dsh-tool-web-enhanced-core/shared'
import { createNativeBackend } from '../backends/native.ts'
import { fixedRoute, sessionRoute } from '../model/route.ts'
import { executeModelSearch, type ModelSearchTarget } from '../model/execute.ts'
import { contract, type SearchConnectionView } from '../contract.ts'
import { executeSearch, type SearchTarget } from '../search/execute.ts'
import type { ResolvedSettings } from '../settings/resolve.ts'
import { createSearchSeat } from '../seat.ts'
import { searchEnhanced } from '../tools/index.ts'
import { describeConnections } from './connections.ts'
import { optionsCodec, type SearchOptions } from './options.ts'
import type {} from './remote.ts'

const SEARCH_PROVIDER_METADATA = {
  title: 'Web Search Enhanced',
  description: {
    en: 'Switchable web search connections per conversation: native DeepSeek search, remote search services, or a model with server-side search. Configure in the Web Search Enhanced plugin settings.',
    zh: '按会话切换网页搜索连接：原生 DeepSeek 搜索、远程搜索服务或带服务端搜索的模型。请在「增强网页搜索」插件设置中配置。',
  },
} as const

export function searchCapability(ctx: Context, settings: () => ResolvedSettings): Capability<ResolvedSettings, SearchOptions, SearchConnectionView, SearchTarget | ModelSearchTarget, WebSearchRequest, WebSearchResult> {
  return {
    identity: SEARCH, tool: 'web_search', field: 'searchProvider',
    remoteNamespace: 'searchConnections', storageDomain: 'web_search_enhanced', contract, optionsCodec, settings,
    commandOptions: { freshness: options => options.freshness, changeFreshness: freshness => ({ freshness }) },
    describe: (current, model) => describeConnections(ctx, current, model),
    target: (connection, options, call) => {
      switch (connection.kind) {
        case 'adapter': return { kind: 'adapter', connection, freshness: options.freshness }
        case 'native': return { kind: 'native', provider: createNativeBackend(ctx, connection.native, () => ({ credentialRef: connection.credentialRef, options: connection.options })) }
        case 'model': return {
          kind: 'model', label: connection.label, options: connection.options,
          route: connection.route.kind === 'fixed'
            ? { kind: 'route', route: fixedRoute(connection.route) }
            : sessionRoute(ctx, call.agent === undefined ? undefined : requestModel(call.agent)),
        }
      }
    },
    execute: (target, request, call) => {
      const onDiagnostic = (cause: unknown) => ctx.logger.debug('%s: search failed: %s', SEARCH.rowId, cause)
      if (target.kind === 'model') return executeModelSearch(target, request, {
        onDiagnostic,
        apiKey: (ref, source) => source === 'credentials' ? resolveApiKey(ctx, ref) : routeApiKey(ctx, ref),
        accountCredential: async url => {
          const resolve = accountCredentialFor(ctx, call.agent)
          return resolve === undefined ? undefined : await resolve(url)
        },
      }, call.signal)
      return executeSearch(target, request, { onDiagnostic, credential: ref => resolveApiKey(ctx, ref) }, call.signal)
    },
    register: (scope, invoke) => { scope.web.registerSearchProvider(createSearchSeat(SEARCH.providerId, () => ({ id: SEARCH.providerId, available: () => true, search: invoke }), SEARCH_PROVIDER_METADATA)) },
    enhanced: searchEnhanced(ctx),
  }
}

export function installSearch(ctx: Context, settings: () => ResolvedSettings): void {
  installCapability(ctx, searchCapability(ctx, settings))
}
