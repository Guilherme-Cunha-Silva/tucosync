<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Editable site content (checkout links, plans, FAQ, contact, demo video) lives in `src/config/site.ts`; sections in `src/components/landing/` read from it. Why: the owner swaps links and prices without touching layout.
- Single dark theme defined in `:root` of `src/styles.css` (no `.dark` block). Why: the brand is dark-only.
- Scroll reveals use the CSS-only `.reveal` class (scroll timeline), not JS observers. Why: content stays visible without JS and during SSR.
- The annual plan price is derived in `src/config/site.ts` from the monthly price times the billed months, never typed separately. Why: prices on cards and in the FAQ stay consistent when the owner changes the monthly value.
- The free-trial length is `site.trialDays` in `src/config/site.ts`; the support lines beside buttons, pricing copy and FAQ interpolate it; button labels stay "Testar grátis" without the number. Why: one edit changes the trial everywhere.
- The purchase confirmation page is `src/routes/obrigado.tsx`; fetching and retrying the license key, plan names and expiry formatting live in `src/lib/license.ts`. Why: the retry rule is tested without rendering the page.
- The `success` (emerald) token is only for success confirmations; violet stays the single accent everywhere else. Why: owner's choice for the purchase page.
- Sitemap URLs are derived from explicit `staticData.sitemap` decisions through `src/lib/sitemap.ts`; purchase confirmation is excluded. Why: new routes must declare discoverability without exposing checkout pages.
- Homepage search metadata and introductory copy live in `site.home`; the homepage alone sets its self-referencing canonical and og:url. Why: search descriptions stay aligned with the visible product without leaking the homepage URL to other pages.
