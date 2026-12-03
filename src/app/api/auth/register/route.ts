import { NextResponse } from "next/server";
import { LOCAL_SESSION_COOKIE } from "@/lib/local-store";
import {
  registerUserAccount,
  SUPABASE_TOKEN_COOKIE,
} from "@/lib/portfolio-service";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      fullName?: string;
      headline?: string;
    };
    if (!body.email || !body.password || !body.fullName) {
      return NextResponse.json(
        { error: "Full name, email, and password are required." },
        { status: 400 }
      );
    }

    const { user, accessToken } = await registerUserAccount({
      email: body.email,
      password: body.password,
      fullName: body.fullName,
      headline: body.headline,
    });
    const res = NextResponse.json({ user }, { status: 201 });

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
    const message =
      error instanceof Error ? error.message : "Registration failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
