import { createRequire } from 'node:module'
import { defineConfig } from 'vitest/config'
import { cssModules, primitivesStub, standardDecorators } from './build/plugins.ts'

const require = createRequire(import.meta.url)
const primitivesEntry = require.resolve('@deepseek-ai/dsh-client-ui-primitives/src/client/index.ts')
const slotsEntry = require.resolve('@deepseek-ai/dsh-client-ui-slots/src/client/index.ts')

/** Unit and composition tests of every package; e2e has its own config. */
export default defineConfig({
  define: { __PLUGIN_VERSION__: JSON.stringify('0.0.0-test') },
  plugins: [standardDecorators(), cssModules('test'), primitivesStub()],
  resolve: {
    alias: {
      '@deepseek-ai/dsh-client-ui-primitives/client': primitivesEntry,
      '@deepseek-ai/dsh-client-ui-primitives': primitivesEntry,
      '@deepseek-ai/dsh-client-ui-slots/client': slotsEntry,
      '@deepseek-ai/dsh-client-ui-slots': slotsEntry,
    },
  },
  test: {
    include: ['packages/*/tests/**/*.spec.{ts,tsx}'],
    // Browser components render the real primitives; their missing implementation libraries are stubbed above.
    server: { deps: { inline: ['@deepseek-ai/dsh-client-ui-primitives'] } },
    coverage: {
      provider: 'v8',
      include: ['packages/*/src/**/*.{ts,tsx}'],
      reporter: ['text-summary', 'text'],
    },
  },
})
