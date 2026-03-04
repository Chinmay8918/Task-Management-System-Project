import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../../models/user.model";
import { RefreshToken } from "../../models/refreshtoken.model";

import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  verifyAccessToken,
} from "../../service/authService/auth.service";

/* =====================================================
   LOGIN CONTROLLER
===================================================== */

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // isActive logic
    if (user.isActive === true) {
      return res.status(403).json({
        message: "User is blocked. Contact admin.",
      });
    }

    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    //  Minimal JWT payload
    const payload = {
      _id: user._id.toString(),
      name: user.name,
      role: user.role,
      department: user.department,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Save refresh token
    await RefreshToken.create({
      token: refreshToken,
      userId: user._id,
    });

    // Secure cookies
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({ message: "Login successful" });
  } catch {
    return res.status(500).json({ message: "Server error" });
  }
};

/* =====================================================
   LOGOUT CONTROLLER
===================================================== */

export const logoutController = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
      await RefreshToken.updateOne({ token: refreshToken }, { revoked: true });
    }

    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");

    return res.json({ message: "Logged out successfully" });
  } catch {
    return res.status(500).json({ message: "Logout failed" });
  }
};

/* =====================================================
   REFRESH TOKEN CONTROLLER (Token Rotation)
===================================================== */

export const refreshTokenController = async (req: Request, res: Response) => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token required",
      });
    }

    const storedToken = await RefreshToken.findOne({
      token: refreshToken,
      revoked: false,
    });

    if (!storedToken) {
      return res.status(401).json({
        message: "Invalid refresh token",
      });
    }

    const decoded = verifyRefreshToken(refreshToken);

    const payload = {
      _id: decoded._id,
      name: decoded.name,
      role: decoded.role,
    };

    const newAccessToken = generateAccessToken(payload);
    const newRefreshToken = generateRefreshToken(payload);

    // Revoke old refresh token
    storedToken.revoked = true;
    storedToken.replacedByToken = newRefreshToken;
    await storedToken.save();

    // Save new refresh token
    await RefreshToken.create({
      token: newRefreshToken,
      userId: decoded._id, // ✅ fixed
    });

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      message: "Token rotated successfully",
    });
  } catch {
    return res.status(401).json({
      message: "Session expired",
    });
  }
};

/* =====================================================
   CHECK AUTH CONTROLLER
===================================================== */

export const CheckController = async (req: Request, res: Response) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const decoded = verifyAccessToken(accessToken);

    return res.json({
      _id: decoded._id,
      name: decoded.name,
      role: decoded.role,
    });
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }
};
