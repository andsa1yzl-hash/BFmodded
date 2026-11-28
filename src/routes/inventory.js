import { Router } from 'express';
import { getInventory, removeInventoryItem, addBalance } from '../store.js';

export const inventoryRouter = Router();

inventoryRouter.get('/', (req, res) => {
  res.json(getInventory(req.userId));
});

inventoryRouter.post('/:id/sell', (req, res) => {
  const item = removeInventoryItem(req.userId, req.params.id);
  if (!item) return res.status(404).json({ error: 'Item not found' });
  const newBalance = addBalance(req.userId, item.price);
  res.json({ sold: item, newBalance });
});
