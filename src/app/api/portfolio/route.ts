import { NextResponse } from "next/server";
import { getPublicPortfolio } from "@/lib/portfolio-service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug") ?? undefined;
  const data = await getPublicPortfolio(slug);
  return NextResponse.json(data);
}
