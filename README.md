# Oryne docs

The developer documentation for [Oryne](https://pay.oryne.org), served at **https://docs.oryne.org**.

One page per section (`/quickstart`, `/agent`, `/go`, ...), each ending with a **Next** button. It covers the agent
SDKs (TypeScript, Python, Go, Rust, Java, PHP), the MCP server, the merchant kit, the payment protocol and the
reference pages. The product itself (dashboard, developer console, pricing) is at
[pay.oryne.org](https://pay.oryne.org); every link out of the docs goes there.

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, builds, and writes a pre-filled HTML file per page plus the sitemap
```

## Where things are

| | |
|---|---|
| `src/pages/Docs.tsx` | every page's content, as one object keyed by page id |
| `src/lib/seo.ts` | the page list (sidebar order, Next/Previous order), titles and the site address |
| `src/components/` | header, footer, buttons, the code block |
| `scripts/seo.ts` | runs after the build: a HTML file per page, `sitemap.xml`, `robots.txt` |

To add a page: add it to `docsNav` in `src/lib/seo.ts`, and add its content under the same id in `Docs.tsx`.

## Deploying (Vercel, docs.oryne.org)

1. Import this repository as a project on Vercel (framework: Vite; the defaults work).
2. Project, Settings, Domains: add `docs.oryne.org`.
3. At the domain's DNS (Namecheap, Advanced DNS): add a **CNAME** record, host `docs`, value `cname.vercel-dns.com`
   (use the exact value Vercel shows for the domain).

Pushes to `main` deploy. Old links to `pay.oryne.org/docs/...` should redirect here once the domain is live.

MIT licensed.
