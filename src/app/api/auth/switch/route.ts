import { NextResponse } from "next/server";
import { LOCAL_SESSION_COOKIE } from "@/lib/local-store";
import { isSupabaseConfigured } from "@/lib/supabase";
import { listCreatorsForSwitcher } from "@/lib/portfolio-service";

export async function POST(request: Request) {
  if (isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Demo account switch is only available in local mode." },
      { status: 403 }
    );
  }

  const body = (await request.json()) as { userId?: string };
  const creators = await listCreatorsForSwitcher();
  const target = creators.find((c) => c.userId === body.userId);
  if (!target) {
    return NextResponse.json({ error: "Account not found." }, { status: 404 });
  }

  const res = NextResponse.json({
    user: {
      userId: target.userId,
      email: target.email,
      slug: target.slug,
      fullName: target.fullName,
      mode: "local",
    },
  });

  res.cookies.set(LOCAL_SESSION_COOKIE, target.userId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return res;
}
