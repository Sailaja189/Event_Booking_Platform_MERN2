import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import env from '../config/env.js';

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, env.jwtSecret, { expiresIn: env.jwtExpire });
};

export const verifyToken = (token) => {
  return jwt.verify(token, env.jwtSecret);
};

export const generateRandomToken = () => {
  return crypto.randomBytes(32).toString('hex');
};
