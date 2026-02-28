import { verifyToken } from "../lib/jwt";


export async function authMiddleware(req) {
  try {
    // Frontend বা API থেকে token header পাঠাবে
    const authHeader = req.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return { authorized: false, message: "No token provided" };
    }

    const token = authHeader.split(" ")[1];

    // verify token
    const decoded = verifyToken(token, process.env.ACCESS_TOKEN_SECRET);

    return { authorized: true, userId: decoded.id };

  } catch (err) {
    return { authorized: false, message: "Invalid token" };
  }
}