import { cookies } from "next/headers";
import { LOCAL_SESSION_COOKIE } from "@/lib/local-store";
import { SUPABASE_TOKEN_COOKIE } from "@/lib/portfolio-service";

export async function readAuthTokens() {
  const cookieStore = await cookies();
  return {
    localUserId: cookieStore.get(LOCAL_SESSION_COOKIE)?.value,
    supabaseAccessToken: cookieStore.get(SUPABASE_TOKEN_COOKIE)?.value,
  };
}
