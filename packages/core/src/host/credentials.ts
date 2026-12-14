import type { Context } from '@deepseek-ai/cordis'
import type { Agent } from '@deepseek-ai/dsh-agent'
import { credentialRef } from '@deepseek-ai/dsh-credentials'
import type { AccountRequestCredential } from '@deepseek-ai/dsh-deepseek-account'
import type { DeepSeekAuthCandidate, DeepSeekAuthorization } from '@deepseek-ai/dsh-deepseek-auth'
import { launchEnvironmentOf } from '@deepseek-ai/dsh-launch-environment'
import { ACCOUNT_PROVIDER, requestModel, type SessionModel } from './model.ts'

/** Credentials is authoritative; absence does not fall back to process.env. */
export async function resolveApiKey(ctx: Context, ref: string): Promise<string | undefined> {
  const credentials = ctx.get('credentials')
  if (credentials === undefined) return undefined
  const found = await credentials.resolve(credentialRef(ref))
  return found === undefined ? undefined : found.value
}

/** Route authentication retains DSH's launch-plane fallback only when Credentials is absent. */
export async function routeApiKey(ctx: Context, ref: string): Promise<string | undefined> {
  if (ctx.get('credentials') !== undefined) return resolveApiKey(ctx, ref)
  const ambient = launchEnvironmentOf(ctx).get(credentialRef(ref))
  return ambient !== undefined && ambient.value.length > 0 ? ambient.value : undefined
}

/** Readiness follows the same source boundary as routeApiKey, without resolving secrets. */
export async function routeKeyConfigured(ctx: Context, ref: string, source: 'credentials' | 'route'): Promise<boolean> {
  const credentials = ctx.get('credentials')
  if (credentials !== undefined) return (await credentials.describe(credentialRef(ref))).configured
  if (source === 'credentials') return false
  const ambient = launchEnvironmentOf(ctx).get(credentialRef(ref))
  return ambient !== undefined && ambient.value.length > 0
}

/** Native providers use the same credential source as DSH model routes. */
export function nativeAuth(ctx: Context, ref: string, secrets = new Set<string>()) {
  const apiKeyEnv = credentialRef(ref)
  let resolverFailed = false
  const tracked = async <T>(resolve: () => Promise<T>): Promise<T> => {
    try {
      return await resolve()
    } catch {
      resolverFailed = true
      // A resolver can fail before returning any secret, so its text cannot be safely retained.
      throw new Error('Native credential resolution failed')
    }
  }
  const trackCredentialHeaders = (credential: AccountRequestCredential): void => {
    for (const value of Object.values(credential.credentialHeaders ?? credential.headers)) {
      secrets.add(value)
    }
  }
  const resolveAccount = (endpoint: string): Promise<AccountRequestCredential | undefined> => {
    const resolve = accountCredentialFor(ctx, ctx.get('agents')?.currentInitiator())
    return resolve === undefined ? Promise.resolve(undefined) : resolve(endpoint)
  }
  return {
    apiKeyEnv,
    secrets,
    resolverFailed: () => resolverFailed,
    webCandidates(endpoint: string, apiKeyHeader: 'authorization' | 'x-api-key' = 'authorization'): readonly DeepSeekAuthCandidate[] {
      return [
        {
          kind: 'account',
          endpoint,
          configured: () => tracked(async () => (await resolveAccount(endpoint)) !== undefined),
          resolve: () => tracked(async (): Promise<DeepSeekAuthorization | undefined> => {
            const credential = await resolveAccount(endpoint)
            if (credential === undefined) return undefined
            trackCredentialHeaders(credential)
            return {
              kind: 'account',
              endpoint,
              headers: credential.headers,
              credentialHeaders: credential.credentialHeaders,
              revoked: credential.revoked,
              reject: async () => {
                try { await credential.reject() }
                catch { /* Storage failure must not replace the request failure. */ }
              },
            }
          }),
        },
        {
          kind: 'api-key',
          endpoint,
          reference: apiKeyEnv,
          configured: () => tracked(() => routeKeyConfigured(ctx, ref, 'route')),
          resolve: () => tracked(async (): Promise<DeepSeekAuthorization | undefined> => {
            const key = await routeApiKey(ctx, ref)
            if (key === undefined) return undefined
            secrets.add(key)
            return {
              kind: 'api-key',
              endpoint,
              reference: apiKeyEnv,
              headers: apiKeyHeader === 'x-api-key' ? { 'x-api-key': key } : { authorization: `Bearer ${key}` },
            }
          }),
        },
      ]
    },
    authorizeMessages: async (endpoint: string): Promise<Pick<DeepSeekAuthorization, 'kind' | 'headers' | 'revoked' | 'reject'> | undefined> => {
      const credential = await tracked(() => resolveAccount(endpoint))
      if (credential !== undefined) {
        trackCredentialHeaders(credential)
        return {
          kind: 'account',
          headers: credential.headers,
          revoked: credential.revoked,
          reject: async () => {
            try { await credential.reject() }
            catch { /* Storage failure must not replace the request failure. */ }
          },
        }
      }
      const key = await tracked(() => routeApiKey(ctx, ref))
      if (key === undefined) return undefined
      secrets.add(key)
      return {
        kind: 'api-key',
        headers: { 'x-api-key': key, authorization: `Bearer ${key}` },
      }
    },
  }
}

/** Account readiness uses the next selected model, while request authentication uses its frozen route. */
export async function credentialReadiness(ctx: Context, model: SessionModel | undefined, options: { readonly endpoint?: string | undefined; readonly credentialRef: string }): Promise<{
  readonly access: 'account' | 'api-key'
  readonly status: 'ready' | 'needs-credential'
}> {
  const account = options.endpoint !== undefined && model?.provider === ACCOUNT_PROVIDER ? ctx.get('deepseekAccount') : undefined
  if (account !== undefined && await account.resolveRequestCredential(options.endpoint!) !== undefined) return { access: 'account', status: 'ready' }
  const credentials = ctx.get('credentials')
  const credential = credentials === undefined ? undefined : await credentials.describe(credentialRef(options.credentialRef))
  return { access: 'api-key', status: credential?.configured === true ? 'ready' : 'needs-credential' }
}

/** Account credentials are available only on a resolved deepseek-account request route. */
export function accountCredentialFor(ctx: Context, agent: Agent | undefined): ((endpoint: string) => Promise<AccountRequestCredential | undefined>) | undefined {
  if (agent === undefined || requestModel(agent)?.provider !== ACCOUNT_PROVIDER) return undefined
  const account = ctx.get('deepseekAccount')
  return account === undefined ? undefined : endpoint => account.resolveRequestCredential(endpoint)
}
