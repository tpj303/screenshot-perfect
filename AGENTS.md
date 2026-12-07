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

## App conventions
- This is a plain Vite + React SPA (no SSR) deployed as static files to Vercel. Keep reusable React components in PascalCase-named files, pages in `src/pages/`, and register every route in `src/App.tsx` (React Router). `vercel.json` rewrites all paths to `index.html` so deep links resolve client-side.
- Keep the single auth-state subscriber in the root-mounted AuthProvider and protect signed-in pages under the `RequireAuth` layout route in `src/App.tsx`.
- The backend is the project's own Supabase project (ref `jwtmsazjxuykfphwxsix`), not Lovable Cloud. The browser client in `src/integrations/supabase/client.ts` is created once and reads only `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` from `import.meta.env`.
- Use only Supabase Auth users until application data is requested, because this milestone needs no custom tables.
- Use semantic tokens from src/styles.css for all feature styling, because pages should share one cohesive design system.
