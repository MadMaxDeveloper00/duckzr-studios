export type NewsStatus =
  | 0
  | 1
  | 2;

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

export interface AdminNewsArticle 
{
  id: number;

  slug: string;

  title: string;

  description: string;

  contentPreview?: string | null;

  content: string;

  category: string;

  game: string;

  tag: string;

  type: NewsContentType | string;

  imageUrl?: string | null;

  videoUrl?: string | null;

  videoDurationSeconds?: number | null;

  logoUrl?: string | null;

  author: string;

  source: string;

  featured: boolean;

  status: NewsStatus;

  createdAt: string;

  updatedAt: string;

  publishedAt?: string | null;

  articleUrl?: string | null;
}

export interface CreateNewsRequest 
{
  title: string;

  description: string;

  contentPreview?: string | null;

  content: string;

  category: string;

  game: string;

  tag: string;

  type: string;

  imageUrl?: string | null;

  videoUrl?: string | null;

  videoDurationSeconds?: number | null;

  logoUrl?: string | null;

  author: string;

  source: string;

  featured: boolean;
}

export type UpdateNewsRequest =
  CreateNewsRequest;