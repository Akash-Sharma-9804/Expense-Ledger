import { cookies } from 'next/headers';
import { AUTH_COOKIE, verifyToken } from './auth';

/** Returns { id, name, email } for the logged-in user, or null. Use inside route handlers. */
export function getCurrentUser() {
  const token = cookies().get(AUTH_COOKIE)?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload?.id) return null;
  return payload;
}
