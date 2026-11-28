// CleanFlow server: static frontend + orders API with JSON-file storage.
// Dependencies: express only. Data lives in data/orders.json (set DATA_DIR to move it).
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4175);
const DIST = path.join(__dirname, 'dist');
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB = path.join(DATA_DIR, 'orders.json');
const PROOF_DIR = path.join(DATA_DIR, 'proofs');

const MAX_JSON = 2 * 1024 * 1024;      // order payloads
const MAX_IMAGE = 6 * 1024 * 1024;     // payment proof screenshots

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(PROOF_DIR, { recursive: true });

function readOrders() {
  try {
    const parsed = JSON.parse(fs.readFileSync(DB, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

let orders = readOrders();
let writeTimer = null;
function writeOrders() {
  // Debounced write: bursts of updates become one fs write.
  clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
    try {
      const tmp = DB + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(orders));
      fs.renameSync(tmp, DB);
    } catch (err) {
      console.error('db write failed', err);
    }
  }, 150);
}

const app = express();
app.disable('x-powered-by');

// Body parsers for the API only: JSON payloads and raw base64 data URLs
// (payment screenshots) sent as text/plain.
app.use('/api', express.text({ type: '*/*', limit: MAX_IMAGE }));
app.use('/api', express.json({ limit: MAX_JSON }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.get('/api/orders', (_req, res) => {
  res.json(orders);
});

app.get('/api/orders/:id', (req, res) => {
  const o = orders.find((x) => x.id === req.params.id);
  if (!o) return res.status(404).json({ error: 'not found' });
  res.json(o);
});

app.post('/api/orders', (req, res) => {
  req.body = req.body || {};
  const id = String(req.body.id || '');
  if (!/^CF-\d{6}-\d{4,6}$/.test(id)) return res.status(400).json({ error: 'bad id' });
  if (typeof req.body.price !== 'number' || !req.body.address) {
    return res.status(400).json({ error: 'bad order' });
  }
  if (orders.some((o) => o.id === id)) return res.status(409).json({ error: 'exists' });
  const order = { ...req.body, id, createdAt: Date.now(), status: 'requested' };
  orders.unshift(order);
  writeOrders();
  res.json(order);
});

app.patch('/api/orders/:id', (req, res) => {
  const idx = orders.findIndex((o) => o.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: 'not found' });
  const p = req.body || {};
  delete p.id;
  delete p.createdAt;
  // Proof images arrive as base64 data URLs; store them as files, keep the URL.
  if (p.proof && typeof p.proof.image === 'string' && p.proof.image.startsWith('data:')) {
    const m = p.proof.image.match(/^data:image\/(png|jpe?g|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (!m || m[2].length * 0.75 > MAX_IMAGE) {
      p.proof = { ...p.proof };
      delete p.proof.image; // oversized or unknown type — keep the rest of the proof
    } else {
      const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
      const name = `${req.params.id}-${Date.now()}.${ext}`.replace(/[^A-Za-z0-9.\-]/g, '_');
      try {
        fs.writeFileSync(path.join(PROOF_DIR, name), Buffer.from(m[2], 'base64'));
        p.proof = { ...p.proof, image: `/proofs/${name}` };
      } catch (err) {
        console.error('proof write failed', err);
        p.proof = { ...p.proof };
        delete p.proof.image;
      }
    }
  }
  orders[idx] = { ...orders[idx], ...p };
  writeOrders();
  res.json(orders[idx]);
});

app.use(express.static(DIST, { extensions: ['html'] }));
app.use('/proofs', express.static(PROOF_DIR));

app.get('*', (_req, res) => res.sendFile(path.join(DIST, 'index.html')));

app.listen(PORT, () => {
  console.log(`CleanFlow server: http://localhost:${PORT} (data: ${DATA_DIR})`);
});
