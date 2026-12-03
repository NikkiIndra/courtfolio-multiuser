import { NextResponse } from "next/server";
import { readAuthTokens } from "@/lib/auth-cookies";
import {
  decideAccountApproval,
  listAccountsForAdmin,
} from "@/lib/portfolio-service";

export async function GET() {
  try {
    const tokens = await readAuthTokens();
    const accounts = await listAccountsForAdmin(tokens);
    return NextResponse.json({ accounts });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Forbidden";
    return NextResponse.json({ error: msg }, { status: 403 });
  }
}

export async function PATCH(request: Request) {
  try {
    const tokens = await readAuthTokens();
    const body = (await request.json()) as {
      targetUserId?: string;
      status?: "approved" | "rejected" | "pending";
    };
    if (!body.targetUserId || !body.status) {
      return NextResponse.json(
        { error: "targetUserId dan status wajib diisi." },
        { status: 400 }
      );
    }
    const updated = await decideAccountApproval(
      tokens,
      body.targetUserId,
      body.status
    );
    return NextResponse.json({ profile: updated });
  } catch (error) {
    const msg = error instanceof Error ? error.message : "Forbidden";
    return NextResponse.json({ error: msg }, { status: 403 });
  }
}
