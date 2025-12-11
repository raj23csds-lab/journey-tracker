import { Request, Response } from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

function sign(id: string) {
  return jwt.sign({ id }, process.env.JWT_SECRET as string, { expiresIn: '7d' });
}

export async function register(req: Request, res: Response) {
  const { email, name, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: 'Email already in use' });
  const user = await User.create({ email, name, password });
  const token = sign(user.id);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await user.comparePassword(password);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = sign(user.id);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
}
