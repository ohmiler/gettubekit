import { NextRequest, NextResponse } from "next/server";
import { isValidYouTubeId } from "@/lib/youtube";

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id") ?? "";

  if (!isValidYouTubeId(id)) {
    return NextResponse.json(
      { error: "Invalid YouTube video ID." },
      { status: 400 }
    );
  }

  const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(
    `https://www.youtube.com/watch?v=${id}`
  )}&format=json`;

  try {
    const res = await fetch(oembedUrl, {
      headers: { "User-Agent": "GetTubeKit/1.0" },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Video metadata unavailable." },
        { status: res.status === 404 ? 404 : 502 }
      );
    }

    const data = (await res.json()) as {
      title?: string;
      author_name?: string;
      author_url?: string;
      thumbnail_width?: number;
      thumbnail_height?: number;
    };
    return NextResponse.json(
      {
        id,
        title: data.title ?? "",
        authorName: data.author_name ?? "",
        authorUrl: data.author_url ?? "",
        thumbnailWidth: data.thumbnail_width ?? null,
        thumbnailHeight: data.thumbnail_height ?? null,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { error: "Could not load video metadata." },
      { status: 502 }
    );
  }
}
