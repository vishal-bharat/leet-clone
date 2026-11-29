import { NextResponse } from "next/server";
import { saveSolution } from "@/lib/problemStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

/** PUT { "solution": "class Solution { ... }" } saves the question's reference solution. */
export async function PUT(req: Request, { params }: Ctx) {
  const body = await req.json().catch(() => null);
  const solution = body?.solution;
  if (typeof solution !== "string") return NextResponse.json({ error: '"solution" must be a string' }, { status: 400 });
  if (solution.length > 100_000) return NextResponse.json({ error: "Solution is too long" }, { status: 400 });
  return (await saveSolution((await params).id, solution))
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Not found" }, { status: 404 });
}
