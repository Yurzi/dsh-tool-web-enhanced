# Changelog

## v0.1.7 (2026-12-29)

### Breaking

- Require DSH `>=0.4.0-rc.1 <0.5.0-0`, Cordis `~4.3.0` and Schemastery `^3.21.0`. DSH 0.3 users should keep profile 0.1.6.
- The built-in chat preset allows only `web_search` and `web_fetch`. Use standard mode for explicit provider selection by the model.

### dsh-tool-web-enhanced-profile 0.1.7

- Pin search and fetch to **0.2.7** and the UI to **0.1.7** in the packed profile. Existing provider routes and connection settings are preserved.

### dsh-tool-web-enhanced-ui 0.1.7

- Collapse the connection labels with the model selector on narrow screens and retain the status marks on the globe.

### dsh-web-search-enhanced 0.2.7

- Use the Cordis service keys `remote:credentials` and `remote:searchConnections` for the browser settings and connection menu.

### dsh-web-fetch-enhanced 0.2.7

- Use `remote:credentials` and `remote:fetchConnections`. Verify that the native chat fetch tool still routes through the selected connection.

### Development

- Test against DSH 0.4.0-rc.1 and TUI 0.22.1. Update command loading, inherited sessions, PTC SDK checks, plugin navigation and the workspace picker.

## v0.1.6 (2026-12-14)

### Breaking

- Target DSH **0.3.0-rc.1**, Cordis **4.2.0**, Schemastery **3.20.0**, React **19.3.1**, and Node **^24.22.3 || >=26.13.1** in development, CI and isolated testing. Published `engines.dsh` and `@deepseek-ai/dsh-*` peer minimums move to `>=0.3.0-rc.1 <0.4.0-0`, and `engines.node` moves to `^24.22.3 || >=26.13.1`.

### dsh-tool-web-enhanced-profile 0.1.6

- Mounts dsh-web-search-enhanced **0.2.6**, dsh-web-fetch-enhanced **0.2.6** and dsh-tool-web-enhanced-ui **0.1.6** with these three exact dependency versions in the packed profile; `cordis.patch.yml` behaviour is unchanged.

### dsh-tool-web-enhanced-ui 0.1.6

- Migrate browser slots/primitives imports and module augmentations to `@deepseek-ai/dsh-client-ui-{slots,primitives}/client` and `ClientModuleLoader` `meta().stylesheets` lifecycle injection.

### dsh-web-search-enhanced 0.2.6

- Migrate native auth (`builtin:deepseek-messages` and `builtin:deepseek-search-api`) and `builtin:session-model` `deepseek-account` auth to `0.3.0-rc.1`'s `DeepSeekAccount.resolveRequestCredential(endpoint)` (`headers`, `credentialHeaders`, `revoked`, `reject`) and `DeepSeekAuthCandidate` / `authorizeMessages` contract.
- Declare `host: 'independent'` on `web_search_enhanced` and `list_web_search_providers`, and align `web_search_enhanced` source projection and `SEARCH_RESULT_SCHEMA` with `0.3.0-rc.1` `tool-web` (`summary` field with 800-character surrogate-safe truncation).
- Migrate browser slots/primitives imports and `declare module` augmentations to `@deepseek-ai/dsh-client-ui-{slots,primitives}/client` and `ClientModuleLoader` `meta().stylesheets` lifecycle injection.

### dsh-web-fetch-enhanced 0.2.6

- Migrate native auth (`builtin:deepseek-fetch-api`) to `0.3.0-rc.1`'s `DeepSeekAccount.resolveRequestCredential(endpoint)` and `DeepSeekAuthCandidate` contract.
- Declare `host: 'independent'` on `web_fetch_enhanced` and `list_web_fetch_providers`.
- Migrate browser slots/primitives imports and `declare module` augmentations to `@deepseek-ai/dsh-client-ui-{slots,primitives}/client` and `ClientModuleLoader` `meta().stylesheets` lifecycle injection.

### dsh-tool-web-enhanced-core (private, not published)

- `./host`: migrate `nativeAuth` and `credentialReadiness` / `accountCredentialFor` from `resolveToken`/`rejectToken` to `DeepSeekAccount.resolveRequestCredential` (`webCandidates`, `authorizeMessages`); remove redundant `tools.get(tool, scope) === undefined` check in `RestrictionController` so `tools.restrict` cleanly masks asynchronously registered native tools and PTC bindings.
- `./client`: update browser UI type/runtime imports to `/client` subpaths.

### Development and release

- Upgrade exact manifests, catalog, lockfile, `tsdown` CSS Modules build plugin (`meta().stylesheets`), `verify-packages` baseline, peer runtime audits, and isolated E2E suite (`overlayPaths`, `tools.getAll` / `tools.execute`, `@deepseek-harness-tui/dsh-tui@0.21.2` without legacy peer overrides) to DSH `0.3.0-rc.1`.


## v0.1.5 (2026-11-21)

### Breaking

- Target exact published DSH **0.2.2-rc.5**, Cordis **4.1.0**, and Node **>=24.9.0** in development, CI and isolated testing. Published `engines.dsh` and `@deepseek-ai/dsh-*` peer minimums move to `>=0.2.2-rc.5 <0.3.0-0`.

### dsh-tool-web-enhanced-profile 0.1.5

- Mounts dsh-web-search-enhanced **0.2.5**, dsh-web-fetch-enhanced **0.2.5** and dsh-tool-web-enhanced-ui **0.1.5** with these three exact dependency versions in the packed profile; `cordis.patch.yml` behaviour is unchanged.

### dsh-tool-web-enhanced-ui 0.1.5

- Rebuild against the rc.5 Web platform with updated DSH peer minimums, retaining the single shared composer menu, activation prompt and bundle overview.

### dsh-web-search-enhanced 0.2.5

- Migrate `builtin:deepseek-search-api` to DSH `0.2.2-rc.5`'s `DeepSeekSearchApiOptions` `auth.sources`, `guidance` and `requestsPerSecond` contract, and wire `rejectAccountToken` on `builtin:deepseek-messages`.
- Publish bilingual `title` and `description` metadata on the registered `search-enhanced` `WebSearchProvider` for DSH's shared Web settings page.
- Retain existing default connections (`builtin:deepseek-messages`) and align query/result limit checks with `0.2.2-rc.5` (`WEB_SEARCH_MAX_QUERIES = 10`, `WEB_SEARCH_MAX_RESULTS = 10`).

### dsh-web-fetch-enhanced 0.2.5

