import { connectDB } from "@/lib/db";
import notes from "@/models/noteModel"
import { NextRequest, NextResponse } from "next/server";


//viewNoteController
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB()
        const { id } = await params
        const noteDetails = await notes.findById(id)
        return NextResponse.json(noteDetails, { status: 200 })
    } catch (err) {
        return NextResponse.json(err, { status: 500 })
    }
}

//Update
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB()
        const { id } = await params
        const reqBody = await req.json()
        const updateNote = await notes.findByIdAndUpdate(id, reqBody, { new: true })
        return NextResponse.json(updateNote, { status: 200 })
    } catch (err) {
        return NextResponse.json(err, { status: 500 })
    }
}

//Delete
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        await connectDB()
        const { id } = await params
        const deleteNote = await notes.findByIdAndDelete(id)
        return NextResponse.json(deleteNote, { status: 200 })
    } catch (err) {
        return NextResponse.json(err, { status: 500 })
    }
}