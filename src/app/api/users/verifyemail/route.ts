import { User } from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/dbConfig/dbConfig";

connectDB();

export async function POST(request: NextRequest) {
  try {
    const requestBody = await request.json();

    const { token } = requestBody;
    console.log(token);

    const user = await User.findOne({
      verifyToken: token,
      verifyTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 400 },
      );
    }
    user.isVerified = true;
    user.verifyTokenExpiry = undefined;
    user.verifyToken = undefined;
    await user.save();

    return NextResponse.json(
      {
        message: "Email verified successfully",
        data: user,
        success: true,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error while verifying user");
    return NextResponse.json(
      { error: "Error while verifying user" },
      { status: 500 },
    );
  }
}
