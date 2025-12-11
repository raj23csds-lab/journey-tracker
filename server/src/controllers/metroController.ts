import { Request, Response } from 'express';
import { Station, Edge } from '../models/Metro.js';

export async function listStations(_req: Request, res: Response) {
  const stations = await Station.find({}).sort({ name: 1 });
  res.json(stations);
}

export async function searchStations(req: Request, res: Response) {
  const q = (req.query.q as string || '').trim();
  if (!q) return res.json([]);
  const stations = await Station.find({ name: new RegExp(q, 'i') }).limit(10);
  res.json(stations);
}

export async function listEdges(_req: Request, res: Response) {
  const edges = await Edge.find({}).populate('from to');
  res.json(edges);
}
