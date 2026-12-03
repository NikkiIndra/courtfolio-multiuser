import { NextResponse } from "next/server";
import { readAuthTokens } from "@/lib/auth-cookies";
import { saveUserProfile } from "@/lib/portfolio-service";
import type { ProfileUpdateInput } from "@/types/portfolio";

export async function PATCH(request: Request) {
  try {
    const tokens = await readAuthTokens();
    const body = (await request.json()) as ProfileUpdateInput;
    const profile = await saveUserProfile(tokens, body);
    return NextResponse.json({ profile });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Update failed";
    return NextResponse.json(
      { error: msg },
      { status: msg === "UNAUTHORIZED" ? 401 : 400 }
    );
  }
}
