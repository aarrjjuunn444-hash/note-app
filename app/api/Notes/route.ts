import { connectDB } from "@/lib/db";
import notes from "@/models/noteModel";
import { NextRequest, NextResponse } from "next/server";

// POST = add notes to DB
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { title, description, color, userMail } = body;

    if (!title || !description || !color || !userMail) {
      return NextResponse.json({ message: "Please fill missing fields" }, { status: 400 });
    }

    const newNote = await notes.create({ title, description, color, userMail });
    return NextResponse.json(newNote, { status: 201 });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}

// GET :get notes from DB
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const email = req.nextUrl.searchParams.get("email");
    const query = email ? { userMail: email } : {};
    const allNotes = await notes.find(query).sort({ createdAt: -1 });
    return NextResponse.json(allNotes, { status: 200 });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 });
  }
}