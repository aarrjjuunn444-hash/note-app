"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";



export default function Register() {
    const[userDeatils,setUserDeatils]= useState({name:"",email:"",password:""})
    const router = useRouter()

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const {name,email,password}=userDeatils
       if(!name || !email || !password){
        toast.error("Please Fill Missing  fields")
       }else{
        //api call
     const res = await fetch('/api/register', {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify(userDeatils),
     });
     const serverResponse = await res.json();
    //  console.log(serverResponse);
    if (res.status == 201) {
      toast.success(serverResponse.message);
      setUserDeatils({ name: "", email: "", password: "" });
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } else {
      toast.error(serverResponse.message || "Registration failed");
    }
        

       }
    }

    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="bg-blue-400 p-5 rounded-xl w-100">
                <h1 className="text-2xl font-bold text-white">Notes</h1>
                <p className="text-white">Note Taking Made Easier !! </p>
                <form onSubmit={handleRegister}>
                    <div className="mt-5 mb-3 w-full">
                        <input onChange={e=>setUserDeatils({...userDeatils,name:e.target.value})} type="text" placeholder="Name" className="rounded bg-gray-100 p-3 w-full" />
                    </div>
                    <div className=" mb-3 w-full">
                        <input onChange={e=>setUserDeatils({...userDeatils,email:e.target.value})} type="email" placeholder="Email" className="rounded bg-gray-100 p-3 w-full" />
                    </div>
                    <div className=" mb-3 w-full">
                        <input onChange={e=>setUserDeatils({...userDeatils,password:e.target.value})} type="password" placeholder="Password" className="rounded bg-gray-100 p-3 w-full" />
                    </div>
                    <div className="mb-3 flex text-white items-center">
                        <button type="submit" className="bg-blue-700 rounded px-3 py-2 text-white">Register</button>
                        <span className="ms-5 text-sm gap-3"> Already a user ? Click here to <Link href={'/login'} className="underline text-blue-800">Login</Link></span>
                    </div>
                </form>
            </div>
        </div>
    );
}