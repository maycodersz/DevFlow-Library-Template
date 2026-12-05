# DevFlow Library integration contract — v0.2.0

## Boundary and setup
The public starter is https://github.com/maycodersz/DevFlow-Library-Template (default branch main). It is not a release destination. The plugin must create or bind a separate user-owned private repository, confirm its owner/name, visibility, default branch and write permission, and retain the stable repository ID for the chat's binding. Never send private content to the upstream starter or a public fork. If GitHub cannot generate a private repository through the available connector, direct the user to GitHub's template creation UI and verify the new repository before proceeding. Do not silently fall back to public storage.

Bind a separate recreation repository for work in progress. Use separate Vercel projects for recreation and the library; verify team, project and protection settings. Configure application credentials through the host's secret settings, not Git. A modified library fails closed if credentials are missing. Use HTTPS and enable provider-level deployment protection. Shared Basic auth is a starter mechanism, not per-user identity. Do not set DEVFLOW_PUBLIC_SAMPLE on a private instance.

## Release handoff
1. Require explicit final review approval for a specific source commit and version. Confirm redistribution rights for code and assets.
2. Build/export a self-contained demo in its appropriate isolated environment. Bundle runtime assets, never recreation URLs or mutable branches. Use actual captured thumbnail/screenshot media where available. Supply exact ZIPs (skill/workspace) only when they exist.
3. Generate SHA-256 over every exact artifact. Add immutable files under catalog/releases/<slug>/<version>/; update catalog/manifest.json (schemaVersion 1). Entry: slug, title, type (component|skill|workspace), category, description, tags, stack, featured, versions. Version: version, date, sourceCommit, license, demo, prompt, screenshots, archives, dependencies, notes, configurable. Asset references contain file and sha256. Optional controls, presets, sourceFiles, thumbnail, cli, agentPrompts. Manifest files are relative to their release directory; do not use URLs. Maintain newest-first ordering. Do not overwrite a published version.
4. For configurable demos listen for {type:"devflow-config",config:{...}} messages from the parent and validate values. Demo sandbox has no network access. Use screenshot fallback for unsupported effects. Keep expensive renderers offscreen.
5. Commit atomically on a review branch in the permanent library repo and run npm test, npm run build and npm run test:e2e. Verify hosted preview routes, exact ZIP hashes, prompt, version, and anonymous denial. Compare the deployment commit to the approved library commit. Only merge after checks pass and approval is present.
6. Verify a fresh library instance works without the recreation repo or preview. Record permanent repo/commit, release version, hashes, deployment and verification status. Only then offer user-directed recreation cleanup links; never automatically delete recreation branches/projects/deployments.

## Stable route contract
- / — discovery and filters
- /item/<slug>?v=<version> — shareable selected release
- /api/release/<slug>/<version>/<file> — manifest-allowlisted integrity-checked asset; protected, private/no-store; ZIP attachment
- Missing or unlisted files return 404. Integrity errors fail closed.

## Completion gate
The plugin must not treat a successful commit, build or visual review alone as acceptance. Report any unverified access, archive, deployment or license check explicitly. The current V2 starter uses original examples; users must supply their own licensed releases. The plugin integration itself is not installed or updated by this contract.

## Component-level previews (v0.3.0)
For skills and workspaces with multiple independent components, provide components (unique id/title, optional controls, baseConfig, presets) and a hashed componentDemo HTML asset. Select via URL fragment; mount only that component. Use compact scoped controls, hide controls for nonconfigurable components, preserve independent state, copy and reset. Keep full workspace downloadable, not the default preview. Parent messages: {type:"devflow-config",componentId,config}; validate sender, ID, values. Optional native range sync: {type:"devflow-component-value",componentId,value}; validate active opaque iframe and bounds. Legacy previews remain compatible; page-level effects may retain minimal context. See Studio board v1.1.0 public sample.

## Archive provenance
Approved standalone Skill ZIP releases omit sourceCommit and supply provenance with kind archive, archiveSha256, approvalRef, approvedVersion, validationEvidence and rightsEvidence. Match the exact Skill ZIP; independently verify rights and evidence. Never fabricate commits or licenses.
