# Architecture

## Repository boundaries

```text
accessibility-baseline-repository-audit/
├── client/                 # React + Vite browser application
│   ├── src/                # UI, styles and entry point
│   └── index.html          # Document shell and root language
├── server/                 # Node HTTP API boundary
│   └── src/                # Routes and server bootstrap
├── docs/                   # Audit, decisions, setup and evidence
├── tests/                  # Browser-level accessibility checks
├── scripts/                # Lighthouse / quality automation
├── screenshots/            # Human-captured audit evidence
├── package.json            # Workspace orchestration
└── .lighthouserc.json       # Lighthouse CI configuration
```

## Dependency direction

- `client` owns presentation, form state and user interaction.
- `server` owns future API endpoints and integration with an authorised shipment service.
- `docs` records decisions and audit evidence; it is not runtime code.
- `tests` validates the client from the outside.
- The client must not call a third-party shipment service directly if credentials or privileged access are required; route that through the server.

## First vertical slice

A user enters a shipment identifier, submits the form and receives an accessible status message. The current implementation intentionally returns a demo-only explanation. Real shipment lookup requires an authorised API and must not be simulated as live data.

## Architecture decisions

- **React + Vite:** small, fast client starter.
- **Node HTTP server:** minimal backend boundary without committing to an unrequested framework.
- **Playwright + axe-core:** repeatable browser checks for detectable accessibility violations.
- **Lighthouse CI:** repeatable performance and accessibility audits.
- **Workspace monorepo:** one root install and consistent scripts.
