import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Station, Edge } from '../models/Metro.js';

dotenv.config();

async function run() {
  const uri = process.env.MONGO_URI as string;
  if (!uri) throw new Error('MONGO_URI missing');
  await mongoose.connect(uri);

  await Station.deleteMany({});
  await Edge.deleteMany({});

  // Minimal sample network (Line Red: A-B-C, Line Blue: C-D-E) with interchange at C
  // Sample coordinates (fictional). Replace with real station coords for production.
  const redA = await Station.create({ name: 'Alpha', code: 'A', line: 'Red', lat: 12.9716, lng: 77.5946 });
  const redB = await Station.create({ name: 'Bravo', code: 'B', line: 'Red', lat: 12.9750, lng: 77.6000 });
  const redC = await Station.create({ name: 'Central', code: 'C', line: 'Red', lat: 12.9800, lng: 77.6100 });
  const blueD = await Station.create({ name: 'Delta', code: 'D', line: 'Blue', lat: 12.9850, lng: 77.6200 });
  const blueE = await Station.create({ name: 'Echo', code: 'E', line: 'Blue', lat: 12.9900, lng: 77.6300 });

  const edges = [
    { from: redA._id, to: redB._id, time: 3, distance: 1.5, line: 'Red' },
    { from: redB._id, to: redC._id, time: 4, distance: 2, line: 'Red' },
    { from: redC._id, to: blueD._id, time: 5, distance: 2.5, line: 'Blue', interchangePenalty: 3 },
    { from: blueD._id, to: blueE._id, time: 4, distance: 2, line: 'Blue' },
  ];

  // undirected (add both directions)
  for (const e of edges) {
    await Edge.create(e);
    await Edge.create({ ...e, from: e.to, to: e.from });
  }

  console.log('Seed complete');
  await mongoose.disconnect();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
