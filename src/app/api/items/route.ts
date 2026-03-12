import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Item from "@/lib/models/Item";

export async function GET(request: NextRequest) {
  await connectDB();

  const search = request.nextUrl.searchParams.get("search") || "";

  const query = search
    ? {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  const items = await Item.find(query).sort({ createdAt: -1 });
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  await connectDB();

  const body = await request.json();
  const { title, description, category } = body;

  if (!title || !description || !category) {
    return NextResponse.json(
      { error: "Title, description, and category are required" },
      { status: 400 }
    );
  }

  if (!["won", "lost"].includes(category)) {
    return NextResponse.json(
      { error: "Category must be 'won' or 'lost'" },
      { status: 400 }
    );
  }

  const item = await Item.create({ title, description, category });
  return NextResponse.json(item, { status: 201 });
}
