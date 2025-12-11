import { Edge, Station } from '../models/Metro.js';
export async function buildAdjacency() {
    const edges = await Edge.find({}).lean();
    const adj = {};
    for (const e of edges) {
        const from = e.from.toString();
        const to = e.to.toString();
        adj[from] || (adj[from] = []);
        adj[from].push({ to, time: e.time, distance: e.distance, line: e.line, penalty: e.interchangePenalty || 0 });
    }
    return adj;
}
export async function shortestPath(startId, endId, optimize = 'time') {
    const adj = await buildAdjacency();
    const stations = await Station.find({ _id: { $in: [startId, endId] } }).lean();
    if (stations.length < 2)
        throw new Error('Invalid start/end station');
    // Dijkstra with option to penalize interchanges (approximation)
    const dist = {};
    const prev = {};
    const edgeTime = {};
    const prevLine = {};
    const Q = new Set(Object.keys(adj));
    // Include isolated nodes
    for (const id of [startId, endId])
        Q.add(id);
    for (const id of Q)
        dist[id] = Infinity;
    dist[startId] = 0;
    prev[startId] = null;
    prevLine[startId] = null;
    function getWeight(curr, n) {
        if (optimize === 'time')
            return n.time + (prevLine[curr] && prevLine[curr] !== n.line ? n.penalty : 0);
        // optimize interchanges: heavy penalty on line change
        const interchangeCost = prevLine[curr] && prevLine[curr] !== n.line ? 5 : 0;
        return 1 + interchangeCost; // hop count + penalty
    }
    while (Q.size) {
        let u = null;
        let best = Infinity;
        for (const id of Q) {
            if (dist[id] < best) {
                best = dist[id];
                u = id;
            }
        }
        if (u === null)
            break;
        Q.delete(u);
        if (u === endId)
            break;
        const neighbors = adj[u] || [];
        for (const n of neighbors) {
            const alt = dist[u] + getWeight(u, n);
            if (alt < (dist[n.to] ?? Infinity)) {
                dist[n.to] = alt;
                prev[n.to] = { id: u, line: n.line };
                prevLine[n.to] = n.line;
                edgeTime[n.to] = { time: n.time, distance: n.distance };
                Q.add(n.to);
            }
        }
    }
    // reconstruct
    const route = [];
    let curr = endId;
    let totalTime = 0;
    let totalDistance = 0;
    while (curr && curr !== startId) {
        const p = prev[curr];
        if (!p)
            break;
        const et = edgeTime[curr];
        route.push({ stationId: curr, line: p.line, time: et.time, distance: et.distance });
        totalTime += et.time;
        totalDistance += et.distance;
        curr = p.id;
    }
    route.push({ stationId: startId, line: route[route.length - 1]?.line || '', time: 0, distance: 0 });
    route.reverse();
    return { route, totalTime, totalDistance };
}
