import { User } from "@/models/user.model";
import { connectDB } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";

connectDB();

export async function PUT(request: NextRequest) {
  try {
    const requestBody = await request.json();
    const { token, newPassword, confirmedPassword } = requestBody;

    if (!token || !newPassword || !confirmedPassword) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordTokenExpiry: { $gt: Date.now() },
    });

    if (!user) {
      console.log("Invalid or expired token");
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 400 },
      );
    }

    if (newPassword !== confirmedPassword) {
      console.log("Passwords do not match");
      return NextResponse.json(
        { error: "NewPassword and confirm password do not match" },
        { status: 400 },
      );
    }

    const salt = await bcrypt.genSalt(10);
    const newHashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = newHashedPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordTokenExpiry = undefined;
    await user.save();

    return NextResponse.json(
      {
        success: true,
        message: "Password Change Successfully",
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error while changing the password", error);
    return NextResponse.json(
      { error: "Error while changing the password" },
      { status: 500 },
    );
  }
}
