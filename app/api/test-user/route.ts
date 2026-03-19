import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  try {
    await connectToDatabase();

    const existingUser = await User.findOne({
      email: "demo@growthbook.com",
    });

    if (existingUser) {
      return NextResponse.json({
        success: true,
        message: "User already exists",
        data: existingUser,
      });
    }

    const user = await User.create({
      name: "Demo User",
      email: "demo@growthbook.com",
      role: "admin",
      image: "",
    });

    return NextResponse.json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    console.error("Test user error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create or fetch user",
      },
      { status: 500 }
    );
  }
}