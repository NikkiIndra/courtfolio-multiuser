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
        { error: "File gambar tidak ditemukan." },
        { status: 400 }
      );
    }

    if (file.size > 4 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Ukuran gambar maksimal 4 MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext =
      path.extname(file.name).toLowerCase().replace(/[^a-z0-9.]/g, "") ||
      ".png";
    const fileName = `${sessionUser.userId}-${crypto
      .randomBytes(4)
      .toString("hex")}${ext}`;

    if (process.env.VERCEL) {
      const mime = file.type || "image/png";
      const dataUrl = `data:${mime};base64,${buffer.toString("base64")}`;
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
      error instanceof Error ? error.message : "Gagal mengunggah gambar.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
