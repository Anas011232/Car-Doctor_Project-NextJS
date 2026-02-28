import dbConnect from "@/lib/dbConnect";
import { generateAccessToken, verifyToken } from "@/lib/jwt";



export default async function handler(req, res) {
  const cookies = req.cookies;
  const token = cookies.refreshToken;
  if (!token) return res.status(401).json({ message: "No token" });

  const users = await dbConnect("users");

  try {
    const decoded = verifyToken(token, process.env.REFRESH_TOKEN_SECRET);
    const user = await users.findOne({ _id: decoded.id, refreshToken: token });
    if (!user) throw new Error("Invalid token");

    const newAccessToken = generateAccessToken(user._id);
    res.json({ accessToken: newAccessToken });
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
}