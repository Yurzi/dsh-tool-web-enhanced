# dsh-tool-web-enhanced-profile

Requires DSH `>=0.4.0-rc.1 <0.5.0-0` and Node `^24.22.3 || >=26.13.1`. Development and isolated end-to-end tests target the exact published DSH `0.4.0-rc.1` release.

A DeepSeek Harness **bundle** — the package users install. It carries no code:
its [`cordis.patch.yml`](cordis.patch.yml) mounts the two plugins it depends
on and selects their providers in the shared `web` row, the way
`@deepseek-ai/dsh-base` composes DSH's own web providers and
`@deepseek-ai/dsh-experimental-inspector-profile` composes its inspectors.

```sh
dsh plugin --profile <profile> add dsh-tool-web-enhanced-profile
```

| Row | Package | Provider in `ctx.web` |
| --- | --- | --- |
| `web` (patched) | `@deepseek-ai/dsh-web` | `searchProvider: search-enhanced`, `fetchProvider: fetch-enhanced` |
| `web-search-deepseek` | native | disabled — its role becomes a search backend |
| `web-search-enhanced` (inserted) | [dsh-web-search-enhanced](../search-enhanced/README.md) | `search-enhanced` |
| `web-fetch-enhanced` (inserted) | [dsh-web-fetch-enhanced](../fetch-enhanced/README.md) | `fetch-enhanced` |
| `tool-web-enhanced-ui` (inserted) | [dsh-tool-web-enhanced-ui](../ui/README.md) | — (browser-only composer menu) |

Remote search and fetch services start off; turn them on in each plugin row's
settings page. Each row also has an Enhanced tools switch (off by default) that
lets the Agent pick a connection per call with `web_search_enhanced` /
`web_fetch_enhanced` in conversations started afterwards; see the plugin
READMEs. The built-in chat preset allows only the native `web_search` and
`web_fetch` tools. Both still use the providers selected by this bundle.

Remove dsh-web-search-enhanced 0.1.x and dsh-web-fetch-enhanced 0.1.x (the old
standalone bundles) before installing: they insert the same row ids. Their
settings are not migrated; see the upgrade notes in each plugin's README.

Behaviour and configuration: [docs/design.md](../../docs/design.md). Architecture: [docs/architecture.md](../../docs/architecture.md).
