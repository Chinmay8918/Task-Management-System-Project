import { Request, Response, NextFunction } from "express";
import { verifyAccessToken, IAccessTokenPayload } from "../service/authService/auth.service";

/* =====================================================
   Extend Express Request Type
===================================================== */

declare global {
  namespace Express {
    interface Request {
      user?: IAccessTokenPayload;
    }
  }
}

/* =====================================================
   AUTH MIDDLEWARE
===================================================== */

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized - No token",
      });
    }

    const decoded = verifyAccessToken(token);

    // Attach user to request
    req.user = decoded;

    next();
  } catch {
    return res.status(401).json({
      message: "Unauthorized - Invalid token",
    });
  }
};

