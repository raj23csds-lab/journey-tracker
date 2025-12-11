import jwt from 'jsonwebtoken';
export function requireAuth(req, res, next) {
    const header = req.headers.authorization;
    if (!header)
        return res.status(401).json({ error: 'No auth token' });
    const token = header.replace('Bearer ', '');
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: decoded.id };
        next();
    }
    catch (e) {
        return res.status(401).json({ error: 'Invalid token' });
    }
}
