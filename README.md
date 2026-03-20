# Cloudflare Bingo Site

Dieses Verzeichnis ist fuer eine externe kostenlose Cloudflare-Pages-Seite gedacht.

## Struktur

- `public/index.html`
  Normale Bingo-Webseite mit Board, Ranking und letzter Claim-Liste
- `public/overlay.html`
  OBS-freundliches Overlay
- `functions/api/state.ts`
  Pages Function zum Speichern und Ausliefern des aktuellen Bingo-Status

## Was du in Cloudflare brauchst

1. Ein Cloudflare Pages Projekt
2. Eine KV Namespace Bindung mit dem Namen `BINGO_STATE`
3. Eine Umgebungsvariable oder Secret mit dem Namen `BINGO_SYNC_TOKEN`

## Plugin Config

In der `config.yml` vom Plugin:

```yml
bingo:
  cloudflare:
    enabled: true
    endpoint: "https://DEIN-PROJEKT.pages.dev/api/state"
    token: "DEIN_GEHEIMER_TOKEN"
```

## Ablauf

- Das Plugin sendet den aktuellen Bingo-Stand per POST an `/api/state`
- Cloudflare speichert den JSON-Stand in KV
- `index.html` und `overlay.html` lesen live von `/api/state`

## Wichtige URLs

- Website: `https://DEIN-PROJEKT.pages.dev/`
- OBS Overlay: `https://DEIN-PROJEKT.pages.dev/overlay.html`
