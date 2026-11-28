export interface Post {
  id: string;
  title: string;
  description: string;
  /** ISO 8601 date string, e.g. '2026-07-21' */
  date: string;
  pdfUrl: string;
  contentUrl: string;
  /** AI-generated MP3 narration, e.g. '/post-files/<id>/<id>.mp3'. Omit if the post has no audio yet. */
  audioUrl?: string;
}
