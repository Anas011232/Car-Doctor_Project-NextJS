import dbConnect from "@/lib/dbConnect";



export default async function handler(req, res) {
  const users = await dbConnect("users");

  const token = req.cookies?.refreshToken;

  if (token) {
    await users.updateOne(
      { refreshToken: token },
      { $unset: { refreshToken: "" } }
    );
  }

  res.setHeader(
    "Set-Cookie",
    "refreshToken=; HttpOnly; Path=/api/auth/refresh; Max-Age=0"
  );

  res.json({ message: "Logged out" });
}