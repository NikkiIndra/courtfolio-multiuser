import { NextResponse } from "next/server";
import { readAuthTokens } from "@/lib/auth-cookies";
import { createUserProject } from "@/lib/portfolio-service";
import type { ProjectUpsertInput } from "@/types/portfolio";

export async function POST(request: Request) {
  try {
    const tokens = await readAuthTokens();
    const body = (await request.json()) as ProjectUpsertInput;
    if (!body.title?.trim() || !body.summary?.trim()) {
      return NextResponse.json(
        { error: "Project title and summary are required." },
        { status: 400 }
      );
    }
    const project = await createUserProject(tokens, body);
    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Create failed";
    return NextResponse.json(
      { error: msg },
      { status: msg === "UNAUTHORIZED" ? 401 : 400 }
    );
  }
}
