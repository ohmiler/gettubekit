import { NextRequest, NextResponse } from "next/server";
import { ALLOWED_VARIANT_KEYS, isValidYouTubeId } from "@/lib/youtube";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const id = searchParams.get("id") ?? "";
  const variant = searchParams.get("variant") ?? "maxresdefault";
  const download = searchParams.get("download") === "1";

  if (!isValidYouTubeId(id) || !ALLOWED_VARIANT_KEYS.has(variant)) {
    return NextResponse.json(
      { error: "Invalid YouTube video ID or thumbnail variant." },
      { status: 400 }
    );
  }

  const upstreamUrl = `https://i.ytimg.com/vi/${id}/${variant}.jpg`;

  try {
    const upstream = await fetch(upstreamUrl, {
      headers: {
        "User-Agent": "GetTubeKit/1.0",
      },
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Thumbnail variant not available for this video." },
        { status: 404 }
      );
    }

    const buffer = await upstream.arrayBuffer();
    const headers = new Headers();
    headers.set("Content-Type", upstream.headers.get("content-type") || "image/jpeg");
    headers.set("Cache-Control", "public, max-age=86400, s-maxage=86400");
    headers.set("Access-Control-Allow-Origin", "*");

    if (download) {
      headers.set(
        "Content-Disposition",
        `attachment; filename="gettubekit-${id}-${variant}.jpg"`
      );
    }

    return new NextResponse(buffer, { status: 200, headers });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch thumbnail from YouTube." },
      { status: 502 }
    );
  }
}
