import { User } from "@/models/user.model";

import { NextRequest, NextResponse } from "next/server";

import { getDataFromToken } from "@/app/utils/getDataFromToken";

export async function POST(request: NextRequest) {
  try {
    const userId = await getDataFromToken(request);
    const user = await User.findById(userId).select("-password");

    if (!user) {
      console.log("User not found");
    }
    console.log(user);
    return NextResponse.json({
      message: "User found",
      success: true,
      user: user,
    });
  } catch (error) {
    console.log("Error while login", error);
    return NextResponse.json({ error: "Error while login" }, { status: 500 });
  }
}
