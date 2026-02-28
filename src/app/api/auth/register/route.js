// app/api/auth/register/route.js
import dbConnect from "@/lib/dbConnect";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const body = await req.json();
        const { name, email, password } = body;

        if (!name || !email || !password) {
            return NextResponse.json({ message: "Missing fields" }, { status: 400 });
        }

        const users = await dbConnect("users");

        const existing = await users.findOne({ email });
        if (existing) {
            return NextResponse.json({ message: "Email already exists" }, { status: 400 });
        }

        const hashed = await bcrypt.hash(password, 10);
        await users.insertOne({ name, email, password: hashed, createdAt: new Date() });

        return NextResponse.json({ message: "User registered" }, { status: 201 });
    } catch (error) {
        console.error("DB Error:", error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}