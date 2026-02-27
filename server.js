// Simple Express proxy for data.gov.in API
// Run: npm install express cors node-fetch@2
// then: node server.js

const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors()); // allow all origins (adjust if you need restriction)

// serve static files from this directory so the same server can host index.html/etc
app.use(express.static(__dirname));

// real data.gov.in URL (keep key/filter here so client never sees it)
const REAL_URL = 'https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69?api-key=579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b&format=json&filters[city]=Mumbai';

app.get('/api/external', async (req, res) => {
  try {
    const r = await fetch(REAL_URL);
    const data = await r.json();
    res.json(data);
  } catch (err) {
    console.error('proxy error', err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 80;
// bind to 0.0.0.0 so the server accepts connections from other machines on the LAN
app.listen(PORT, '0.0.0.0', () => console.log(`Proxy server listening on http://0.0.0.0:${PORT}`));
