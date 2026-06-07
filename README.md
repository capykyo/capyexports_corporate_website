# capyexports_corporate_website

深圳市卡皮智出信息科技有限公司官网。基于 [sui-hacka-team](../sui-hacka-team) 单页滚动 UI，文案见 [DISC-0002](../discuss/discussions/0002-corporate-website-content-checklist.md)。

## Tech Stack

- Next.js 14 (Pages Router)
- Tailwind CSS
- TypeScript

## Content

All copy lives in `src/content/site.ts`. Update that file when marketing text changes.

## Commands

Uses `.npmrc` with Tencent Cloud npm mirror (`mirrors.cloud.tencent.com`). Tsinghua (`mirrors.tuna.tsinghua.edu.cn/npm/`) currently returns 404 and is unavailable.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
pnpm start
```

## Contact Form (Formspree / Web3Forms)

1. Create a form at [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com)
2. Set notification email to `info@capyexports.com`
3. Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_CONTACT_FORM_ENDPOINT_URL=https://formspree.io/f/your-form-id
```

4. For Vercel: add the same variable in Project → Settings → Environment Variables

## Deploy

Deploy to Vercel; connect this repository and set `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT_URL`.

## TODO

- Hero background video / brand assets
- Replace Works placeholder SVGs with product mocks
- Enterprise WeChat webhook for form notifications (post-MVP)
- Privacy / Terms pages
- Custom domain & ICP filing
