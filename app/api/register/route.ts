import { connectDB } from '@/lib/db'
import users from '@/models/userModel'
import bcrypt from 'bcryptjs'
import { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

//export register function :POST 
export async function POST(req: NextRequest) {
  try {
    await connectDB()
    const { name, email, password } = await req.json()
    const normalizedEmail = email?.trim().toLowerCase()

    if (!name || !normalizedEmail || !password) {
      return NextResponse.json({ message: "Please fill missing fields", data: {} }, { status: 400 })
    }

    const existingUser = await users.findOne({ email: normalizedEmail })
    if (existingUser) {
      return NextResponse.json({ message: "user Already Exist", data: {} }, { status: 409 })
    }

    const encryptPassword = await bcrypt.hash(password, 10)
    const newUser = await users.create({
      name,
      email: normalizedEmail,
      password: encryptPassword,
    })

    return NextResponse.json(
      { message: "user Registered", data: { id: newUser._id, name: newUser.name, email: newUser.email } },
      { status: 201 }
    )
  } catch (err: unknown) {
    console.log(err);
    const message = err instanceof Error ? err.message : "Something went wrong !!!";
    return NextResponse.json({ message, data: {} }, { status: 500 });
  }
}