import express from 'express';
import { casesRouter } from './routes/cases.js';
import { inventoryRouter } from './routes/inventory.js';
import { upgradeRouter } from './routes/upgrade.js';
import { userMiddleware } from './utils/user.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/cases', userMiddleware, casesRouter);
app.use('/api/inventory', userMiddleware, inventoryRouter);
app.use('/api/upgrade', userMiddleware, upgradeRouter);

app.listen(port, () => console.log(`Server on :${port}`));
