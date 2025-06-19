import { clsx, type ClassValue } from "clsx";
import { decode } from "html-entities";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Helper function to parse ISO 8601 duration
export const parseDuration = (duration: string): number => {
  const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
  if (!match) return 0;

  const hours = match[1] ? parseInt(match[1]) : 0;
  const minutes = match[2] ? parseInt(match[2]) : 0;
  const seconds = match[3] ? parseInt(match[3]) : 0;

  return hours * 3600 + minutes * 60 + seconds;
};

export const parseTime = (time: number): string => {
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = Math.floor(time % 60);
  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};

export const parseText = (text: string): string => {
  // if whole text is in [] then just retunr empty string
  if (text.startsWith("[") && text.endsWith("]")) {
    return "";
  }

  // Remove newlines and replace with spaces
  const noNewlines = text.replace(/\n/g, " ");

  // Decode HTML entities (like &amp;#39; to ')
  const decoded = decode(noNewlines).replace("&#39;", "'");
  // Remove multiple spaces
  const cleaned = decoded.replace(/\s+/g, " ").trim();

  return cleaned;
};

export const getVideoId = (url: string): string | null => {
  try {
    // Handle shortened URLs
    if (url.includes("youtu.be/")) {
      const videoId = url.split("youtu.be/")[1].split(/[?&#]/)[0];
      if (videoId.length === 11) return videoId;
    }

    // Handle standard YouTube URLs
    if (url.includes("youtube.com")) {
      const urlObj = new URL(url);
      const searchParams = new URLSearchParams(urlObj.search);

      // Handle video URLs
      if (urlObj.pathname === "/watch" && searchParams.has("v")) {
        const videoId = searchParams.get("v");
        if (videoId && videoId.length === 11) return videoId;
      }

      // Handle Shorts URLs
      if (urlObj.pathname.startsWith("/shorts/")) {
        const videoId = urlObj.pathname.split("/shorts/")[1];
        if (videoId && videoId.length === 11) return videoId;
      }
    }

    // Handle embed URLs
    if (url.includes("youtube.com/embed/")) {
      const videoId = url.split("youtube.com/embed/")[1].split(/[?&#]/)[0];
      if (videoId.length === 11) return videoId;
    }

    return null;
  } catch (error) {
    console.error("Error extracting video ID:", error);
    return null;
  }
};

export const getPlaylistId = (url: string): string | null => {
  try {
    if (url.includes("youtube.com")) {
      const urlObj = new URL(url);
      const searchParams = new URLSearchParams(urlObj.search);

      if (searchParams.has("list")) {
        const playlistId = searchParams.get("list");
        if (playlistId) return playlistId;
      }

      // Handle playlist URLs
      if (url.includes("youtube.com/playlist")) {
        const playlistId = searchParams.get("list");
        if (playlistId) return playlistId;
      }
    }

    return null;
  } catch (error) {
    console.error("Error extracting playlist ID:", error);
    return null;
  }
};

export const getChannelId = (url: string): string | null => {
  try {
    if (url.includes("youtube.com")) {
      const urlObj = new URL(url);
      const searchParams = new URLSearchParams(urlObj.search);

      // Handle channel ID URLs
      if (urlObj.pathname.startsWith("/channel/")) {
        const channelId = urlObj.pathname.split("/channel/")[1];
        if (channelId) return channelId;
      }

      // Handle custom channel URLs (/c/ or /@)
      if (urlObj.pathname.startsWith("/c/")) {
        const username = urlObj.pathname.split("/")[2];
        if (username) return username;
      }
      if (urlObj.pathname.startsWith("/@")) {
        const username = urlObj.pathname.split("/")[1].replace("@", "");
        if (username) return username;
      }

      // Handle legacy user URLs
      if (urlObj.pathname.startsWith("/user/")) {
        const username = urlObj.pathname.split("/user/")[1];
        if (username) return username;
      }

      // Handle ab_channel parameter in video URLs
      if (urlObj.pathname === "/watch" && searchParams.has("ab_channel")) {
        const channelName = searchParams.get("ab_channel");
        if (channelName) {
          // Remove any special characters and spaces
          return channelName.replace(/[^\w\s-]/g, "").trim();
        }
      }
    }

    return null;
  } catch (error) {
    console.error("Error extracting channel ID:", error);
    return null;
  }
};

export interface YouTubeIdentifiers {
  videoId: string | null;
  playlistId: string | null;
  channelId: string | null;
}

export const getYoutubeIds = (url: string): YouTubeIdentifiers => {
  return {
    videoId: getVideoId(url),
    playlistId: getPlaylistId(url),
    channelId: getChannelId(url),
  };
};

export const isValidYoutubeUrl = (url: string): boolean => {
  try {
    // Basic URL validation
    if (!url) return false;

    // Check if it's a valid URL
    const urlObj = new URL(url);

    // Check if it's a YouTube domain
    if (
      !urlObj.hostname.includes("youtube.com") &&
      !urlObj.hostname.includes("youtu.be")
    ) {
      return false;
    }

    // Check for valid YouTube URL patterns
    const validPatterns = [
      // Video URLs
      /^https?:\/\/(?:www\.)?youtube\.com\/watch\?v=[\w-]{11}/,
      /^https?:\/\/(?:www\.)?youtu\.be\/[\w-]{11}/,
      /^https?:\/\/(?:www\.)?youtube\.com\/embed\/[\w-]{11}/,

      // Shorts URLs
      /^https?:\/\/(?:www\.)?youtube\.com\/shorts\/[\w-]{11}/,

      // Playlist URLs
      /^https?:\/\/(?:www\.)?youtube\.com\/playlist\?list=[\w-]+/,
      /^https?:\/\/(?:www\.)?youtube\.com\/watch\?v=[\w-]{11}&list=[\w-]+/,

      // Channel URLs
      /^https?:\/\/(?:www\.)?youtube\.com\/channel\/[\w-]+/,
      /^https?:\/\/(?:www\.)?youtube\.com\/c\/[\w-]+/,
      /^https?:\/\/(?:www\.)?youtube\.com\/@[\w-]+/,
      /^https?:\/\/(?:www\.)?youtube\.com\/user\/[\w-]+/,

      // Video URLs with ab_channel parameter
      /^https?:\/\/(?:www\.)?youtube\.com\/watch\?v=[\w-]{11}&ab_channel=[\w\s-]+/,
    ];

    return validPatterns.some((pattern) => pattern.test(url));
  } catch (error: unknown) {
    console.error("Error validating YouTube URL:", error);
    // If URL parsing fails, it's not a valid URL
    return false;
  }
};
