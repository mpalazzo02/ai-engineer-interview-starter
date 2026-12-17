import { NextResponse } from "next/server";
import { pageStore } from "@/lib/page-store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ page: pageStore.get() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    return NextResponse.json({ page: pageStore.save(body.page) });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save the page." }, { status: 400 });
  }
}
