# Setu Legal Metrology Dashboard

A static front-end prototype for exploring a legal-metrology dashboard interface. It includes mock inspection records, admin and inspector views, charts, CSV export, and a QR-scanner interface.

## Run locally

Open `index.html` in a modern browser, or start a local server from the repository root:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

Camera/scanner features may require localhost or HTTPS and browser camera permission.

## Important: prototype only

This repository is a browser-only demonstration, **not a secure or production-ready inspection system**.

- Demo login values are embedded in the client-side HTML/JavaScript and can be read by anyone who can access the source.
- The dashboard uses mock, in-memory records; it has no backend, durable database, or server-side authorization.
- Hiding screens behind the demo login does not protect data or enforce roles.
- Do not enter real credentials, personal information, inspection records, or confidential government data.

A production implementation would need server-side authentication and role authorization, persistent storage, input validation, audit logging, and managed secrets. The current static prototype does not provide those controls.

## External browser assets

The page loads Tailwind CSS, html5-qrcode, Chart.js, and Google Fonts from public CDNs.

## Quality status

The repository includes a Node.js unit suite for HTML escaping (`node --test tests/escape-html.test.js`), run by GitHub Actions on relevant changes. The dashboard remains a browser-only prototype with mock data and no server-side authentication or persistence.
