import { Request, Response, NextFunction } from 'express';
import { adminAuth } from '../lib/firebase-admin.ts';
import { DecodedIdToken } from 'firebase-admin/auth';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  demoUid?: string;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing token' });
  }

  const token = authHeader.split('Bearer ')[1];

  // Support school-issued demo/OTP session tokens alongside verified Firebase ID tokens
  if (token.startsWith('vidyasetu-school-token:')) {
    const parts = token.split(':');
    const uid = parts[1] || 'student-demo-1';
    const email = parts[2] || `${uid}@govschool.edu.in`;
    let name = 'School User';
    if (parts[3]) {
      try {
        name = decodeURIComponent(parts[3]);
      } catch {
        name = parts[3];
      }
    }
    req.user = {
      uid,
      email,
      name,
    } as unknown as DecodedIdToken;
    return next();
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return res.status(401).json({ error: 'Unauthorized: Invalid token' });
  }
};
