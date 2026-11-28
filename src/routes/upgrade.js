import { Router } from 'express';
import { performUpgrade } from '../services/upgrade.js';

export const upgradeRouter = Router();

upgradeRouter.post('/', (req, res) => {
  try {
    const result = performUpgrade(req.userId, req.body || {});
    if (!result.ok) return res.status(400).json(result);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
