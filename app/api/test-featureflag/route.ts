import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { FeatureFlag } from "@/models/FeatureFlag";

export async function GET() {
  try {
    await connectToDatabase();
    const flags = await FeatureFlag.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: flags,
    });
  } catch (error) {
    console.error("GET /api/flags error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch flags",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { key, name, description, enabled } = body;

    if (!key || !name) {
      return NextResponse.json(
        {
          success: false,
          message: "key and name are required",
        },
        { status: 400 }
      );
    }

    const existingFlag = await FeatureFlag.findOne({ key });
    if (existingFlag) {
      return NextResponse.json(
        {
          success: false,
          message: "Flag key already exists",
        },
        { status: 409 }
      );
    }

    const flag = await FeatureFlag.create({
      key,
      name,
      description: description || "",
      enabled: enabled ?? false,
    });

    return NextResponse.json(
      {
        success: true,
        data: flag,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/flags error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create flag",
      },
      { status: 500 }
    );
  }
}