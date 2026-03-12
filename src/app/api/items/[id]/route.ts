import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Item from "@/lib/models/Item";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB();

  const { id } = await params;
  const item = await Item.findByIdAndDelete(id);

  if (!item) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
