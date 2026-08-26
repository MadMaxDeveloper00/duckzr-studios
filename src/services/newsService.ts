import type { NewsArticle } from "@/src/types/news";

export async function getNews(
  signal?: AbortSignal
): Promise<NewsArticle[]> {
  const response = await fetch("/api/news", {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new Error(
      `Failed to load news: ${response.status}`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    return [];
  }

  return data;
}