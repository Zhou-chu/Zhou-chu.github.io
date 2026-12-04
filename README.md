# Zhou-chu's Blog

一座以森林、木质书柜与磨砂玻璃为视觉语言的个人博客。项目基于
[vinext](https://github.com/cloudflare/vinext)，使用 Cloudflare D1 与 Drizzle
保存文章，并包含仅限站长使用的 Markdown 写作后台。

## Hosting model

- GitHub 公开仓库 `Zhou-chu/Zhou-chu.github.io` 保存源码、版本历史与已发布文章快照（`content/notes/`）。
- Cloudflare Workers 运行[正式博客](https://gm-2.zhou-chu.workers.dev)、服务端路由和写作后台。
- [GitHub Pages](https://zhou-chu.github.io/) 负责把旧地址跳转到正式博客，跳转页由 `pages-redirect/` 发布。
- Cloudflare D1 保存文章与站点文案。
- 生产环境必须设置 `ADMIN_EMAILS` 与 `ADMIN_PASSWORD`；设置密码后身份请求头不再被信任。

## Prerequisites

- Node.js `>=22.13.0`，GitHub Actions 使用 Node.js 24。

## Quick Start

```bash
npm ci
npm run dev
npm run build
```

## CI/CD

向 `main` 提交或开 Pull Request 时，GitHub Actions 会安装锁定的依赖并运行 `npm test`。`main` 上的测试通过后，Wrangler 部署现有的 `gm-2` Worker，然后检查首页、归档、公开 API 和后台登录页。在 Actions 的 **Blog CI/CD** 中也可以手动重跑 `main` 的部署。

工作流从 GitHub Actions 的 `CLOUDFLARE_API_TOKEN` Secret 和 `CLOUDFLARE_ACCOUNT_ID` Variable 读取部署配置。令牌只授予 `gm-2` 的 Individual Workers Editor 权限。Worker 的生产绑定由 `wrangler.jsonc` 声明，管理员密码和邮箱保存在 Cloudflare Workers Secrets。

## Included Shape

- edit site code under `app/`
- `.openai/hosting.json` declares optional Sites D1 and R2 bindings
- `vite.config.ts` simulates declared bindings for local development
- `db/schema.ts` starts intentionally empty
- `examples/d1/` contains an optional D1 example surface
- `drizzle.config.ts` supports local migration generation when needed

## Workspace Auth Headers

OpenAI workspace sites can read the current user's email from
`oai-authenticated-user-email`.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs
optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send
  anonymous visitors through Sign in with ChatGPT.
- Use `chatGPTSignInPath(returnTo)` and `chatGPTSignOutPath(returnTo)` for
  browser links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in
  or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because
  they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the
OAuth cookies, and identity header injection. Do not implement app routes for
those reserved paths. Routes that do not import and call the helper remain
anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the
Sites hosting platform's access policy controls for workspace-wide restrictions,
or enforce explicit server-side membership or allowlist checks.

### Writing studio owner allowlist

The writing studio and every `/api/admin/*` route require the signed-in email to
appear in the production `ADMIN_EMAILS` environment variable. Use a
comma-separated list; for a single-owner blog, set only the owner's email:

```text
ADMIN_EMAILS=you@example.com
```

Production access fails closed when this variable is absent. Local development
continues to use the built-in development identity.

Use SIWC for account pages, user-specific dashboards, saved records, and write
actions tied to the current ChatGPT user. Leave public content anonymous.

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the vinext build output
- `npm test`: build the starter and verify its rendered loading skeleton
- `npm run db:generate`: generate Drizzle migrations after schema changes

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Drizzle D1 Guide](https://orm.drizzle.team/docs/get-started/d1-new)
