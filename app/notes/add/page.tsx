"use client"

import { useSession } from "next-auth/react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { FaNoteSticky } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { useState } from "react";
import toast from "react-hot-toast";


export default function Add() { 
    const { data: session, status } = useSession()
    const [noteDeatils, setNoteDeatails] = useState({ title: "", description: "", color: "", userMail: session?.user?.email })

    console.log(noteDeatils);


    if (status == "loading") {
        return <p className="text-center mt-10 text-2xl">Loading...</p>
    }

    if (status == "unauthenticated") {
        redirect('/login')
    }

    //RestForm
    const resetForm =()=>{
        setNoteDeatails({ title: "", description: "", color: "", userMail: session?.user?.email })
    }

    //Adding note 
    const addNote = async () => {
        const userMail = session?.user?.email
        const { title, description, color } = noteDeatils
        if (!title || !description || !color || !userMail) {
            toast.error("please fill missing fields !!!")
            return
        }

        const res = await fetch('/api/Notes', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description, color, userMail }),
        })

        if (res.status == 201) {
            toast.success("Note Added")
            resetForm()
        } else {
            const data = await res.json().catch(() => null)
            toast.error(data?.message || "Failed to add note")
        }
    }

    return (
        <div>
            <div className="md:mx-40 m-5">
                <div className="mb-10 flex justify-between items-center">
                    <Link href={'/notes'} className="text-xl flex items-center text-blue-600 "> <FaNoteSticky /><span className="ms-2">Notes</span></Link>
                </div>
                <div className="flex items-center justify-center md:mt-20 mt-5">
                    <div className="border border-gray-400 shadow-2xl p-5 rounded w-100">
                        <h1 className="text-2xl font-bold text-blue-400">Notes</h1>
                        <p className="text-gray-500 ">Add Notes</p>
                        <div className="my-5 flex justify-between items-center">
                            <button onClick={resetForm} className="font-bold text-xl"> <FaXmark /> </button>
                            <button onClick={addNote} className="bg-red-500 rounded-xl text-white py-2 px-2 flex items-center">Save <FaCheck className="ms-2" /></button>
                        </div>
                        <div className="flex my-7">
                            <h3 className="text-sm text-gray-500">Theme</h3>
                            <div className="flex justify-evenly items-center w-full ">
                                <div onClick={() => setNoteDeatails({ ...noteDeatils, color: "yellow" })} className={noteDeatils.color == "yellow" ? " p-2 bg-yellow-500 border-2  w-5 h-5 rounded-full cursor-pointer" : " p-2 bg-yellow-500 w-5 h-5 rounded-full cursor-pointer"}></div>
                                <div onClick={() => setNoteDeatails({ ...noteDeatils, color: "red" })} className={noteDeatils.color == "red" ? " p-2 bg-red-500 border-2 w-5 h-5 rounded-full cursor-pointer" : " p-2 bg-red-500  w-5 h-5 rounded-full cursor-pointer"}></div>
                                <div onClick={() => setNoteDeatails({ ...noteDeatils, color: "blue" })} className={noteDeatils.color == "blue" ? "p-2 bg-blue-500 border-2 w-5 h-5 rounded-full cursor-pointer" : "p-2 bg-blue-500 w-5 h-5 rounded-full cursor-pointer"}></div>
                            </div>
                        </div>
                        <div className="mt-5 mb-3 w-full">
                            <input value={noteDeatils.title} onChange={e=>setNoteDeatails({...noteDeatils,title:e.target.value})} type="text" placeholder="Title" className="rounded p-3 w-full border border-gray-300" />
                        </div>
                        <div className="mb-3 w-full">
                            <textarea value={noteDeatils.description} onChange={e=>setNoteDeatails({...noteDeatils,description:e.target.value})} placeholder="Description" rows={5} className="rounded p-3 w-full border border-gray-300" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}