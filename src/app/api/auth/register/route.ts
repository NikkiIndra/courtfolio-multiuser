import { NextResponse } from "next/server";
import { LOCAL_SESSION_COOKIE } from "@/lib/local-store";
import { notifyAdminNewRegistration } from "@/lib/notify-admin";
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
        { error: "Nama lengkap, email, dan password wajib diisi." },
        { status: 400 }
      );
    }

    const { user, accessToken } = await registerUserAccount({
      email: body.email,
      password: body.password,
      fullName: body.fullName,
      headline: body.headline,
    });

    if (user.approvalStatus === "pending" && !user.isAdmin) {
      await notifyAdminNewRegistration({
        fullName: user.fullName,
        email: user.email,
        headline: body.headline,
        slug: user.slug,
      });

      return NextResponse.json(
        {
          pendingApproval: true,
          message:
            "Pendaftaran berhasil! Notifikasi telah dikirim ke admin (nikkiindrasyaputra@gmail.com). Tunggu persetujuan admin sebelum login.",
        },
        { status: 201 }
      );
    }

    const res = NextResponse.json({ user, pendingApproval: false }, { status: 201 });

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
      error instanceof Error ? error.message : "Pendaftaran gagal.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
