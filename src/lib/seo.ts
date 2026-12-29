/**
 * Titles and descriptions for the docs, in one place. The app reads them at runtime (usePageMeta)
 * and scripts/seo.ts reads them at build time to write sitemap.xml, robots.txt and a pre-filled HTML
 * file per page, so search engines and link previews see the right title without running JavaScript.
 *
 * No imports here: the build script loads this file directly with Node.
 */

/** The docs live on their own subdomain. */
export const SITE_URL = 'https://docs.oryne.org'

/** The product: dashboard, developer console, pricing. Every link out of the docs goes here. */
export const PAY_URL = 'https://pay.oryne.org'

export type PageMeta = {
  title: string
  description: string
  /** Canonical path. */
  path?: string
  /** Keep out of search results. */
  noindex?: boolean
}

export const docsMeta: PageMeta = {
  path: '/',
  title: 'Oryne docs: agent SDKs, MCP server and merchant kit for Stellar',
  description:
    'Developer docs for Oryne: give an AI agent a wallet with limits a smart contract enforces. SDKs for TypeScript, Python, Go, Rust, Java and PHP, an MCP server for Claude and Cursor, and a merchant kit to charge agents with x402 on Stellar.',
}

/** One page of the documentation: /docs for the introduction, /docs/<id> for the rest. */
export type DocsNavItem = { id: string; label: string }

/** The documentation's pages, grouped, in reading order (the sidebar, and each page's Next button). */
export const docsNav: Array<{ title: string; items: DocsNavItem[] }> = [
  {
    title: 'Getting started',
    items: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'quickstart', label: 'Quickstart' },
      { id: 'testnet', label: 'Testnet endpoints' },
      { id: 'connect', label: 'Add Oryne to your app' },
    ],
  },
  {
    title: 'Packages',
    items: [
      { id: 'agent', label: '@oryne/agent' },
      { id: 'python', label: 'oryne (Python)' },
      { id: 'frameworks', label: 'Framework integrations' },
      { id: 'mcp', label: '@oryne/mcp' },
      { id: 'merchant', label: '@oryne/merchant' },
      { id: 'core', label: '@oryne/core' },
    ],
  },
  {
    title: 'More languages',
    items: [
      { id: 'go', label: 'Go' },
      { id: 'rust', label: 'Rust' },
      { id: 'java', label: 'Java' },
      { id: 'php', label: 'PHP' },
    ],
  },
  {
    title: 'Reference',
    items: [
      { id: 'mandates', label: 'Mandates' },
      { id: 'api', label: 'API reference' },
      { id: 'refusals', label: 'Refusal reasons' },
      { id: 'protocol', label: 'Payment protocol' },
      { id: 'environment', label: 'Environment variables' },
      { id: 'troubleshooting', label: 'Troubleshooting' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { id: 'examples', label: 'Examples and templates' },
      { id: 'changelog', label: 'Changelog' },
      { id: 'support', label: 'Support and security' },
    ],
  },
]
