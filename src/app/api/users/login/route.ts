import { User } from "@/models/user.model";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "@/config/envConfig";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/dbConfig/dbConfig";

connectDB();
export async function POST(request: NextRequest) {
  try {
    const requestBody = await request.json();
    const { email, password } = requestBody;
    const user = await User.findOne({ email });
    if (!user) {
      console.log("User doesn't exist");
      return NextResponse.json({
        message: "User doesn't exist",
        status: 400,
      });
    }

    const validatePassword = await bcrypt.compare(password, user?.password);
    if (!validatePassword) {
      console.log("Invalid Password");
      return NextResponse.json({
        message: "Invalid credentials",
        status: 400,
      });
    }
    const tokenData = {
      id: user?._id,
      email: user?.email,
      username: user?.username,
    };

    const token = jwt.sign(tokenData, config.TOKEN_SECRET!, {
      expiresIn: "1d",
    });
    const response = NextResponse.json({
      message: "Login successful",
      success: true,
      status: 200,
    });
    response.cookies.set("token", token, {
      httpOnly: true,
    });

    return response;
  } catch (error: any) {
    console.log("Error while Login: ", error);
    return NextResponse.json({
      message: "Error while login",
      status: 500,
    });
  }
}
