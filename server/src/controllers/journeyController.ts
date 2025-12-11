import { Request, Response } from 'express';
import { Station } from '../models/Metro.js';
import Journey from '../models/Journey.js';
import { shortestPath } from '../utils/graph.js';
import { calculateFare } from '../utils/fare.js';
import { AuthRequest } from '../middleware/auth.js';

export async function computeJourney(req: Request, res: Response) {
  const { fromId, toId, optimize } = req.body as { fromId: string; toId: string; optimize: 'time' | 'interchanges' };
  if (!fromId || !toId) return res.status(400).json({ error: 'fromId and toId required' });

  const { route, totalTime, totalDistance } = await shortestPath(fromId, toId, optimize || 'time');
  const fare = calculateFare(totalDistance);
  const stationMap = new Map((await Station.find({ _id: { $in: route.map(r => r.stationId) } }).lean()).map(s => [s._id.toString(), s]));

  const payload = {
    fromStation: fromId,
    toStation: toId,
    optimizedFor: optimize || 'time',
    route: route.map(r => ({ station: r.stationId, line: r.line, time: r.time, distance: r.distance })),
    totalTime,
    totalDistance,
    totalFare: fare,
  };

  const userId = (req as AuthRequest).user?.id || null;
  const saved = await Journey.create({ ...payload, user: userId });

  res.json({
    journey: saved,
    routeReadable: route.map(r => ({ station: stationMap.get(r.stationId)?.name, line: r.line, time: r.time, distance: r.distance })),
    totalTime,
    totalDistance,
    fare,
  });
}

export async function myJourneys(req: AuthRequest, res: Response) {
  const uid = req.user!.id;
  const js = await Journey.find({ user: uid }).populate('fromStation toStation route.station');
  res.json(js);
}
