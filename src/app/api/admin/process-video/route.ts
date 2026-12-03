import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { promisify } from "node:util";
import { NextResponse } from "next/server";
import { readAuthTokens } from "@/lib/auth-cookies";
import { getCurrentSessionUser } from "@/lib/portfolio-service";

const execFileAsync = promisify(execFile);

export async function POST(request: Request) {
  const tempFiles: string[] = [];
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
        { error: "File video tidak ditemukan." },
        { status: 400 }
      );
    }

    const startSec = Math.max(0, Number(formData.get("startSec") ?? 0) || 0);
    const durationSec = Math.min(
      10,
      Math.max(1, Number(formData.get("durationSec") ?? 5) || 5)
    );

    const id = crypto.randomBytes(4).toString("hex");
    const inputExt = path.extname(file.name) || ".mp4";
    const tmpIn = path.join(os.tmpdir(), `in-${id}${inputExt}`);
    const tmpOut = path.join(os.tmpdir(), `out-${id}.webm`);
    tempFiles.push(tmpIn, tmpOut);

    const rawBuf = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(tmpIn, rawBuf);

    // Cut & compress to lightest WebM VP9 (854p max width, 24fps, no audio)
    await execFileAsync(
      "ffmpeg",
      [
        "-y",
        "-ss",
        String(startSec),
        "-t",
        String(durationSec),
        "-i",
        tmpIn,
        "-vf",
        "scale=854:-2,fps=24",
        "-an",
        "-c:v",
        "libvpx-vp9",
        "-crf",
        "36",
        "-b:v",
        "0",
        "-deadline",
        "realtime",
        tmpOut,
      ],
      { timeout: 60000 }
    );

    const compressedBuf = await fs.readFile(tmpOut);
    const savedPercent = Math.max(
      0,
      Math.round((1 - compressedBuf.length / Math.max(1, rawBuf.length)) * 100)
    );

    if (process.env.VERCEL) {
      const dataUrl = `data:video/webm;base64,${compressedBuf.toString(
        "base64"
      )}`;
      return NextResponse.json({
        url: dataUrl,
        originalBytes: rawBuf.length,
        compressedBytes: compressedBuf.length,
        savedPercent,
      });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    const outName = `${sessionUser.userId}-hero-${id}.webm`;
    await fs.writeFile(path.join(uploadDir, outName), compressedBuf);

    return NextResponse.json({
      url: `/uploads/${outName}`,
      originalBytes: rawBuf.length,
      compressedBytes: compressedBuf.length,
      savedPercent,
    });
  } catch (error) {
    const msg =
      error instanceof Error
        ? error.message
        : "Konversi video gagal. Pastikan ffmpeg tersedia atau gunakan URL video langsung.";
    return NextResponse.json({ error: msg }, { status: 500 });
  } finally {
    await Promise.all(
      tempFiles.map((f) => fs.unlink(f).catch(() => undefined))
    );
  }
}
