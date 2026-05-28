"use client";
import Link from "next/link";
import React, { useState } from "react";
import apiData from "@/data/data";
import { useRouter } from "next/navigation";

const SignupPage = () => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await apiData.post(`/api/users/signup`, {
        email,
        username,
        password,
      });
      if (!response.data) {
        console.log("Error Occured while signup, data not found");
      }
      console.log(response.data);
      console.log("Signup successfull");
      router.push("/login");
    } catch (error: any) {
      console.log("Signup failed", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center m-auto gap-2">
      <div className="rounded-lg border bg-[#ffff] text-black shadow-sm w-full max-w-sm m-4">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="text-2xl font-semibold leading-none tracking-light text-center mt-2">
            Create An Account
          </h3>
          <p className="text-sm text-gray-700 text-center m-2">
            Enter your details to sign up
          </p>
        </div>
        <div className="p-6 pt-0">
          <form onSubmit={handleSignUp} className="flex flex-col gap-4">
            <div className="grid gap-2 text-left">
              <label className="text-sm font-medium text-black" htmlFor="name">
                Username
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white text-black px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                id="name"
                placeholder="Prince Tan"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2 text-left">
              <label className="text-sm font-medium text-black" htmlFor="email">
                Email
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white text-black px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                id="email"
                placeholder="you@example.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2 text-left">
              <label className="text-sm font-medium text-black" htmlFor="password">
                Password
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white text-black px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-4 py-2 w-full bg-slate-900 hover:bg-slate-800 text-white h-11 cursor-pointer"
              type="submit"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>
        <p className="text-gray-800 text-center pb-4">
          Already have an account?{" "}
          <Link href="/login" className="text-gray-600 font-bold">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
