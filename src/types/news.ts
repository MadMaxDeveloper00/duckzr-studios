export type NewsContentType =
  | "article"
  | "announcement"
  | "patch_notes"
  | "video"
  | "event"
  | "development"
  | "release"
  | "esports"
  | "system";

export interface NewsArticle 
{
  id: number;
  slug: string;

  title: string;
  description: string;

  contentPreview?: string | null;
  content?: string | null;

  category: string;
  game: string;
  tag: string;

  type: NewsContentType;

  imageUrl?: string | null;
  videoUrl?: string | null;
  videoDurationSeconds?: number | null;

  logoUrl?: string | null;

  author: string;
  source: string;

  publishedAt: string;

  featured: boolean;

  articleUrl?: string | null;
}