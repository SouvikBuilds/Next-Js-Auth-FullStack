"use client";
import React, { useEffect, useState } from "react";
import apiData from "@/data/data";
import { useRouter } from "next/navigation";

const ProfilePage = () => {
  const router = useRouter();
  const [user, setUser] = useState<{ username: string; email: string } | null>(
    null,
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await apiData.post<{ user: { username: string; email: string } }>("/api/users/me");
        setUser(response.data.user);
      } catch (error) {
        console.log("Failed to fetch user", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      await apiData.post("/api/users/logout");
      router.push("/login");
    } catch (error) {
      console.log("Logout failed", error);
      alert("Logout failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center m-auto gap-2">
      <div className="rounded-lg border bg-[#ffff] text-black shadow-sm w-full max-w-sm m-4">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="text-2xl font-semibold leading-none tracking-light text-center mt-2">
            My Profile
          </h3>
          <p className="text-sm text-gray-700 text-center">
            Your account details
          </p>
        </div>
        <div className="p-6 pt-0 flex flex-col gap-4">
          {loading ? (
            <p className="text-center text-gray-500 text-sm">Loading...</p>
          ) : (
            <>
              <div className="grid gap-1 text-left">
                <p className="text-sm font-medium text-black">Username</p>
                <p className="flex h-10 w-full rounded-md border border-gray-300 bg-gray-50 text-black px-3 py-2 text-sm items-center">
                  {user?.username}
                </p>
              </div>
              <div className="grid gap-1 text-left">
                <p className="text-sm font-medium text-black">Email</p>
                <p className="flex h-10 w-full rounded-md border border-gray-300 bg-gray-50 text-black px-3 py-2 text-sm items-center">
                  {user?.email}
                </p>
              </div>
              <button
                onClick={() => router.push("/resetpassword")}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 px-4 py-2 w-full border border-slate-900 text-slate-900 hover:bg-slate-100 h-11 cursor-pointer"
              >
                Reset Password
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 px-4 py-2 w-full bg-slate-900 hover:bg-slate-800 text-white h-11 cursor-pointer"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
