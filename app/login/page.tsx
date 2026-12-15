"use client"

import toast from "react-hot-toast";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Login() {
  const [userDetails, setUserDetails] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = userDetails.email.trim().toLowerCase();
    const { password } = userDetails;

    if (!email || !password) {
      toast.error("Please fill missing fields");
      return;
    }

    setIsSubmitting(true);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setIsSubmitting(false);

    if (res?.ok) {
      toast.success("Login successful");
      router.push("/notes");
      router.refresh();
      return;
    }

    toast.error("Invalid credentials");
    setUserDetails({ email, password: "" });
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-blue-400 p-5 rounded w-100">
        <h1 className="text-2xl font-bold text-white">NOTES</h1>
        <p className="text-white">Note Taking Made Easier!</p>
        <form onSubmit={handleLogin}>
          <div className="mb-3 w-full">
            <input
              value={userDetails.email}
              onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })}
              type="email"
              placeholder="Email"
              className="rounded bg-white p-3 w-full"
            />
          </div>
          <div className="mb-5 w-full">
            <input
              value={userDetails.password}
              onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })}
              type="password"
              placeholder="Password"
              className="rounded bg-white p-3 w-full"
            />
          </div>
          <div className="mb-3 flex text-white items-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-700 rounded px-3 py-2 text-white disabled:opacity-70"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>
            <span className="ms-5 text-sm">
              New user? Click here to{" "}
              <Link href={"/register"} className="underline text-red-600 font-bold">
                Register
              </Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
