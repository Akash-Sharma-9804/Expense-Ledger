import jwt from 'jsonwebtoken';
import { AUTH_COOKIE } from './authConstants';

const JWT_SECRET = process.env.JWT_SECRET;
export { AUTH_COOKIE };

export function signToken(payload) {
  if (!JWT_SECRET) throw new Error('JWT_SECRET is not set in your environment variables.');
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' });
}

export function verifyToken(token) {
  if (!JWT_SECRET) throw new Error('JWT_SECRET is not set in your environment variables.');
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}
