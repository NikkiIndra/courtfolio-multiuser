import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { readAuthTokens } from "@/lib/auth-cookies";
import { getCurrentSessionUser } from "@/lib/portfolio-service";

export async function POST(request: Request) {
  try {
    const tokens = await readAuthTokens();
    const sessionUser = await getCurrentSessionUser(tokens);
    if (!sessionUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File CV tidak ditemukan." },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Ukuran file CV maksimal 5 MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${sessionUser.userId}-cv-${crypto
      .randomBytes(4)
      .toString("hex")}.pdf`;

    if (process.env.VERCEL) {
      const dataUrl = `data:application/pdf;base64,${buffer.toString("base64")}`;
      return NextResponse.json({ url: dataUrl, bytes: buffer.length });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, fileName), buffer);

    return NextResponse.json({
      url: `/uploads/${fileName}`,
      bytes: buffer.length,
    });
  } catch (error) {
    const msg =
      error instanceof Error ? error.message : "Gagal mengunggah file CV.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
