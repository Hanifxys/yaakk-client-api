# yaakk-client-api

Customized, modernized, and security-hardened fork of [Yaak](https://github.com/mountain-loop/yaak) API Client.

## What's Changed
- **Modern UI ("Yaak Obsidian" & "Yaak Porcelain")**
  - Deep obsidian layered dark palette with luminous violet/cyan accents and hairline borders (`packages/theme/src/defaultThemes.ts`)
  - Refined transitions, frosted-glass overlays, slim custom scrollbars, crisp focus rings, and antialiased rendering (`apps/yaak-client/main.css`)
  - Multi-layered modern elevation shadows (`packages/tailwind-config/index.css`)
- **Security Hardening**
  - Strict Content Security Policy (CSP) enabled in Tauri (`crates-tauri/yaak-app-client/tauri.conf.json`)
  - Cleaned duplicate Tauri permissions (`crates-tauri/yaak-app-client/capabilities/default.json`)
  - Hardened `.gitignore` blocking `.env*`, `*.bru`, `*.key`, `*.pem`, `cookies.json`, and local Bruno/Yaak exports
  - Zero secret leakage over MCP (`crates/yaak-mcp` only exposes variable names, never values)
- **GitHub Actions Auto-Update Build (`.exe`)**
  - Workflow: `.github/workflows/build-yaakk-windows.yml`
  - Updater endpoint: `https://github.com/Hanifxys/yaakk-client-api/releases/latest/download/latest.json`
  - Builds Windows NSIS `.exe` installer and publishes `latest.json` for automatic in-app updates (add `TAURI_SIGNING_PRIVATE_KEY` & `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` repo secrets for signed auto-updates)
- **MCP & Git Integration**
  - Built-in Git sync (`crates/yaak-git`)
  - Built-in MCP server (`yaak mcp` / `yaak mcp --http` from `crates/yaak-mcp`)
  - Verification helper: `scripts/setup-mcp-git.ps1`
- **Bruno → Yaak Export Script**
  - Run `node scripts/export-bruno-to-yaak.mjs` to export all local Bruno OpenCollection (`.yml`) and `.bru` collections, folders, requests, environments, and secrets into a local Yaak Export v4 JSON file inside `%APPDATA%\app.yaak.desktop\bruno-import\yaak-bruno-export.json` (strictly outside git).
