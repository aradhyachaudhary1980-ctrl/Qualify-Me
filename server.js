import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PORT = process.env.API_PORT || 3001;
const DB_PATH = path.join(path.dirname(fileURLToPath(import.meta.url)), 'db.json');

async function readDb() {
  return JSON.parse(await readFile(DB_PATH, 'utf8'));
}
async function writeDb(data) {
  await writeFile(DB_PATH, JSON.stringify(data, null, 2));
}
function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' });
  res.end(JSON.stringify(data));
}

http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (!req.url.startsWith('/api/scholarships')) return send(res, 404, { message: 'Route not found' });
  try {
    const idPart = req.url.split('/')[3];
    const db = await readDb();
    if (req.method === 'GET') return send(res, 200, idPart ? (db.scholarships.find(x => String(x.id) === idPart) || null) : db.scholarships);
    let body = '';
    for await (const chunk of req) body += chunk;
    const payload = body ? JSON.parse(body) : {};

    if (req.method === 'POST') {
      const item = { ...payload, id: Date.now() };
      db.scholarships.push(item);
      await writeDb(db);
      return send(res, 201, item);
    }
    const index = db.scholarships.findIndex(x => String(x.id) === idPart);
    if (index < 0) return send(res, 404, { message: 'Scholarship not found' });
    if (req.method === 'PATCH') {
      db.scholarships[index] = { ...db.scholarships[index], ...payload };
      await writeDb(db);
      return send(res, 200, db.scholarships[index]);
    }
    if (req.method === 'DELETE') {
      const [deleted] = db.scholarships.splice(index, 1);
      await writeDb(db);
      return send(res, 200, deleted);
    }
    return send(res, 405, { message: 'Method not allowed' });
  } catch (error) {
    console.error(error);
    return send(res, 500, { message: 'API server error' });
  }
}).listen(PORT, () => console.log(`QualifyMe API running at http://localhost:${PORT}/api/scholarships`));
