export interface TranscriptSegment {
  text: string;
  duration: number;
  id: number;
  start: number;
  end: number;
}

export interface VideoInfo {
  id: string;
  title: string;
  author: string;
  lengthSeconds: number;
  thumbnail: string;
  description: string;
  tags: string[];
  category: string;
  channel: {
    id: string;
    title: string;
  };
}

export interface YouTubeIdentifiers {
  videoId: string | null;
  playlistId: string | null;
  channelId: string | null;
}

export interface TranscriptResponse {
  success: boolean;
  data: TranscriptGeneration[];
}

export interface TranscriptGeneration {
  info: VideoInfo;
  transcript: {
    original: TranscriptSegment[];
    parsed: TranscriptSegment[];
  };
}
