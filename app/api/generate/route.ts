import { NextResponse } from "next/server";
import { pageStore } from "@/lib/page-store";
import { generateCopy } from "@/lib/mock-ai";

export async function POST(request: Request) {
  try {
    const { instruction } = await request.json();
    const copy = await generateCopy(pageStore.get(), instruction);
    return NextResponse.json({ page: pageStore.save(copy) });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to generate a revision." }, { status: 400 });
  }
}
