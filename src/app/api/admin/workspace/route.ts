import { NextResponse } from "next/server";
import { readAuthTokens } from "@/lib/auth-cookies";
import { getAdminWorkspace } from "@/lib/portfolio-service";

export async function GET() {
  try {
    const tokens = await readAuthTokens();
    const workspace = await getAdminWorkspace(tokens);
    return NextResponse.json(workspace);
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Unauthorized";
    return NextResponse.json(
      { error: msg },
      { status: msg === "UNAUTHORIZED" ? 401 : 400 }
    );
  }
}
