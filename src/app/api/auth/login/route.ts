import { NextResponse } from "next/server";
import { LOCAL_SESSION_COOKIE } from "@/lib/local-store";
import {
  loginWithPassword,
  SUPABASE_TOKEN_COOKIE,
} from "@/lib/portfolio-service";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    if (!body.email || !body.password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const { user, accessToken } = await loginWithPassword(
      body.email,
      body.password
    );
    const res = NextResponse.json({ user });

    if (user.mode === "local") {
      res.cookies.set(LOCAL_SESSION_COOKIE, user.userId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    } else if (accessToken) {
      res.cookies.set(SUPABASE_TOKEN_COOKIE, accessToken, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }

    return res;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed.";
    return NextResponse.json({ error: message }, { status: 401 });
  }
}
