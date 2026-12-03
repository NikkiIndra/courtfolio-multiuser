import { NextResponse } from "next/server";
import { readAuthTokens } from "@/lib/auth-cookies";
import { removeUserProject, updateUserProject } from "@/lib/portfolio-service";
import type { ProjectUpsertInput } from "@/types/portfolio";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const tokens = await readAuthTokens();
    const body = (await request.json()) as Partial<ProjectUpsertInput>;
    const project = await updateUserProject(tokens, id, body);
    return NextResponse.json({ project });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Update failed";
    return NextResponse.json(
      { error: msg },
      { status: msg === "UNAUTHORIZED" ? 401 : 400 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const tokens = await readAuthTokens();
    await removeUserProject(tokens, id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Delete failed";
    return NextResponse.json(
      { error: msg },
      { status: msg === "UNAUTHORIZED" ? 401 : 400 }
    );
  }
}
