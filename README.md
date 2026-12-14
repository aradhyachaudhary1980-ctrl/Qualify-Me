# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Scholarship API (local backend)

The project now uses a small REST API built with Node.js (no extra package required).

1. Open a terminal in the project folder and run `npm run server`.
2. Open a second terminal in the same folder and run `npm run dev`.
3. The API is available at `http://localhost:3001/api/scholarships`.

Available endpoints:
- `GET /api/scholarships` – list scholarships
- `POST /api/scholarships` – add a scholarship
- `PATCH /api/scholarships/:id` – update a scholarship
- `DELETE /api/scholarships/:id` – delete a scholarship

Scholarship records are stored in `db.json`. The frontend reads the API for the Home and Scholarships pages and uses the same API for Admin add/edit/delete. If the API server is stopped, the app falls back to browser localStorage so the interface remains usable. The included scholarship records are illustrative demo data, not verified live government listings.

To use a hosted API later, set `VITE_API_URL` in a `.env` file to its `/api/scholarships` endpoint, then restart Vite.
