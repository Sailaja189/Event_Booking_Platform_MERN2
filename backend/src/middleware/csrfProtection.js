import crypto from 'crypto';

const tokens = new Map();

export const generateCsrfToken = (req, res, next) => {
  const token = crypto.randomBytes(32).toString('hex');
  tokens.set(token, Date.now());
  req.csrfToken = token;
  res.setHeader('X-CSRF-Token', token);
  next();
};

export const verifyCsrfToken = (req, res, next) => {
  const token = req.headers['x-csrf-token'];
  
  if (!token || !tokens.has(token)) {
    return res.status(403).json({ message: 'Invalid CSRF token' });
  }

  const timestamp = tokens.get(token);
  if (Date.now() - timestamp > 3600000) {
    tokens.delete(token);
    return res.status(403).json({ message: 'CSRF token expired' });
  }

  next();
};
