import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const session = await auth();

    const { videoId, playlistId, channelId } = await request.json();

    // Validate input
    if (!videoId && !playlistId && !channelId) {
      return NextResponse.json(
        { error: "Video ID, Playlist ID, or Channel ID is required" },
        { status: 400 }
      );
    }

    const response = await fetch(`${process.env.API_URL}/youtube/transcript`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": process.env.API_KEY || "",
      },
      body: JSON.stringify({
        videoId,
        playlistId,
        channelId,
        custom: true,
        minLength: 10,
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to generate transcript" },
        { status: response.status }
      );
    }

    const data = await response.json();

    // If user is logged in, save to history
    if (session?.user?.id) {
      // TODO: Save to history
      // await saveToHistory(userId, videoUrl, videoInfo, format, transcript)
    }

    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error("Transcript generation error:", error);
    return NextResponse.json(
      { error: (error as Error).message || "Failed to generate transcript" },
      { status: 500 }
    );
  }
}
