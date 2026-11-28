import { ensureUser } from '../store.js';

export function userMiddleware(req, res, next) {
  const userId = req.header('X-User-Id') || req.query.userId;
  if (!userId) {
    return res.status(400).json({ error: 'X-User-Id header is required' });
  }
  req.userId = String(userId);
  ensureUser(req.userId);
  next();
}
