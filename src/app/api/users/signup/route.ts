import { User } from "@/models/user.model";
import bcrypt from "bcrypt";
import { connectDB } from "@/dbConfig/dbConfig";

import { NextRequest, NextResponse } from "next/server";
import sendEmail from "@/app/helpers/mailer";

connectDB();

export async function POST(request: NextRequest) {
  try {
    const requestBody = await request.json();
    const { username, email, password } = requestBody;
    const user = await User.findOne({ email });
    if (user) {
      console.log("User with this email id already exist");
      return NextResponse.json({
        message: "User with this email id already exist",
        status: 400,
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hasehdPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hasehdPassword,
    });
    const savedUser = await newUser.save();
    console.log(savedUser);
    await sendEmail({
      email,
      emailType: "VERIFY",
      userId: savedUser._id,
    });

    return NextResponse.json(
      {
        message: "User created successfully.",
        success: true,
        savedUser,
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.log("Error while signing up: ", error);
    return NextResponse.json({
      message: error.message,
      status: 500,
    });
  }
}
