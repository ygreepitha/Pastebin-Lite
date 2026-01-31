import { NextResponse } from "next/server";
import { pastes } from "@/lib/store";

export async function POST(req: Request) {
  const { content } = await req.json();

  const id = Math.random().toString(36).substring(2, 8);
  pastes.set(id, content);

  return NextResponse.json({ id });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id || !pastes.has(id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ content: pastes.get(id) });
}
