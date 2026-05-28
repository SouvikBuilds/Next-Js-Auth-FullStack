"use client";
import React, { useState, useEffect } from "react";
import apiData from "@/data/data";
import Link from "next/link";

const VerifyEmailPage = () => {
  const [token, setToken] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(false);

  const verifyUserEmail = async () => {
    try {
      const response = await apiData.post(`/api/users/verifyemail`, {
        token,
      });
      console.log(response.data);
      setVerified(true);
      setError(false);
    } catch (error: any) {
      setError(true);
      console.log(error.data);
    }
  };

  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if (token.length > 0) {
      verifyUserEmail();
    }
  }, [token]);
  return (
    <div className="flex flex-col items-center justify-center m-auto gap-2">
      <div className="rounded-lg flex flex-col items-center justify-center border p-4 bg-[#ffff] text-black shadow-sm w-full max-w-sm m-4">
        <h1 className="text-3xl text-black">Verify Email</h1>
        <h2 className="p-2 bg-orange-500 text-white mt-2 rounded-2xl ">
          {token ? token : "no token"}
        </h2>

        {verified && (
          <div>
            <h2 className="text-2xl">Email Verified</h2>
            <Link href={"/login"} />
          </div>
        )}
        {error && (
          <div>
            <h2 className="text-2xl">Email Verified</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmailPage;
