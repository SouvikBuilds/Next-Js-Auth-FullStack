import { User } from "@/models/user.model";
import { connectDB } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
connectDB();

export async function POST(request: NextRequest) {
  try {
    const response = NextResponse.json({
      message: "Logout Successfully",
      success: true,
    });
    response.cookies.set("token", "", {
      httpOnly: true,
      expires: new Date(0),
    });
  } catch (error) {
    console.log("Error while logging out: ", error);
    return NextResponse.json(
      { error: "Error while logging out" },
      { status: 500 },
    );
  }
}
