import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { verifyToken } from "@/lib/jwt";
import { ObjectId } from "mongodb";


export async function GET(req) {

  const auth = req.headers.get("authorization");

  if (!auth) {
    return NextResponse.json({ message: "No token" }, { status: 401 });
  }

  const token = auth.split(" ")[1];

  const payload = verifyToken(token);

  if (!payload?.id) {
    return NextResponse.json({ message: "Invalid token" }, { status: 401 });
  }

  const users = await dbConnect("users");

  const user = await users.findOne({
    _id: new ObjectId(payload.id)   // ✅ এই লাইনটাই আসল fix
  });

  if (!user) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  return NextResponse.json({
    name: user.name,
    email: user.email
  });
}