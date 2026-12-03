<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Scorecard contact capture uses a validated public server function with insert-only database access; results unlock only after storage succeeds, and owner email failures never discard saved submissions.
- Derive the sitemap from router staticData.sitemap decisions; include public content only and omit lastmod without authoritative page-specific timestamps so new routes cannot silently leak internal pages.
