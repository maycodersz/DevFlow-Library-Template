# DevFlow Library
Public reusable starter for a user's independent private release catalog. React / Next.js App Router / TypeScript / Tailwind. Apache-2.0 starter; only add assets you are authorized to retain and redistribute. The initial samples are original and non-confidential.

## Setup
1. Keep the upstream template public and enable GitHub template mode in its Settings. Use it to generate a separate private repository for your actual releases. Never commit private materials to the public upstream or fork. Public history cannot be made confidential retroactively.
2. Use Node 22. Run `npm install` and commit the resulting lockfile after verifying dependency audits. Copy .env.example to .env.local; set DEVFLOW_USER and a unique random DEVFLOW_PASSWORD of at least 20 characters (use a password manager). Never commit credentials.
3. Run `npm run dev`. Open localhost:3000. HTTP Basic auth covers all routes, including previews, archives and static bundles. Missing credentials fail closed. Use HTTPS on any remote host; this is single shared credential protection, not per-user identity. Rotate credentials to revoke access. For production teams use identity-aware gateway/SSO and verify origin cannot bypass it. Do not expose confidential entries until independent negative tests pass.
4. Run npm test, npm run build, npx playwright install chromium, npm run test:e2e. CI also runs checks. No production deployment is configured. A protected preview may use DEVFLOW_PUBLIC_SAMPLE=1 solely for the original synthetic fixtures; the mode rejects any changed catalog and is never suitable for private releases.

## Publish a release
After explicit review approval in the separate recreation repo, pin its exact source commit, check all code and asset licenses, and export an independently built self-contained demo HTML and final archives. Do not reference recreation URLs, branches, temporary Vercel previews or remote scripts. Put them in catalog/releases/<slug>/<version>/ alongside prompt.txt and optional captured PNG/WebP fallback screenshots. Generate SHA-256 with Node crypto or sha256sum; enter the exact filenames and hashes in catalog/manifest.json, prepend versions newest first, and record dependencies, license, date, sourceCommit, notes and screenshot assets. Never replace released version bytes; add a new version. Demo scripts run in opaque-origin sandbox frames with no network or form submissions. Bundle CSS and JS inline and media as data URLs. Build GPU demos in their own separate build environment; export single HTML with inlined bundles and use a verified screenshot fallback when unsupported. Declare controls, presets, optional thumbnail, sourceFiles, cli and agentPrompts on each version. Controls use devflow-config postMessage with a config object; each demo must implement its own adapter. Optional thumbnails are local MP4, PNG or WebP. Only show a screenshot fallback when a real captured screenshot is bundled. Bookmarks and integration preference are local to the browser. The overlay supports directly opened routes and gallery-preserving navigation. Validate artifacts and test a clean library build with the recreation host unavailable. Commit release via PR and verify build, downloads, protection and checksums before merging. No release entry is considered accepted solely because CI exists.

## Hosting
Use a separate protected Vercel preview project only after authorization. Configure secret environment variables, enable Vercel deployment protection and validate unauthenticated page, API, bundle and ZIP requests. Verify exact Git SHA. Keep production aliases separate. Do not use public static hosting. Shared Basic auth is a second gate, not a substitute for deployment protection. Sample demos contain only synthetic data. No 21st.dev assets or source copied.

## DevFlow plugin integration
See [integration contract](docs/devflow-integration.md). The public template contains only original examples; never bind it as a user's permanent destination. The plugin must create or bind a separate private library, verify repository identity and access, and obtain approval before publishing any release. Use `npm run validate` before publication and verify the exact deployed commit and archive bytes. 

For upstream template creation, use GitHub's **Use this template** once the repository owner enables Template repository in Settings. A private copy made from the starter may also be created manually without forking. The sample-only preview setting is intentionally unavailable for modified catalogs. Do not enable it in private instances.

## Typography
The application uses locally bundled Geist Sans and Geist Mono (SIL Open Font License 1.1, https://github.com/vercel/geist-font). The public starter retains its Apache-2.0 code license; font software is distributed under its own license through the geist npm dependency. Demo documents retain their own typography and immutable release hashes.


## v0.3.0
Individual component previews with compact scoped controls, demonstrated by Studio board v1.1.0. Original workspace ZIP unchanged. See the integration contract for componentDemo/components and archive provenance.
