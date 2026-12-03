import { NextResponse } from "next/server";
import { LOCAL_SESSION_COOKIE } from "@/lib/local-store";
import { SUPABASE_TOKEN_COOKIE } from "@/lib/portfolio-service";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(LOCAL_SESSION_COOKIE);
  res.cookies.delete(SUPABASE_TOKEN_COOKIE);
  return res;
}
