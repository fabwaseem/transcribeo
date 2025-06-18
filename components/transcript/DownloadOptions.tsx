import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TranscriptGeneration } from "@/types";
import {
  Download,
  Download as DownloadAll,
  FileJson,
  FileText,
  FileVideo,
} from "lucide-react";
import { useState } from "react";

const formatOptions = [
  {
    value: "txt",
    label: "Plain Text",
    description: "Simple text file with timestamps",
    icon: FileText,
  },
  {
    value: "srt",
    label: "SubRip",
    description: "Standard subtitle format",
    icon: FileVideo,
  },
  {
    value: "vtt",
    label: "WebVTT",
    description: "Web video text tracks",
    icon: FileVideo,
  },
  {
    value: "json",
    label: "JSON",
    description: "Structured data format",
    icon: FileJson,
  },
];

interface DownloadOptionsProps {
  transcripts: TranscriptGeneration[];
  selectedIndex: number | null;
}

const formatTime = (seconds: number) => {
  const date = new Date(seconds * 1000);
  return date.toISOString().substr(11, 8);
};

const formatTimeSrt = (seconds: number) => {
  const date = new Date(seconds * 1000);
  return date.toISOString().substr(11, 12).replace(".", ",");
};

const formatTimeVtt = (seconds: number) => {
  const date = new Date(seconds * 1000);
  return date.toISOString().substr(11, 12);
};

export function DownloadOptions({
  transcripts,
  selectedIndex,
}: DownloadOptionsProps) {
  const [selectedFormat, setSelectedFormat] = useState("txt");

  const selectedOption = formatOptions.find(
    (opt) => opt.value === selectedFormat
  );

  const downloadCurrentTranscript = (format: string) => {
    if (selectedIndex === null) return;

    let content = "";
    const filename = `transcript-${transcripts[selectedIndex].info.title}.${format}`;
    const transcript = transcripts[selectedIndex].transcript;

    switch (format) {
      case "txt":
        content =
          transcript.custom
            ?.map((segment) => `${formatTime(segment.start)} - ${segment.text}`)
            .join("\n\n") || "";
        break;

      case "srt":
        content =
          transcript.custom
            ?.map(
              (segment, i) =>
                `${i + 1}\n${formatTimeSrt(segment.start)} --> ${formatTimeSrt(
                  segment.end
                )}\n${segment.text}\n`
            )
            .join("\n") || "";
        break;

      case "vtt":
        content = "WEBVTT\n\n";
        content +=
          transcript.custom
            ?.map(
              (segment) =>
                `${formatTimeVtt(segment.start)} --> ${formatTimeVtt(
                  segment.end
                )}\n${segment.text}\n`
            )
            .join("\n") || "";
        break;

      case "json":
        content = JSON.stringify(transcript, null, 2) || "";
        break;
    }

    downloadFile(content, filename);
  };

  const downloadAllTranscripts = (format: string) => {
    let content = "";
    const filename = `all-transcripts.${format}`;

    switch (format) {
      case "txt":
        content = transcripts
          .map((item) =>
            item.transcript.custom
              ?.map(
                (segment) => `${formatTime(segment.start)} - ${segment.text}`
              )
              .join("\n\n")
          )
          .join("\n\n");
        break;

      case "srt":
        content = transcripts
          .map((item) =>
            item.transcript.custom
              ?.map(
                (segment, i) =>
                  `${i + 1}\n${formatTimeSrt(
                    segment.start
                  )} --> ${formatTimeSrt(segment.end)}\n${segment.text}\n`
              )
              .join("\n")
          )
          .join("\n\n");
        break;

      case "vtt":
        content = "WEBVTT\n\n";
        content += transcripts
          .map((item) =>
            item.transcript.custom
              ?.map(
                (segment) =>
                  `${formatTimeVtt(segment.start)} --> ${formatTimeVtt(
                    segment.end
                  )}\n${segment.text}\n`
              )
              .join("\n")
          )
          .join("\n\n");
        break;

      case "json":
        content = JSON.stringify(
          transcripts.map((item) => item.transcript),
          null,
          2
        );
        break;
    }

    downloadFile(content, filename);
  };

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Download Options</CardTitle>
        <CardDescription>
          Export your transcripts in various formats
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Select value={selectedFormat} onValueChange={setSelectedFormat}>
            <SelectTrigger className="w-full text-left h-12">
              <SelectValue placeholder="Select format" />
            </SelectTrigger>
            <SelectContent>
              {formatOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <div className="flex items-center gap-2">
                    <option.icon className="h-4 w-4" />
                    <div>
                      <div className="font-medium">{option.label}</div>
                      <div className="text-xs text-muted-foreground">
                        {option.description}
                      </div>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() => downloadCurrentTranscript(selectedFormat)}
          disabled={selectedIndex === null}
        >
          <Download className="mr-2 h-4 w-4" />
          Download Selected
        </Button>
      </CardFooter>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() => downloadAllTranscripts(selectedFormat)}
        >
          <DownloadAll className="mr-2 h-4 w-4" />
          Download All
        </Button>
      </CardFooter>
    </Card>
  );
}
