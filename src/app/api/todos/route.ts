import { NextRequest, NextResponse } from "next/server";
import connectMongoDB from "../../../lib/mongodb";
import Todo from "../../../models/todo";

export async function POST(request: NextRequest) {
  const { title, description } = await request.json();
  await connectMongoDB();
  await Todo.create({ title, description });
  return NextResponse.json(
    { message: "Todo created successfully" },
    { status: 201 }
  );
}

export async function GET() {
  await connectMongoDB();
  const todos = await Todo.find();
  return NextResponse.json({ todos });
}

export async function DELETE(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  await connectMongoDB();
  await Todo.findByIdAndDelete(id);
  return NextResponse.json(
    { message: "Todo deleted successfully" },
    {
      status: 200,
    }
  );
}
