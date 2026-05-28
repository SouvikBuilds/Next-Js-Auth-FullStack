"use client";
import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import apiData from "@/data/data";

const ResetPasswordForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [newPassword, setNewPassword] = useState("");
  const [confirmedPassword, setConfirmedPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await apiData.put("/api/users/resetpassword", {
        token,
        newPassword,
        confirmedPassword,
      });
      console.log("Password reset successfully");
      router.push("/login");
    } catch (error: any) {
      console.log("Reset password failed", error);
      alert(error.response?.data?.error || "Reset password failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center m-auto gap-2">
      <div className="rounded-lg border bg-[#ffff] text-black shadow-sm w-full max-w-sm m-4">
        <div className="flex flex-col space-y-1.5 p-6">
          <h3 className="text-2xl font-semibold leading-none tracking-light text-center mt-2">
            Reset Password
          </h3>
          <p className="text-sm text-gray-700 text-center">
            Enter your new password below
          </p>
        </div>
        <div className="p-6 pt-0">
          <form onSubmit={handleResetPassword} className="flex flex-col gap-4">
            <div className="grid gap-2 text-left">
              <label className="text-sm font-medium text-black" htmlFor="newPassword">
                New Password
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white text-black px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2 text-left">
              <label className="text-sm font-medium text-black" htmlFor="confirmedPassword">
                Confirm Password
              </label>
              <input
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white text-black px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                id="confirmedPassword"
                type="password"
                value={confirmedPassword}
                onChange={(e) => setConfirmedPassword(e.target.value)}
                required
              />
            </div>
            <button
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-4 py-2 w-full bg-slate-900 hover:bg-slate-800 text-white h-11 cursor-pointer"
              type="submit"
              disabled={loading}
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const ResetPasswordPage = () => (
  <Suspense>
    <ResetPasswordForm />
  </Suspense>
);

export default ResetPasswordPage;
