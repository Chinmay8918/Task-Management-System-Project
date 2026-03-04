// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";

// dotenv.config();

// const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;
// const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET!;
// // console.log("ACCESS_SECRET", ACCESS_SECRET);
// // console.log("REFRESH_SECRET", REFRESH_SECRET);
// export const generateAccessToken = (payload: any) => {
//   return jwt.sign(payload, ACCESS_SECRET, {
//     expiresIn: "15m",
//   });
// };

// export const generateRefreshToken = (payload: any) => {
//   return jwt.sign(payload, REFRESH_SECRET, {
//     expiresIn: "7d",
//   });
// };

// export const verifyAccessToken = (token: string) => {
//   return jwt.verify(token, ACCESS_SECRET);
// };

// export const verifyRefreshToken = (token: string) => {
//   return jwt.verify(token, REFRESH_SECRET);
// };

import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET!;
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET!;

/* =====================================================
   TOKEN PAYLOAD TYPE
===================================================== */

export interface IAccessTokenPayload {
  _id: string;
  name: string;
  role?: string;
}

/* =====================================================
   GENERATE ACCESS TOKEN
===================================================== */

export const generateAccessToken = (payload: IAccessTokenPayload): string => {
  return jwt.sign(payload, ACCESS_SECRET, {
    expiresIn: "15m",
  });
};

/* =====================================================
   GENERATE REFRESH TOKEN
===================================================== */

export const generateRefreshToken = (payload: IAccessTokenPayload): string => {
  return jwt.sign(payload, REFRESH_SECRET, {
    expiresIn: "7d",
  });
};

/* =====================================================
   VERIFY ACCESS TOKEN
===================================================== */

export const verifyAccessToken = (token: string): IAccessTokenPayload => {
  const decoded = jwt.verify(token, ACCESS_SECRET);

  if (typeof decoded === "string") {
    throw new Error("Invalid access token payload");
  }

  return decoded as IAccessTokenPayload;
};

/* =====================================================
   VERIFY REFRESH TOKEN
===================================================== */

export const verifyRefreshToken = (token: string): IAccessTokenPayload => {
  const decoded = jwt.verify(token, REFRESH_SECRET);

  if (typeof decoded === "string") {
    throw new Error("Invalid refresh token payload");
  }

  return decoded as IAccessTokenPayload;
};
