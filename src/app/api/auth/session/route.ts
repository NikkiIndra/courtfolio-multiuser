import { NextResponse } from "next/server";
import { readAuthTokens } from "@/lib/auth-cookies";
import {
  getCurrentSessionUser,
  listCreatorsForSwitcher,
} from "@/lib/portfolio-service";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const tokens = await readAuthTokens();
  const user = await getCurrentSessionUser(tokens);
  const creators = await listCreatorsForSwitcher();
  return NextResponse.json({
    user,
    mode: isSupabaseConfigured() ? "supabase" : "local",
    creators,
  });
}
