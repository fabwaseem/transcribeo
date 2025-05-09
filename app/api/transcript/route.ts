import { auth } from "@/auth";
import {
  getVideoId,
  getTranscript,
  parseDuration,
  parseTranscript,
} from "@/lib/utils";
import { TranscriptSegment, VideoInfo } from "@/types";
import { NextResponse } from "next/server";
import play from "play-dl";
import { channelId } from "@gonetone/get-youtube-id-by-url";
import YouTube from "youtube-sr";
import ytstream from "yt-stream";
import Innertube from "youtubei.js";

const getPlaylistVideos = async (playlistId: string): Promise<string[]> => {
  try {
    const url = `https://www.youtube.com/playlist?list=${playlistId}`;
    const response = await YouTube.getPlaylist(url, {
      fetchAll: true,
    });
    return response.videos
      .map((video) => video.id)
      .filter((id): id is string => id !== undefined);
  } catch (error) {
    console.error("Error fetching playlist videos:", error);
    return [];
  }
};

const getChannelPlaylistId = async (
  channelIdentifier: string
): Promise<string> => {
  try {
    let channelUrl = channelIdentifier;

    // Handle different channel URL formats
    if (!channelIdentifier.startsWith("http")) {
      if (channelIdentifier.startsWith("@")) {
        channelUrl = `https://www.youtube.com/${channelIdentifier}`;
      } else if (channelIdentifier.startsWith("UC")) {
        channelUrl = `https://www.youtube.com/channel/${channelIdentifier}`;
      } else {
        channelUrl = `https://www.youtube.com/c/${channelIdentifier}`;
      }
    }

    const newChannelId = await channelId(channelUrl);
    // replacing the second character (C) of the channel ID with U.
    const replacedChannelId = newChannelId.replace(newChannelId[1], "U");
    return replacedChannelId;
  } catch (error) {
    console.error("Error fetching channel videos:", error);
    return "";
  }
};

const getVideoInfo = async (videoId: string): Promise<VideoInfo | null> => {
  try {
    const url = `https://www.youtube.com/watch?v=${videoId}`;

    const youtube = await Innertube.create();

    const video = await youtube.getInfo(videoId);

    return {
      id: videoId,
      title: video.basic_info.title || "",
      author: video.basic_info.author || "",
      lengthSeconds: video.basic_info.duration || 0,
      thumbnail: video.basic_info?.thumbnail?.[0]?.url || "",
      description: video.basic_info?.short_description || "",
      tags: [],
      category: "",
      channel: {
        id: video.basic_info?.channel?.id || "",
        title: video.basic_info?.channel?.name || "",
      },
    };
  } catch (error) {
    console.error("Error fetching video info:", error);
    return null;
  }
};

const processVideoBatch = async (
  videoIds: string[]
): Promise<
  {
    info: VideoInfo;
    transcript: { original: TranscriptSegment[]; parsed: TranscriptSegment[] };
  }[]
> => {
  const results = await Promise.all(
    videoIds.map(async (id) => {
      try {
        const [videoInfo, transcript] = await Promise.all([
          getVideoInfo(id),
          getTranscript(id),
        ]);

        if (!videoInfo || !transcript || transcript.length === 0) return null;

        return {
          info: videoInfo,
          transcript: {
            original: parseTranscript(transcript),
            parsed: parseTranscript(transcript, true),
          },
        };
      } catch (error) {
        console.error(`Error processing video ${id}:`, error);
        return null;
      }
    })
  );

  return results.filter(
    (
      result
    ): result is {
      info: VideoInfo;
      transcript: {
        original: TranscriptSegment[];
        parsed: TranscriptSegment[];
      };
    } => result !== null
  );
};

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

    let videoIds: string[] = [];
    let data: {
      info: VideoInfo;
      transcript: {
        original: TranscriptSegment[];
        parsed: TranscriptSegment[];
      };
    }[] = [];

    // Process based on input type
    if (videoId) {
      videoIds = [videoId];
    } else if (playlistId) {
      videoIds = await getPlaylistVideos(playlistId);
    } else if (channelId) {
      const channelPlaylistId = await getChannelPlaylistId(channelId);
      videoIds = await getPlaylistVideos(channelPlaylistId);
    }

    if (videoIds.length === 0) {
      return NextResponse.json({ error: "No videos found" }, { status: 404 });
    }

    // Process videos in batches
    const BATCH_SIZE = 1000;
    const MAX_VIDEOS = 10;

    videoIds = videoIds.slice(0, MAX_VIDEOS);

    for (let i = 0; i < videoIds.length; i += BATCH_SIZE) {
      const batch = videoIds.slice(i, i + BATCH_SIZE);
      const batchResults = await processVideoBatch(batch);
      data.push(...batchResults);
    }

    if (data.length === 0) {
      return NextResponse.json(
        { error: "No transcripts found for any videos" },
        { status: 404 }
      );
    }

    // If user is logged in, save to history
    if (session?.user?.id) {
      // TODO: Save to history
      // await saveToHistory(userId, videoUrl, videoInfo, format, transcript)
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error: any) {
    console.error("Transcript generation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate transcript" },
      { status: 500 }
    );
  }
}
