# Video Speed Reader v1

## Build
- Replace the placeholder home page with a responsive dark landing page using the supplied Chinese and English copy, exactly three feature cards, a sign-in header action, subtle motion, and the 2026 footer.
- Enable Lovable Cloud email authentication with immediate sign-in after registration for this v1; use only the built-in user account, with no profiles, videos, or other custom tables.
- Add public sign-up and sign-in pages with clear validation, loading, error, and password-recovery states.
- Add a protected `/app` dashboard showing the signed-in email, the supplied coming-soon message, and working sign-out.
- Make header actions reflect the current session and preserve access to the public landing page.

## Design and technical notes
- Establish the near-black and violet design system in `src/styles.css`; use Inter through a root font stylesheet link and semantic color tokens throughout.
- Follow TanStack Start routing and the integration-managed authenticated layout; add unique page metadata for every public content route.
- Verify sign-up, sign-in, protected dashboard access, and sign-out in the browser, then run the relevant tests and check the preview build log.