- Migrate `builtin:deepseek-fetch-api` to DSH `0.2.2-rc.5`'s `DeepSeekFetchApiOptions` `auth.sources` and `guidance` contract.
- Publish bilingual `title` and `description` metadata on the registered `fetch-enhanced` `WebFetchProvider` for DSH's shared Web settings page.
- Retain existing default connections (`builtin:local`) and opt-in remote service defaults unchanged.

### dsh-tool-web-enhanced-core (private, not published)

- `./host`: `nativeAuth` now exposes `rejectAccountToken` (swallowing storage errors so request failures are preserved) and `apiKeyConfigured` for `0.2.2-rc.5` native provider auth sources.

### Development and release

- Upgrade exact manifests, catalog, lockfile, `verify-packages` baseline, peer runtime audits and isolated E2E suite to DSH `0.2.2-rc.5` (updating E2E specs for `WEB_SEARCH_MAX_RESULTS`, `subagents.waitForTreeWork` and `send_message`'s `agent` parameter).


## v0.1.4 (2026-11-05)

### Breaking

- Target exact published DSH **0.2.2-rc.1**, Cordis **4.1.0**, and Node **>=24.9.0** in development, CI and isolated testing. Published compatibility minimums and package verification agree.
- Local fetch with both allowlist arrays absent/empty now follows upstream **any-address** policy instead of the old public-only default. Either non-empty list opts into initial-address filtering; hostname-only rules grant no private access. Clear both effective lists to disable filtering; invalid settings still reject.
- New ordinary user forks start independent connection selection (model memory/default) and lists from currently selectable providers. Spawn inherits only the list; subagent_fork inherits selection and list. Persisted selections and lists, including empty/missing lists, are not migrated or backfilled.

### dsh-tool-web-enhanced-profile 0.1.4

- Mounts dsh-web-search-enhanced **0.2.4**, dsh-web-fetch-enhanced **0.2.4** and dsh-tool-web-enhanced-ui **0.1.4** with these three exact dependency versions in the packed profile; the profile patch is unchanged.

### dsh-tool-web-enhanced-ui 0.1.4

- Rebuild against the rc.1 Web platform with the updated Node and Cordis minimums, retaining the single shared composer menu, activation prompt and bundle overview.

### dsh-web-search-enhanced 0.2.4

- Use public Agent-owned next-model selection while preserving the initiating request route for execution. The connection hint distinguishes ordinary forks from subagent_fork.

### dsh-web-fetch-enhanced 0.2.4

- Local checks are an initial preflight before the unmodified rc.1 HttpFetchProvider, not DNS pinning or per-redirect validation. Accepted DNS rebinding/TOCTOU limits and upstream proxy routing are stated in the settings, model notices and documentation. URL, redirect, timeout and size limits remain upstream-owned.
- The allowlist editor reports effective filtering mode, not an unsaved draft. Public-CIDR warnings explain that non-empty rules enable filtering even without granting private access. The connection hint distinguishes ordinary forks from subagent_fork.

### Development and release

- Keep effective Volatile configuration references across layered saves and use explicit Cordis config-event arguments.
- Upgrade exact manifests/catalog/lock, CI Node matrix, Host build target, peer/engine packing constraints, real controller fixtures and Native/PTC batch/admission tests. Approved remote-access and attachment-local devDependencies support tests only.
- TUI tests install fixed 0.16.1 normally in isolated profiles instead of linking the workspace graph, after the public exact-package/exact-DSH allow-version --accept-risk test authorization. Narrow fixed-parent peer exceptions cover the tested rc.1 combination, working-activity React 19.3.1 and independently versioned invariants 0.1.7-rc.2; this is not upstream-declared TUI support. Runtime realpath/module-identity audits and full PTY validation remain release gates.


## v0.1.3 (2026-10-27)

### dsh-tool-web-enhanced-profile 0.1.3

- Mounts dsh-web-search-enhanced 0.2.3, dsh-web-fetch-enhanced 0.2.3 and dsh-tool-web-enhanced-ui 0.1.3; the patch itself is unchanged.

### dsh-tool-web-enhanced-ui 0.1.3

- Released with the profile; no behaviour change of its own.

### dsh-web-search-enhanced 0.2.3

- New: built-in connection `builtin:anysearch` (AnySearch web search over REST, `POST https://api.anysearch.com/v1/search`), listed after Tinyfish and off by default like every remote service. It takes a personal API key only (`ANYSEARCH_API_KEY`, the same credential name as AnySearch's own plugin): the service has an anonymous tier, but this plugin offers no anonymous access, and custom AnySearch connections use a key too. Two connection options, set on the row settings page for built-in and custom connections: `zone` (`cn` or `intl`) and `language` (a language tag such as `zh-CN` or `en`). Up to 10 results; a source's summary is the service's `snippet`, or its `content` when there is none. HTTP 402 gives only the generic HTTP 402 message, the body ignored. Do not install it together with `@anysearch/anysearch-dsh`: that bundle's profile layer writes both fields of the `web` row as `anysearch`, so routing leaves this plugin.
- Changed: upstream explanations are worded in one place (core `upstreamSuffix`); model-facing text for the existing services is unchanged.

### dsh-web-fetch-enhanced 0.2.3

- New: built-in connection `builtin:anysearch` (AnySearch extract over REST, `POST https://api.anysearch.com/v1/extract`), listed after Tinyfish, off by default, personal API key only (`ANYSEARCH_API_KEY`), without options: the request body is only `{ url }`. Results are text for the requested URL with HTTP 200 (AnySearch reports neither the target status nor a final URL), without the title; a body of 50,000 characters or more is marked truncated, since AnySearch cuts long HTML and plain text there without saying so. Failures are classified by AnySearch's `error_code`, in a 2xx answer or an HTTP 400 or 422: `invalid_extract_url` → `WEB_INVALID_URL`, `extract_target_blocked` → `WEB_BLOCKED_URL` ("… refused to read the URL because the service blocks this target; try another URL or fetch connection"), `extract_unsupported_content` → `WEB_UNSUPPORTED_CONTENT_TYPE` ("… cannot read this content type (for example PDF or other binary files); try another fetch connection"), `extract_content_too_large` → `WEB_FETCH_TOO_LARGE`, `extract_timeout` → `WEB_FETCH_TIMEOUT`; any other 422 → "could not read the page". An HTTP 400 without a known code, 401, 403, 429 and other statuses keep the generic HTTP wording; 402 gives only the generic message, the body ignored. The settings page's service note says what AnySearch receives, what its privacy policy and terms say it keeps, and what it reads. The plugin-page and package descriptions list AnySearch among the remote reading services. The same caution about `@anysearch/anysearch-dsh` applies.
- Changed: as for search, upstream explanations are worded in one place; model-facing text for the existing services is unchanged.

### dsh-tool-web-enhanced-core (private, not published)

- `./host`: an `AdapterWire` may classify a non-2xx answer on its REST routes with an optional `parseFailure(response, input)` returning a `FailureVerdict`: `status` (the generic wording for the HTTP status, with a given explanation or none) or `outcome` (a service outcome, mapped and worded like a 2xx one); `statusVerdict` (generic wording, generic explanation) is the default. `mapWire` maps outcome verdicts and passes status verdicts through. The transport knows no service: `exchangeJson` returns the redacted 2xx payload or a `FailureResponse` (`status`; `json`, the first 16 KiB parsed with credential-bearing string values redacted, for classification only; the generic `explanation`; `explain(value)`; both explanations are withheld whenever the raw body carries this request's credential), and `statusFailure` gives the generic status wording. `runAdapter` redacts a 2xx outcome after `parse` as before and returns a non-2xx outcome as is.
- `./host`: upstream explanations in outcomes (`SearchFailure` `api`, `PageOutcome` failures) are `UpstreamDetail`, branded on the text value so only the transport builds them (`bodyDetail` for 2xx bodies, `upstreamDetail`, `FailureResponse`); they keep the whole screened text, and `upstreamSuffix` trims and bounds it to 2000 characters when wording it, withholding any detail without a `text` property.
- `./host`: `anysearchSearch` and `anysearchFetch`; `SearchInvalidReason` adds `code-number` and `data-results-array`, `PageFailure` adds `blocked` and `unsupported`.

### Development

- Tests: the `enhanced-write-race` e2e spec collects only responses to requests issued after the reload commits. A request of the old document could get its response while that document was torn down, and its body never settled, so the case timed out.
- Tests: the e2e browser harness no longer counts DSH's `Sidebar Session opening failed: … Session reference "…" is released` console message as a page error. DSH's right Sidebar logs it when a conversation is selected before the previously selected one has finished opening, which made GUI specs that switch conversations right after load (`setup-commands-ui`) fail occasionally; other opening failures are still collected.

## v0.1.2 (2026-10-24)

### dsh-tool-web-enhanced-profile 0.1.2

- Mounts dsh-web-search-enhanced 0.2.2, dsh-web-fetch-enhanced 0.2.2 and dsh-tool-web-enhanced-ui 0.1.2; the patch itself is unchanged.

### dsh-tool-web-enhanced-ui 0.1.2

- Released with the profile; no behaviour change of its own. Its browser face is Web-only: in dsh-TUI the row mounts and does nothing, and the plugins' `/setup-*` Host commands below work there without it.

### dsh-web-search-enhanced 0.2.2

- Fix: a subagent's conversation (spawn or subagent_fork) no longer shows "Read failed" in the composer menu ([#1](https://github.com/Yurzi/dsh-tool-web-enhanced/issues/1)); its connection can be read and changed there like any conversation's, whether or not the subagent is running. A running subagent uses the new choice from its next model request step, and turning search Off hides `web_search` right away; a subagent that is not running uses it the next time it runs (woken by its parent Agent or by a message in its conversation), and reading or changing the choice does not resume it. Choices made in a subagent's conversation do not write model memory. Top-level conversations and user forks (the Web's forked sessions) are unchanged and still write it.
- While a subagent is not running, the model of its next request is unknown: the conversation-model connection says so (reason `no-model`), native connections show readiness from the API key only, and a conversation that has neither chosen nor inherited a choice shows the default connection without looking up model memory; that is worked out again, with model memory, when the subagent runs.
- The menu text for `no-model` now reads "The model for this conversation's next request isn't known yet" / "还不知道本会话下一次请求用哪个模型".
- `/setup-search` is now a Host command that the plugin registers while its row runs (the shared UI row is not needed), so it works in the Web GUI and in dsh-TUI. Without arguments it shows the conversation's connection, where the choice comes from and its freshness, whether the `web` row routes search to this plugin, and the enabled connections with their status, `current`, `applies freshness` and who receives the query. `off`, a connection id and `freshness auto|fresh|realtime` change the choice from the next model request under the composer menu's rules: only enabled connections, a revision check that refuses a choice changed meanwhile, no model memory from a subagent's conversation, and freshness only for a connection that applies it. `off`, `freshness` and the modes are case-insensitive; connection ids are not. The description and output are fixed English text; invalid settings, storage failures and unexpected errors give fixed messages, and the original error is logged to the Host log at warn level, never shown.
- Web GUI: the slash-menu row for `/setup-search` now shows the Host command's name and English description, without the icon and localized title. Choosing it, or pressing Enter without arguments, opens the same chooser as before; a line with arguments (`/setup-search off`) runs the Host command, its output appears in a command card, and this tab then re-reads that conversation's choice and model memory (other tabs and dsh-TUI's writes show on their next read). A subagent's conversation view has no `/setup-*`, because DSH lists no commands there; its composer menu still works.
- dsh-TUI: arguments complete after `/setup-search `: `off`, the row's enabled connection ids (inserted exactly as written, such as `custom:MyEngine`), and `freshness` followed by `auto`, `fresh` or `realtime`. Completions mark neither the current choice nor readiness; run the command without arguments for those. dsh-TUI 0.16.1 shows a plugin command's output as a one-line notice of about 200 characters, so only the start of that listing is visible there; the Web GUI's chooser and composer menu show the connections and their status in full.

### dsh-web-fetch-enhanced 0.2.2

- The same subagent fix as search ([#1](https://github.com/Yurzi/dsh-tool-web-enhanced/issues/1)): a subagent's conversation can read and change its fetch connection in the composer menu whether or not the subagent is running, turning fetch Off in a running subagent hides `web_fetch` right away, a subagent that is not running uses the new choice the next time it runs, and choices made there do not write model memory. While a subagent is not running, native connections show readiness from the API key only, and a conversation that has neither chosen nor inherited a choice shows the default connection without looking up model memory.
- `/setup-fetch` is now a Host command, as for search: without arguments it shows the conversation's connection and where the choice comes from, the routing, and the enabled connections with their status, `current` and who receives the URL; `off` or a connection id changes the choice from the next model request under the same rules. The Web GUI's slash-menu row, chooser and command card work as for search, and dsh-TUI completes `off` and the row's enabled connection ids.

### dsh-tool-web-enhanced-core (private, not published)

- `./host`: `sessionOrigin(header)` classifies a Session from public header fields as `top-level`, `fork` or `subagent` (`origin: 'subagent'` decides first, as in DSH's own subagent ownership rule); selection inheritance, provider-list copying, `isNewConversation` and the model-memory decision use it, with unchanged results for the first three.
- `./host`: `Sessions` reads and writes a `SessionTarget` (`live` with its Agent via `liveSession(agent)`, or `cold` with only the Session id and header) instead of an Agent. `change` decides model memory itself (only a connection choice, never for a `subagent` Session, only with a known next-request model) and, once the write is durable, syncs tool masks for whichever Agent is running then. `Capability.describe` and `credentialReadiness` take the next request's model (`SessionModel | undefined`) instead of an Agent.
- `./host`: the connection Remote service's `get` and `set` share one lookup: a running Agent from `ctx.agents.get`; else, for a subagent Session whose header `sessionPersistence.stat` returns, the stored record directly without resuming it; else `sessionController.resolveAgent`, whose errors pass through. The service is installed in the `sessionController` + `typert` + `agents` injection scope.
- `./host`: `registerCommand` (`host/command.ts`) registers a capability's Host command from `installCapability` in a `commands` injection scope; `writeSelection` (`host/selection-write.ts`) is the one eligibility check and revisioned write that Remote `set` and the command share (`written`, `unavailable` or `conflict`; Remote's errors are unchanged); `registerTerminal` (`host/terminal.ts`) registers dsh-TUI completion through locally declared structural types in its own `tuiCommandTrees` injection scope, so a failure there leaves the row and the command running. New: `PluginIdentity.command` (`./shared`), the optional `Capability.commandOptions` (search's freshness) and `LabeledConnection`; `enhanced-parts/listing.ts` exports `recipientText`, `oneLine` and `LABEL_MAX`.
- `./client`: `selectionCommand` returns a `CommandDecoration` for `commandUi.decorate` (no label, description or icon) instead of a `CommandContribution`; `followHostCommand` listens to `command/executed`; `ConnectionSelectionStore.invalidateSession(sessionId)` re-reads one Session's views.

### Development

- New devDependencies `@deepseek-ai/dsh-commands` (catalog version; command types and composition tests on the real `CommandRuntime`) and `@deepseek-harness-tui/dsh-tui` 0.16.1 (the dsh-TUI e2e spec and the completion registry test). Product code imports only types from the first and nothing from the second; neither is in a published package. The e2e suite drives the published dsh-TUI through a real PTY (Python's standard `pty` module), so it needs `python3`.

## v0.1.1 (2026-10-23)

### dsh-tool-web-enhanced-profile 0.1.1

- Mounts dsh-web-search-enhanced 0.2.1, dsh-web-fetch-enhanced 0.2.1 and dsh-tool-web-enhanced-ui 0.1.1; the patch itself is unchanged.

### dsh-tool-web-enhanced-ui 0.1.1

- The composer menu lists only connections that are turned on; the conversation's own choice stays listed (with its warning dot) if it was turned off since.
- When all of a capability's remote services (built-in catalog entries that start off) are off, its panel ends with "More services can be turned on in settings", outside the scrolling list; it opens the plugin settings. Custom connections do not count, and the hint is not shown while the settings are unread or invalid.
- The activation prompt adds "Remote services are off by default; turn them on there when you need them." when the upgrade check finds no problem.
- The menu shows only the conversation's own choice; the Agent's enhanced-tool calls never appear in it.

### dsh-web-search-enhanced 0.2.1

- **Breaking:** remote services are off by default: `builtin:deepseek-search-api` and the six adapters `builtin:exa`, `builtin:firecrawl`, `builtin:tavily`, `builtin:tinyfish`, `builtin:openalex` and `builtin:semanticscholar`. A built-in connection without a `disabled` override now takes its catalog default; `builtin:deepseek-messages`, `builtin:session-model` and custom connections stay on. Documents that already say `disabled: false` are unaffected, and the Host never rewrites a document. A conversation choice or `defaultConnection` that names one of these services fails with `WEB_PROVIDER_CONFIGURED_UNAVAILABLE` until the operator turns the service on in the settings page, which restores it; a model memory that names one falls back to the default connection until then.
- Enhanced tools: with the new row setting `enhancedTools: true` (the "Enhanced tools" switch, off by default), the plugin registers `web_search_enhanced` (`queries`, then a required `provider`: a connection id) and `list_web_search_providers` to DSH's global tool layer, so every agent preset (minimal included) and the base profile get them. They are registered only while the `web` row is confirmed to route search to this plugin and the settings are valid, and are hidden from an Agent whose conversation has no provider list, turned search Off, or whose choice has not been read.
- Each new top-level conversation records its provider list once: the connections enabled at that moment, or an empty list while the tools are not offered, so conversations started earlier never gain the tools mid-way. Child and forked conversations copy their parent's list; resumed conversations read it. Connections turned off later stay usable in that conversation; removed ones fail with "was removed by the user".
- An explicit call runs once per distinct query on the named provider, as the calling Agent, through the same checks and execution layer as `web_search` (current settings, credentials, keyless, endpoint trust, deadlines, redaction, upstream explanations, cancellation). It never changes the conversation's choice or model memory, and is refused when the conversation turned search Off. Output is `Provider: <id>` followed by tool-web's own format; the canonical value adds `provider`.
- Refusals and argument errors have short fixed wording that names the ready providers ("ready providers: …", "no other provider is ready", or "list_web_search_providers shows the ready providers" when readiness cannot be read); argument errors repeat tool-web's own message after `invalid arguments: `. An unknown provider also gets "Providers added or turned on after this conversation started are available only in new conversations." A backend failure keeps its code and message and gets ` Provider "<id>" failed; list_web_search_providers shows the others.` at the end of its first paragraph (after a full stop if the paragraph lacks one), before any untrusted explanation.
- `list_web_search_providers` lists the conversation's providers with their name, readiness, use, who receives the query and whether they apply the conversation's freshness; it ends with a note when the conversation's own connection is turned off. Readiness that cannot be read gives a fixed `WEB_PROVIDER_ERROR`.
- Timeouts: `web_search_enhanced` 100 s, slightly longer than the remote deadline; the list tool has none.
- Settings page: an "Enhanced tools" section after the defaults, with its consent ("Turning this on means you agree that when the Agent picks a service, the query is sent to that service."); the services list says "Remote services are off by default." and marks services that are off with "Off"; enabling writes `disabled: false` sparsely over the inherited value.
- Fix: switches flipped in quick succession on the settings page are no longer refused; writes on one page now run one at a time, and switch-type writes are computed on the document the previous write left. A change made elsewhere that the page has not received is still refused.
- Connection labels are read as one line (line breaks and control characters become spaces); documents are neither refused nor rewritten.
- Security: an exception thrown while resolving a credential (DSH Credentials or the DeepSeek account service), even a `WebError` with a plausible code, no longer reaches the model or the log; it becomes the fixed "search failed; check the connection settings or choose another connection" error, and only real cancellation is `WEB_ABORTED`.
- New peer dependency `@deepseek-ai/dsh-tool-web` (already installed with DSH), whose formatters the enhanced tools reuse.

### dsh-web-fetch-enhanced 0.2.1

- **Breaking:** remote services are off by default: `builtin:deepseek-fetch-api` and the four adapters `builtin:exa`, `builtin:firecrawl`, `builtin:tavily` and `builtin:tinyfish`. `builtin:local` and custom connections stay on. Documents that already say `disabled: false` are unaffected, and the Host never rewrites a document. A conversation choice or `defaultConnection` that names one of these services fails with `WEB_PROVIDER_CONFIGURED_UNAVAILABLE` until the operator turns the service on in the settings page; a model memory that names one falls back to the default connection until then.
- Enhanced tools, as for search: `enhancedTools: true` registers `web_fetch_enhanced` (`url`, then a required `provider`) and `list_web_fetch_providers` under the same conditions, with the same per-conversation provider list, refusals and switch-provider hint (not added to cancellation or to local's `WEB_INVALID_URL` and `WEB_BLOCKED_URL`, so the Agent is not steered around the operator allowlist). The list says who receives the URL and, for `builtin:local`, the operator allowlist worded for "this provider". `web_fetch_enhanced` times out after 130 s.
- Settings page: the "Enhanced tools" section ("…the URL is sent to that service."), the remote-services notice and "Off" marks, and the same write fix and one-line labels as search.
- Security: the same credential-resolution fix as search ("fetch failed; check the connection settings or choose another connection").
- New peer dependency `@deepseek-ai/dsh-tool-web`.

### dsh-tool-web-enhanced-core (private, not published)

- `./shared`: enhanced tool names in the identities (`PluginIdentity.tools`), `isConnectionId`, catalog `optIn` and `use`, the `enhancedTools` setting, `disabled` defaulting to `optIn` for built-in connections, and `singleLine` for labels.
- `./host`: the visibility controller (`ToolRestriction`) now also registers and masks the enhanced tools, with an atomic, rolled-back pair registration; the explicit entry (`EnhancedAccess` `run` / `list` / `ready`, `ReadyProviders`); conversation provider lists (table `provider_lists` in the existing version-1 storage domain, sharing the per-Session queue with selections); the shared enhanced-tool parts (`enhanced-parts/`); `Capability.enhanced`. The credential boundary in `runAdapter` no longer passes resolver `WebError`s through.
- `./client`: `remoteServicesOffSource`, the "Enhanced tools" section, and a serialized settings write queue (`SettingsChange`, `readSettings`).

## v0.1.0 (2026-10-21)

### dsh-tool-web-enhanced-profile 0.1.0

- New bundle. Selects `search-enhanced` and `fetch-enhanced` in the shared `web` row (both fields), disables the native `web-search-deepseek` row, and mounts the two plugins and the menu row below.

### dsh-tool-web-enhanced-ui 0.1.0

- New package, mounted by the profile as row `tool-web-enhanced-ui`. The Host face is empty; the row exists so DSH loads the browser face. It works with either plugin row, both, or neither.
- The `webConnections` browser service: plugins register their menu sections and, separately, their route facts into it.
- One composer button for both capabilities. It shows each registered section's state in menu order ("Exa · Local HTTP", or Off, Couldn't load, Invalid settings, Connection removed), with a warning dot on a side that needs attention (load failure, invalid settings, a removed or unready connection, or routing to another provider). Its accessible name and tooltip read per side, for example "Search: Exa · Fetch: Local HTTP (needs attention)". When the composer's controls do not fit on one line, the button collapses together with DSH's model selector (it follows the row's `--dsh-composer-model-text-display` / `--dsh-composer-model-icon-display` instead of breakpoints of its own): the text hides and the dots move onto the globe icon, so the button never pushes the composer onto two lines.
- The menu has two layers: a panel for one capability above, and DSH's segmented tabs at the bottom, nearest the button, to switch between the capabilities (Search, then Fetch). It opens on the first with focus on its tab; ←/→ and Home/End move between the tabs, Escape closes it and returns focus to the button, and a tab carries the same warning dot as its side. All panels share one grid cell, so the menu keeps the tallest panel's height and does not jump when switching; only the list scrolls, and the selected row is scrolled into view. A panel's header shows the current connection and where the choice comes from ("This conversation", "Parent conversation", "Model's last choice", "Default connection"), with a settings button (gear icon) beside it; below are Off, the connections, the capability's own options, a loading state, a "Couldn't load" row that reloads when clicked, and a notice when the `web` row routes the capability elsewhere. When a capability's settings are invalid, its panel says "<capability> settings are invalid. Open settings to fix them." and points to that settings button, without a reload.
- Route facts come from the running plugins, including `DSH_WEB_SEARCH_PROVIDER` / `DSH_WEB_FETCH_PROVIDER`, even with `showSelector: false`. For a plugin row that is not running, the browser has no source for those variables and judges from the `web` row alone.
- With a plugin row disabled (search, fetch or both), its tab disappears and the menu and overview say the capability is unavailable; with no sections, the button is hidden.
- Activation prompt for the profile bundle. It runs the same upgrade preflight as the overview: when 0.1.x leftovers may keep web tools away from this bundle, it says so and points to the profile details. It never writes anything itself.
- Bundle overview on the Plugins page: whether each capability is routed to this profile, whether its plugin row is disabled, and an upgrade preflight for leftovers of 0.1.x (user-layer `web` overrides, coexistence-mode provider ids, a re-enabled `web-search-deepseek` row). "Remove leftover settings" appears only next to the leftovers it can fix and removes the user-layer `web` fields only after confirmation; nothing is rewritten silently.

### dsh-web-search-enhanced 0.2.0

- **Breaking:** no longer a bundle; install `dsh-tool-web-enhanced-profile`. Upgrading this package alone removes its row from the profile.
- **Breaking:** registers the provider `search-enhanced` instead of taking the native `deepseek-official` seat.
- **Breaking:** the settings format is redesigned and 0.1.x settings are not read. The document is `{ version: 2, defaultConnection, showSelector, defaults: { freshness }, connections }`, the same grammar as the fetch row. Retired top-level fields (`providerId`, top-level `freshness`, and the 0.0.x fields `modelMode`, `protocol`, `baseURL`, `model`, `fallbackModel`, `apiKey`, `apiKeyEnv`, `apiVersion`, `toolIdentifier`, `maxTokens`, `maxUses`, `chatSearchMode`, `searchContextSize`) are rejected with an error naming the field. The plugin still loads; searches fail with `WEB_PROVIDER_CONFIGURED_UNAVAILABLE` until the settings are fixed. The settings page says "These search settings can't be read…" and offers Reset; a stored `apiKey` is hidden from the page and must be removed by hand.
- **Breaking:** `builtin:deepseek` and `kind: structured` are no longer accepted; use `builtin:deepseek-search-api` and `kind: adapter`. The 0.1.x model settings (`modelMode`, `protocol`, `chatSearchMode`, …) are not read; model search is configured anew as the connections below.
- Stored conversation choices and model memories from 0.1.x keep working; the storage format is unchanged.
- Session connections: each conversation chooses a connection or Off; the choice is frozen per model request step, forks inherit it, and whether the connection is still enabled, along with its endpoint, key reference and options, is read on every call.
- Model memory is visible and clearable: choosing a connection remembers it for the conversation's model, the composer shows when a choice came from memory, and the settings page lists every memory with a clear button.
- Nine built-in connections: native `deepseek-messages` (default, same as native DeepSeek search) and `deepseek-search-api`; the model connection `session-model` (below); adapters Exa, Firecrawl, Tavily, Tinyfish, OpenAlex and Semantic Scholar (keyless where the service allows it; Exa and Tinyfish keyless go through their hosted MCP tools). Operators can add custom adapter connections and custom model connections.
- Off hides `web_search` from that conversation's Agent from the next request step, while the `web` row routes search to this plugin; calls that still arrive get an error. When the `web` row changes, conversations already seen by the plugin are rechecked at once.
- Row settings page on the Plugins page, driven by the catalog and shared with fetch: default connection, built-in services (enable, access, credential name, write-only key, options), custom connections, model memory, route notice, Reset. Writes are sparse and validated before they are saved. Each built-in connection can use another DSH Credentials name (empty means the catalog's name). A native `baseURL` can be overridden like on the native row, but only together with `trustedEndpoint: true`; on the page an "I trust this address" switch confirms it. Trust belongs to the address it was given for: changing the address asks again, and turning the switch off revokes the trust and returns to the official endpoint in one write. The same applies to custom connections. Switching a service back to keyless also removes, in the same write, options the keyless route does not accept. Yes/no options offer Default, On and Off. Removing a custom connection resets `defaultConnection` only when it named that connection. Custom connection rows say which service receives the query.
- In the composer menu, ready connections show their access and, for remote services, who receives the query ("No key needed · the query is sent to Exa"); unavailable ones give a short reason ("Needs an API key", "Needs a DeepSeek account or API key"). Freshness uses DSH's segmented control.
- `/setup-search` command to choose or turn off the conversation's connection and set freshness; it works with or without the composer menu (`showSelector: false` hides only the menu section).
- Model-facing errors are short and actionable, for example "<connection> could not complete the search…" for a failed hosted MCP tool. An API key containing a line break or another control character is refused before any request with `WEB_PROVIDER_CREDENTIAL_MISSING`, naming only the credential.
- Model search: a third backend kind, `model`, asks a model with a server-side web search tool to run the search. One non-streaming request through the same bounded transport (redirects refused, 2 MiB, 90 s, no retry); the model's answer is returned as `content` exactly as written (adjacent text blocks joined, a blank line where a tool block sits between them, never trimmed or cut), and the sources it cites go through the same source filter as every other connection. Answers without a search or with a tool error block are returned as they are, for the Agent to judge. Protocols: Anthropic Messages, OpenAI Responses and OpenAI Chat Completions.
- `builtin:session-model` ("Conversation model"): follows the model of the request that made the call, read again on every call (never frozen in the step plan). DeepSeek's two official routes are handled in one place: the session's endpoint (configured `baseURL`, then `DEEPSEEK_BASE_URL`, then `https://api.deepseek.com/anthropic`) and the session's credential (`apiKeyEnv`, default `DEEPSEEK_API_KEY`; the account route uses the account sign-in and never falls back to an API key). Other routes are followed when DSH's Models settings declare one of the three protocols (`api`), with no custom headers and an endpoint not built from an environment variable. When the route cannot be followed, the menu says why (no model yet, unreadable provider settings, no supported protocol, no fixed endpoint, custom headers, no single API key) and calls fail with `WEB_PROVIDER_CONFIGURED_UNAVAILABLE`; the plugin never switches connection on its own. Enabled by default; it is used only when a conversation chooses it. Overrides accept only `label`, `disabled` and `options`.
- Custom fixed model connections: `custom:<name>` with `kind: model`, `protocol`, `model`, a required `endpoint`, `trustedEndpoint: true` (always required) and `credentialRef` (DSH Credentials only).
- Defaults follow each vendor's current standard, and other vendors' compatibility is tuned through options: Anthropic `web_search_20260318` with `max_uses` 5 and `max_tokens` 4096; Responses `web_search` with `tool_choice: auto`, sources included and `store: false`; Chat Completions `web_search_options`. Options per protocol: `maxTokens`, `anthropicTool`, `maxUses`, `allowedCallers`, `responseInclusion`, `responsesTool`, `searchContextSize`, `externalWebAccess`, `returnTokenBudget`, `allowedDomains` / `blockedDomains` (Anthropic allows only one of the two), and the approximate user location. A custom connection takes its protocol's options; the conversation model takes all of them and applies those of the route it follows.
- DeepSeek dialect: when following a DeepSeek route, the Anthropic tool defaults to `web_search_20250305` and thinking is disabled, as in DSH's own DeepSeek search (an explicitly set tool version wins). Tested against DeepSeek's API on 2026-10-21: Messages accepts only the two dated tool versions and returns sources without quotes; Responses searches only on `deepseek-v4-pro` and returns no sources; Chat Completions has no server-side search.
- Settings page: the conversation model row has its options grouped by the protocols that apply them, and says that the query goes to the model's provider and that server-side search is billed per search. Custom connections offer "Model search · <protocol>" formats with a model id, a required endpoint and endpoint trust. Domain lists are edited one entry per line; where only one of the two lists is allowed, setting both is flagged on both fields and nothing is saved. Clearing a conflict saves the cleared option and the held valid draft atomically against one settings revision. In the composer menu, model connections say who receives the query, and an unavailable conversation model gives its localized reason.
- Model search reads other plugins' route settings only within bounds (lengths and counts are checked before anything is parsed; anything over budget is reported as unsupported, without echoing the value), and checks a DeepSeek account token for printable ASCII before sending it; a malformed token is neither sent nor logged.
- The 0.1 fallback to "the only usable connection" is gone.
- Errors carry the upstream's own explanation after this plugin's short message, so the Agent can judge the failure: `<connection> responded (untrusted): …` for HTTP errors (also for model connections) and hosted MCP tool or server errors, `The search service responded (untrusted): …` for an API error envelope. The native connections add `DeepSeek responded (untrusted): …` with DeepSeek's report only (DSH's settings advice for its own built-in row is left out), after a short message that no longer blames the key first ("DeepSeek search failed. If every query fails, ask the user to check …"). Explanations are at most 2000 characters and marked untrusted; without one the message is unchanged. The request's API key or account token is kept out of what the model sees (except fragments shorter than 8 characters inside DSH's own native parse errors): an error body, MCP error or DeepSeek report that contains it (whole or an 8-character fragment) is withheld as a whole ("<connection>'s response was withheld because it contained this request's credential."), and in successful responses (API error envelopes inside them, model answers) it is replaced by `[redacted]`. Every Host log entry is a redacted copy.

### dsh-web-fetch-enhanced 0.2.0

- **Breaking:** no longer a bundle; install `dsh-tool-web-enhanced-profile`. Upgrading this package alone removes its row from the profile.
- **Breaking:** registers the provider `fetch-enhanced` instead of taking the native `http` seat.
- **Breaking:** the settings format is redesigned and 0.1.x settings are not read or migrated. The allowlist, User-Agent and limits are now options of the `builtin:local` connection. Retired top-level fields (`schemaVersion`, `providerId`, `allowCidrs`, `allowHostnames`, `userAgent`, `maxResponseBytes`, `maxBodyChars`, `timeoutMs`, `maxRedirects`) are rejected with an error naming the field. The plugin still loads; fetches fail with `WEB_PROVIDER_CONFIGURED_UNAVAILABLE` until the settings are fixed. The settings page says the settings can't be read and offers Reset; after Reset, re-enter the allowlist on the settings page.
- Switchable fetch connections, the same way search works: each conversation chooses a connection or Off from the composer menu or `/setup-fetch`; the choice is frozen per model request step, forks inherit it, model memory is visible and clearable, and Off hides `web_fetch` from that conversation's Agent while the `web` row routes fetch to this plugin.
- Built-in connections: `builtin:local` (default; DSH's own HTTP(S) transport, same as native public-only fetch), `builtin:deepseek-fetch-api` (DSH's DeepSeek Fetch API provider; API key `DEEPSEEK_API_KEY` or DeepSeek account; a `baseURL` override needs `trustedEndpoint: true`; error messages restated), and the remote services below.
- `builtin:local` options: `allowCidrs` and `allowHostnames` (operator allowlist for non-public addresses; empty means public-only), `userAgent` (an empty value sends an empty header), `maxResponseBytes`, `maxBodyChars`, `timeoutMs`, `maxRedirects`. Defaults equal the native `web-fetch-http` row. Direct requests check the whole DNS answer set and NAT64 and pin the connection; IP literals are checked before the transport sees them. Errors from DSH's transport reach the model unchanged; local-generated errors (allowlist, DNS, cancellation, unexpected failures and rule validation) carry the `dsh-web-fetch-enhanced: ` prefix. Hostnames reached through a proxy are resolved by the proxy, and the rules cannot limit them.
- When this step uses `builtin:local` with a non-empty allowlist and the `web` row routes fetch to this plugin, the model is told which ranges the operator allowed.
- Remote connections: `builtin:exa`, `builtin:firecrawl`, `builtin:tavily` (keyless by default, or a personal key `EXA_API_KEY` / `FIRECRAWL_API_KEY` / `TAVILY_API_KEY`) and `builtin:tinyfish` (personal key `TINYFISH_API_KEY` only; an anonymous fetch route is not documented). Exa keyless goes through Exa's hosted MCP tool `web_fetch_exa`; the others call the service's REST API. The URL is sent to the service exactly as requested, and the service decides what it can reach; this plugin does not check the target address. The settings page and the composer menu say which service receives the URL, and the settings page notes how each service caches or keeps what it receives.
- Remote results are text. A service that does not report the target's status gives `statusCode: 200` for the requested URL (the service retrieved the page, as with DSH's DeepSeek Fetch API provider); Firecrawl's reported status and final URL and Tinyfish's final URL are used. A per-URL failure that comes with the target's HTTP status (for example a 404) is a result with that status and an empty body; other failures map to `WEB_FETCH_TIMEOUT`, `WEB_FETCH_TOO_LARGE`, `WEB_INVALID_URL` or `WEB_PROVIDER_ERROR` with short messages that name the connection. Bodies are capped at 100 000 characters and marked truncated; for Exa, a body that fills the requested character budget is marked truncated too. Remote calls refuse API redirects, read at most 5 MB and have a 120 s overall deadline. An API key containing a line break or another control character is refused before any request.
- Custom fetch connections: `custom:<name>` with `kind: adapter` and one of `exa`, `firecrawl`, `tavily`, `tinyfish`; always a personal key; a non-official `endpoint` needs `trustedEndpoint: true`. `defaultConnection` may name one.
- Row settings page on the Plugins page, driven by the catalog with the same rules as search (credential names, endpoint trust, keyless options, Default/On/Off for yes/no options, default reset on removal): default connection, connections, custom connections, model memory, route notice, Reset. The local allowlist editor checks each line (syntax, suggested fixes, duplicates, warnings for broad, loopback, metadata and public ranges) and saves both lists together only when you press Save. Other fields save sparsely when you finish editing.
- The composer menu shows "<access> · the URL is sent to <service>" for ready remote connections, and a connection that needs a key says so ("Needs an API key"; native connections "Needs a DeepSeek account or API key").
- The Plugins-page description names the remote reading services.
- Errors carry the service's own explanation after this plugin's short message, so the Agent can judge the failure (for example DeepSeek's `HTTP 404 failed to fetch URL` for a page it cannot reach): `<connection> responded (untrusted): …` for HTTP error bodies, per-URL failures reported in a successful response, and MCP tool or server errors; `DeepSeek responded (untrusted): …` for `builtin:deepseek-fetch-api`, with DeepSeek's report only and a short message that no longer blames the key first ("DeepSeek fetch failed. If every URL fails, ask the user to check …"). Explanations are at most 2000 characters and marked untrusted; without one the message is unchanged. The request's API key or account token is kept out of what the model sees (except fragments shorter than 8 characters inside DSH's own native parse errors): an error body, MCP error or DeepSeek report that contains it (whole or an 8-character fragment) is withheld as a whole ("<connection>'s response was withheld because it contained this request's credential."), and in successful responses (per-URL failure text inside them, page bodies) it is replaced by `[redacted]`. Every Host log entry is a redacted copy.

### dsh-tool-web-enhanced-core (private, not published)

- `./shared`: identities (`ids`), connection grammar and option rules (`validateOptions`; `keyless: false` or a narrowed enum limits an option on the keyless route), the route check both faces use (`routeOf`), URL checks, the per-Session selection vocabulary and the `selectionContract` Remote factory (`<ns>/get`, `set`, `provider`, `pairings`, `forgetPairing`), and the settings document grammar both rows use (`resolveDocument`; custom connections use the catalog's adapter entries, persisted as `CustomConnection`), version detection (`documentVersion`; an omitted `version` always reads as 2, and from version 3 on hand-written documents must state it) and the future migration pipeline (`migrateDocument`, empty today).
- `./host`: the selection paradigm both plugins install with `installCapability(ctx, capability)`: per-Session selections (queueing, revisions, fork inheritance, model memory, resolution order and source), per-step plans that freeze only the connection id and session options, route-guarded tool restriction, the Remote service factory, route detection, credential resolution and the bounded HTTP transport.
- `./host` also holds the remote backends' shared wire: the MCP client (`createMcpClient`; SSE is scanned line by line in linear time and accepts mixed line endings) and `AdapterWire` / `runAdapter` / `adapterTarget`, so the keyless rules (never read or send a key, always use the catalog endpoint) and the API key check (printable ASCII and spaces only, refused before any request) live in one place for both plugins.
- The Remote service factory sanitizes failures: contract errors pass through unchanged; invalid row settings (`InvalidSettingsError`, a `WebError` thrown by `settingsRow`) become the contract error `<ns>/invalid-settings` with a fixed message; anything else becomes `gateway/internal` with a fixed message, and the original error goes only to the Host log. The browser store reports `readFailure: 'invalid-settings' | 'failed'`.
- For search's model backend: `isSelectable` no longer excludes `model` connections (exists and enabled is the whole rule); connection views carry a closed `reason` for `unsupported` (`UNSUPPORTED_REASONS`) instead of an English `detail`; the settings grammar has a `model` branch for custom connections (`customConnectionSchema(adapterKeys, protocolKeys)`, `CustomConnection<A, P>`, `ProtocolDescriptor`, `resolveDocument({ protocols })`; catalog and protocol entries may declare `exclusive` option pairs, checked by `validateOptions` and on the settings page; catalog entries of kind `model` resolve to the Session route); `storedApiKey` (shared by `runAdapter` and the model backend), `routeApiKey` and `routeKeyConfigured` (DSH's model-route credential rule) join the Host credentials; the settings page skeleton gains list fields, protocol-grouped options (`protocolGroups`) and the custom model connection form. fetch passes no protocols, so it still rejects `kind: model`, now on the `kind` field.
- No behaviour change: the remote services' protocols moved from the plugins into core, one module per service (`providers/<service>.ts`) with one named wire per capability (`exaSearch` / `exaFetch`, `firecrawlSearch` / `firecrawlFetch`, `tavilySearch` / `tavilyFetch`, `tinyfishSearch` / `tinyfishFetch`, `openalexSearch`, `semanticscholarSearch`) instead of a provider table, so each plugin's Host bundle carries only its own side's parsing. The capability vocabularies moved with them (`SearchInput`, `SearchRow`, `SearchOutcome` with a closed `SearchInvalidReason`; `FetchInput`, `Page`, `PageOutcome`), and `FRESHNESS` moved to `./shared`. Wires never word model-facing errors: search maps every outcome through `mapWire(wire, searchSources)` and keeps its messages word for word; fetch binds the core wires directly and keeps `fetchResult` / `pageFailure`. Adapter tests keep their behaviour assertions;
- Upstream explanations in model-facing errors, shared by both plugins: the bounded transport reads at most 16 384 bytes of an HTTP error body and appends the service's explanation (`error`, `error.message`, `message`, `detail`, else the text) after the status message; the MCP client passes tool and JSON-RPC error text to the capability's `toolFailed` / `serverError(label, detail)` (`upstreamDetail` / `upstreamSuffix` word the appended part); search API envelopes and fetch page failures carry the service's text as `detail`; `restateNative` keeps the first paragraph of DSH's error after the capability's short message. `upstreamText` bounds an explanation to 2000 characters. The new `redaction` module (`secretMatcher`, `containsSecret`, `redactJson`, `redactDiagnostic`) handles this request's API key or account token in two contexts: error text that contains it (whole or an 8-character fragment) is withheld as a whole, and successful bodies get `[redacted]`; every `onDiagnostic` entry (transport, MCP, native, model, and both execution layers) receives a redacted copy without cause or stack, failed credential resolvers log a fixed local message, and a body that is not JSON logs a fixed parse diagnostic that quotes nothing from the body. Callers hand the credential to the transport as `Upstream.matcher`; `runAdapter` also redacts the parsed result, covering text reconstructed from JSON property names such as OpenAlex inverted abstracts; `native` records the credentials it hands to DSH per call through `nativeAuth`.
- `./client`: the browser section contract (`ConnectionSection`, `SelectionStore`, `RouteStore`, `WebConnectionsService` with `registerRoute` and `routes`) with `useObservable`, and the shared browser parts: `ConnectionSelectionStore`, `RouteStatus`, `PairingsStatus`, `CredentialStatus`, sparse writes, the `/setup-*` command factory, the settings document view (`effectiveDocument`, validation and revision-fenced writeback) and the catalog-driven settings page skeleton: the services list renders every catalog entry (access, credential name, URL options with endpoint trust, option form with optional hints); plugins add per-entry notes and access summaries and register extra editors by catalog key; the custom connection section and editor are shared.
