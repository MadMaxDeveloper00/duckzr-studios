import type 
{
  NewsArticle,
} 

from "@/src/types/news";

export async function getNews(signal?: AbortSignal): Promise<NewsArticle[]> 
{
  const response = await fetch("/api/news",
      {
        method: "GET",

        headers: 
        {
          Accept: "application/json",
        },

        cache: "no-store",

        signal,
      }
    );

  if (!response.ok) 
  {
    throw new Error(`Failed to load news: ${response.status}`);
  }

  const data = await response.json();

  return Array.isArray(data)
    ? data
    : [];
}

export async function getNewsBySlug(slug: string,signal?: AbortSignal): Promise<NewsArticle | null> 
{
  const response = await fetch(`/api/news/${encodeURIComponent(slug)}`,
      {
        method: "GET",

        headers: 
        {
          Accept: "application/json",
        },
        
        cache: "no-store",

        signal,
      }
    );

  if (response.status === 404) 
  {
    return null;
  }

  if (!response.ok) 
  {
    throw new Error(`Failed to load article: ${response.status}`);
  }

  return await response.json();
}