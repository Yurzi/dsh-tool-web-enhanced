import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { run } from './environment.ts'
import { FETCH, PROFILE_PACKAGE, SEARCH, rowConfigKey } from 'dsh-tool-web-enhanced-core/shared'
import type { Locator, Page } from 'playwright-core'
import { expect } from 'vitest'
import { en as uiText } from '../../packages/ui/src/client/locales.ts'
import { en as fetchText } from '../../packages/fetch-enhanced/src/client/locales.ts'

/** Open native Plugins through the desktop rail or mobile drawer, then verify the drawer no longer covers the page. */
export async function openPluginsPanel(page: Page, language: 'en' | 'zh' = 'en'): Promise<void> {
  const navigation = page.getByRole('navigation', { name: language === 'zh' ? '全局面板' : 'Global panels', exact: true })
  const opener = page.getByRole('button', { name: language === 'zh' ? '打开侧边栏' : 'Open sidebar', exact: true })
  const drawer = await page.evaluate(() => window.innerWidth < 768)
  if (drawer && !await navigation.isVisible()) await opener.click()
  await navigation.waitFor()
  await navigation.getByRole('button', { name: language === 'zh' ? '插件' : 'Plugins', exact: true }).click()
  if (drawer) {
    await expect.poll(async () => {
      if (!await opener.isVisible()) return false
      return opener.evaluate(element => {
        const box = element.getBoundingClientRect()
        return element.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2))
      })
    }).toBe(true)
  }
}

/** The plugin sidebar and the component back button both lead to the bundle. */
export async function openBundle(page: Page, language: 'en' | 'zh' = 'en'): Promise<Locator> {
  await openPluginsPanel(page, language)
  const title = language === 'zh' ? '增强网页工具' : 'Web Tools Enhanced'
  const navigation = page.getByRole('navigation', { name: language === 'zh' ? '插件导航' : 'Plugin navigation', exact: true })
  const entry = navigation.getByRole('button', { name: title, exact: true })
  const back = page.getByRole('button', { name: (language === 'zh' ? '返回 ' : 'Back to ') + title, exact: true })
  const detail = page.locator('[data-plugin-detail="' + PROFILE_PACKAGE + '"]')
  await detail.or(back).or(entry).first().waitFor()
  if (await back.isVisible()) await back.click()
  else if (!await detail.isVisible()) await entry.click()
  await detail.getByRole('heading', { name: title, exact: true }).waitFor()
  return detail
}

/** Open the search row's settings page, not the bundle configuration slot. */
export async function openSearchSettings(page: Page): Promise<Locator> {
  const detail = await openBundle(page)
  await detail.getByRole('button', { name: 'Configure Web Search Enhanced', exact: true }).click()
  const settings = page.locator('[data-plugin-row-detail="' + rowConfigKey(SEARCH) + '"]')
  await settings.waitFor()
  return settings
}

/** Open fetch settings and optionally expose the local allowlist editor. */
export async function openFetchSettings(page: Page, local = true): Promise<Locator> {
  const detail = await openBundle(page)
  await detail.getByRole('button', { name: 'Configure Web Fetch Enhanced', exact: true }).click()
  const settings = page.locator('[data-plugin-row-detail="' + rowConfigKey(FETCH) + '"]')
  await settings.waitFor()
  if (local) {
    await settings.getByRole('button', { name: fetchText['services.configureLabel'].replace('{name}', 'Local HTTP'), exact: true }).click()
    await settings.getByRole('textbox', { name: fetchText['allowlist.allowCidrs'], exact: true }).waitFor()
  }
  return settings
}

/** Choose a real workspace with the Web sidebar picker, including its asynchronous initial scan. */
export async function chooseWorkspaceDirectory(page: Page, directory: string): Promise<void> {
  await page.getByRole('button', { name: 'Add workspace', exact: true }).click()
  const picker = page.getByRole('dialog', { name: 'Select folder', exact: true })
  await expect.poll(() => picker.getByRole('button', { name: 'Open', exact: true }).isEnabled()).toBe(true)
  await picker.getByRole('button', { name: 'Edit path', exact: true }).click()
  const path = picker.getByRole('textbox', { name: 'Edit path', exact: true })
  await path.fill(directory)
  await path.press('Enter')
  await picker.getByRole('button', { name: 'Edit path', exact: true }).waitFor()
  await picker.getByRole('button', { name: 'Open', exact: true }).click()
  await picker.waitFor({ state: 'hidden' })
}

/** Create through DSH's sidebar; read its existing conversation identity attribute. */
export async function newSession(page: Page): Promise<string> {
  const conversation = page.locator('[data-conversation-session]:visible')
  const previous = await conversation.count() === 0 ? null : await conversation.getAttribute('data-conversation-session')
  await page.getByRole('button', { name: 'New session', exact: true }).last().click()
  const chooseWorkspace = page.getByRole('textbox', { name: 'Choose workspace', exact: true })
  await conversation.or(chooseWorkspace).first().waitFor()
  if (await chooseWorkspace.isVisible()) {
    const directory = join(run, 'browser-workspace')
    mkdirSync(directory, { recursive: true })
    await chooseWorkspaceDirectory(page, directory)
  }
  await conversation.waitFor()
  await expect.poll(() => conversation.getAttribute('data-conversation-session')).not.toBe(previous)
  const id = await conversation.getAttribute('data-conversation-session')
  if (!id) throw new Error('DSH rendered no conversation identity')
  return id
}

/** Show a capability's panel through its public tab before interacting with its rows. */
export async function openConnectionTab(menu: Locator, title: string): Promise<Locator> {
  const tab = menu.getByRole('tab', { name: title, exact: true })
  if (await tab.getAttribute('aria-selected') !== 'true') await tab.click()
  await expect.poll(() => tab.getAttribute('aria-selected')).toBe('true')
  const panel = menu.getByRole('tabpanel', { name: title, exact: true })
  // One panel at a time: the other capability's panel keeps its size but leaves the accessibility tree.
  await panel.waitFor()
  await expect.poll(() => menu.getByRole('tabpanel').count()).toBe(1)
  return panel
}

/** The capability switch at the bottom of the connections menu. */
export function connectionTabs(menu: Locator, text: Readonly<Record<'menu.tabs', string>> = uiText): Locator {
  return menu.getByRole('tablist', { name: text['menu.tabs'], exact: true })
}

/** The composer trigger has one public capability span per side, independent of its dynamic name. */
export function connectionButton(page: Page): Locator {
  return page.getByRole('button').and(page.locator('[aria-haspopup="dialog"]'))
    .filter({ has: page.locator('span[data-capability]') })
}

export async function openConnections(page: Page, text: Readonly<Record<'menu.aria', string>> = uiText): Promise<Locator> {
  const button = connectionButton(page)
  if (await button.getAttribute('aria-expanded') !== 'true') await button.click()
  const menu = page.getByRole('dialog', { name: text['menu.aria'], exact: true })
  await menu.waitFor()
  return menu
}
