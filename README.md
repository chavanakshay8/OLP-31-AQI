# OLP_AQI-31F

## Local proxy setup

The front‑end page (`index.html`) cannot directly fetch the data.gov.in API because the
remote service does not send CORS headers. A small proxy server fetches the data on
behalf of the browser and adds the appropriate headers.

1. **Install dependencies** (from the project root):
   ```sh
   npm install express cors node-fetch@2
   ```
2. **Start the server**:
   ```sh
   node server.js
   ```
   It listens on port `3000` by default.
3. Keep the server running while you open `index.html`. You can simply browse to
   `http://localhost:3000/` now because the proxy serves the static files, or continue
   using your existing live‑server on a different port if you prefer.

The front‑end now uses `http://localhost:3000/api/external` instead of calling
data.gov.in directly. You may adjust the path or port as needed.

---
