import { Router } from 'express';
import { cases } from '../data/cases.js';
import { openCase, caseChances } from '../services/caseOpen.js';

export const casesRouter = Router();

casesRouter.get('/', (req, res) => {
  res.json(cases.map(c => ({ key: c.key, name: c.name, image: c.image, price: c.price })));
});

casesRouter.get('/:key', (req, res) => {
  const c = cases.find(x => x.key === req.params.key);
  if (!c) return res.status(404).json({ error: 'Case not found' });
  res.json({
    key: c.key, name: c.name, image: c.image, price: c.price,
    items: caseChances(c.key),
  });
});

casesRouter.post('/:key/open', (req, res) => {
  try {
    const result = openCase(req.userId, req.params.key);
    if (!result.ok) return res.status(400).json(result);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
