import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.join(__dirname, 'dist');
const indexPath = path.join(distPath, 'index.html');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use(express.static(distPath));

app.get('*', (_req, res) => {
  if (!fs.existsSync(indexPath)) {
    res.status(500).send('Application build not found. Run npm run build first.');
    return;
  }
  res.sendFile(indexPath);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Likav server listening on http://0.0.0.0:${port}`);
});
