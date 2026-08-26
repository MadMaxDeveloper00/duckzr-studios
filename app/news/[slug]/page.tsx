"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  UserRound,
  Tag,
  Play,
} from "lucide-react";

import Link from "next/link";

import {
  useParams,
} from "next/navigation";

import {
  getNewsBySlug,
} from "@/src/services/newsService";

import type {
  NewsArticle,
} from "@/src/types/news";

export default function NewsArticlePage() {
  const params =
    useParams<{
      slug: string;
    }>();

  const slug =
    params?.slug;

  const [article, setArticle] =
    useState<NewsArticle | null>(
      null
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  // ============================================================
  // LOAD ARTICLE
  // ============================================================

  useEffect(() => {
    if (!slug) {
      return;
    }

    const controller =
      new AbortController();

    async function loadArticle() {
      try {
        setLoading(true);

        setError(false);

        const result =
          await getNewsBySlug(
            slug,
            controller.signal
          );

        setArticle(
          result
        );
      }
      catch (error) {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }

        console.error(
          "Failed to load article:",
          error
        );

        setError(true);
      }
      finally {
        if (
          !controller.signal.aborted
        ) {
          setLoading(false);
        }
      }
    }

    loadArticle();

    return () => {
      controller.abort();
    };
  }, [slug]);

  // ============================================================
  // DATE
  // ============================================================

  function formatDate(
    value: string
  ) {
    const date =
      new Date(value);

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return "";
    }

    return new Intl.DateTimeFormat(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    ).format(date);
  }

  // ============================================================
  // VIDEO DURATION
  // ============================================================

  function formatDuration(
    seconds?: number | null
  ) {
    if (!seconds) {
      return "";
    }

    const minutes =
      Math.floor(
        seconds / 60
      );

    const remaining =
      seconds % 60;

    return `${minutes}:${remaining
      .toString()
      .padStart(2, "0")}`;
  }

  // ============================================================
  // LOADING
  // ============================================================

  if (loading) {
    return (
      <main
        className="
          min-h-screen
          bg-[#efefef]
          flex
          items-center
          justify-center
        "
      >
        <p
          className="
            uppercase
            tracking-[5px]
            text-sm
            font-black
            text-black/40
          "
        >
          Loading Article
        </p>
      </main>
    );
  }

  // ============================================================
  // ERROR
  // ============================================================

  if (error) {
    return (
      <main
        className="
          min-h-screen
          bg-[#efefef]
          flex
          items-center
          justify-center
          px-8
        "
      >
        <div className="text-center">
          <p
            className="
              text-red-600
              uppercase
              tracking-[5px]
              text-xs
              font-black
            "
          >
            Duckzr Studios
          </p>

          <h1
            className="
              mt-5
              text-[46px]
              font-black
              uppercase
              text-black
              tracking-[-2px]
            "
          >
            Article unavailable
          </h1>

          <p
            className="
              mt-5
              text-black/50
            "
          >
            We couldn&apos;t load this
            article right now.
          </p>

          <Link
            href="/news"
            className="
              inline-flex
              items-center
              gap-3
              mt-10
              uppercase
              font-black
              tracking-widest
              text-black
              hover:text-red-600
              transition-colors
            "
          >
            <ArrowLeft size={18}/>

            Back to news
          </Link>
        </div>
      </main>
    );
  }

  // ============================================================
  // NOT FOUND
  // ============================================================

  if (!article) {
    return (
      <main
        className="
          min-h-screen
          bg-[#efefef]
          flex
          items-center
          justify-center
          px-8
        "
      >
        <div className="text-center">
          <p
            className="
              text-red-600
              uppercase
              tracking-[5px]
              text-xs
              font-black
            "
          >
            404
          </p>

          <h1
            className="
              mt-5
              text-[46px]
              font-black
              uppercase
              text-black
              tracking-[-2px]
            "
          >
            Article not found
          </h1>

          <p
            className="
              mt-5
              text-black/50
            "
          >
            This story may have been
            removed, archived or never
            published.
          </p>

          <Link
            href="/news"
            className="
              inline-flex
              items-center
              gap-3
              mt-10
              uppercase
              font-black
              tracking-widest
              text-black
              hover:text-red-600
              transition-colors
            "
          >
            <ArrowLeft size={18}/>

            Back to news
          </Link>
        </div>
      </main>
    );
  }

  // ============================================================
  // ARTICLE
  // ============================================================

  return (
    <main
      className="
        min-h-screen
        bg-[#efefef]
        text-[#151515]
        overflow-hidden
      "
    >

      {/* ====================================================== */}
      {/* HERO */}
      {/* ====================================================== */}

      <section
        className="
          relative
          w-full
          pt-32
          pb-20
        "
      >

        <div
          className="
            max-w-[1500px]
            mx-auto
            px-10
          "
        >

          {/* BACK */}

          <Link
            href="/news"
            className="
              inline-flex
              items-center
              gap-3
              uppercase
              font-black
              tracking-[2px]
              text-sm
              text-black/60
              hover:text-red-600
              transition-colors
              mb-16
            "
          >
            <ArrowLeft size={18}/>

            All News
          </Link>

          {/* META */}

          <div
            className="
              flex
              flex-wrap
              gap-4
              items-center
              mb-8
            "
          >

            <span
              className="
                bg-red-600
                text-white
                px-4
                py-2
                uppercase
                tracking-widest
                text-xs
                font-black
              "
            >
              {article.category}
            </span>

            <span
              className="
                flex
                items-center
                gap-2
                text-black/50
                uppercase
                tracking-wider
                text-xs
                font-bold
              "
            >
              <Tag size={14}/>

              {article.game}
            </span>

          </div>

          {/* TITLE */}

          <h1
            className="
              max-w-[1200px]
              text-[82px]
              leading-[0.9]
              font-black
              uppercase
              tracking-[-5px]
              text-black
            "
          >
            {article.title}
          </h1>

          {/* DESCRIPTION */}

          <p
            className="
              max-w-[900px]
              mt-10
              text-[22px]
              leading-relaxed
              text-black/60
              font-medium
            "
          >
            {article.description}
          </p>

          {/* AUTHOR */}

          <div
            className="
              flex
              flex-wrap
              items-center
              gap-6
              mt-10
              pt-8
              border-t
              border-black/10
              text-sm
            "
          >

            <span
              className="
                flex
                items-center
                gap-2
                font-black
                text-red-600
                uppercase
                tracking-wider
              "
            >
              <UserRound size={16}/>

              {article.author}
            </span>

            <span
              className="
                flex
                items-center
                gap-2
                font-bold
                text-black/45
                uppercase
                tracking-wider
              "
            >
              <CalendarDays size={16}/>

              {formatDate(
                article.publishedAt
              )}
            </span>

          </div>

        </div>

      </section>

      {/* ====================================================== */}
      {/* MEDIA */}
      {/* ====================================================== */}

      {(article.imageUrl ||
        article.videoUrl) && (

        <section
          className="
            max-w-[1600px]
            mx-auto
            px-10
          "
        >

          <div
            className="
              relative
              overflow-hidden
              bg-black
            "
          >

            {article.videoUrl ? (

              <div className="relative">

                <video
                  src={article.videoUrl}
                  poster={
                    article.imageUrl ??
                    undefined
                  }
                  controls
                  className="
                    w-full
                    max-h-[820px]
                    object-cover
                  "
                />

                {article.videoDurationSeconds ? (

                  <div
                    className="
                      absolute
                      top-5
                      right-5
                      flex
                      items-center
                      gap-2
                      bg-black/70
                      text-white
                      px-4
                      py-2
                      font-black
                      text-xs
                      tracking-wider
                    "
                  >
                    <Play size={13}/>

                    {formatDuration(
                      article.videoDurationSeconds
                    )}
                  </div>

                ) : null}

              </div>

            ) : (

              <img
                src={article.imageUrl!}
                alt={article.title}
                className="
                  w-full
                  max-h-[820px]
                  object-cover
                "
              />

            )}

          </div>

        </section>

      )}

      {/* ====================================================== */}
      {/* ARTICLE BODY */}
      {/* ====================================================== */}

      <section
        className="
          max-w-[1220px]
          mx-auto
          px-10
          pt-24
          pb-32
        "
      >

        {/* CONTENT PREVIEW */}

        {article.contentPreview && (

          <p
            className="
              text-[27px]
              leading-[1.55]
              font-bold
              text-black/80
              border-l-[6px]
              border-red-600
              pl-8
              mb-16
            "
          >
            {article.contentPreview}
          </p>

        )}

        {/* FULL CONTENT */}

        <div
          className="
            text-[20px]
            leading-[1.9]
            text-black/75
            whitespace-pre-line
          "
        >
          {article.content}
        </div>

        {/* FOOTER */}

        <div
          className="
            mt-24
            pt-12
            border-t
            border-black/10
            flex
            items-center
            justify-between
            gap-10
            flex-wrap
          "
        >

          <div>

            <p
              className="
                text-xs
                uppercase
                tracking-[4px]
                font-black
                text-red-600
              "
            >
              Published by
            </p>

            <p
              className="
                mt-2
                text-2xl
                font-black
                uppercase
              "
            >
              {article.source}
            </p>

          </div>

          <Link
            href="/news"
            className="
              group
              h-[64px]
              px-10
              border
              border-black
              flex
              items-center
              gap-5
              uppercase
              font-black
              tracking-[2px]
              hover:bg-red-600
              hover:text-white
              hover:border-red-600
              transition-all
              duration-500
            "
          >
            More News

            <ArrowRight
              size={20}
              className="
                transition-transform
                group-hover:translate-x-1
              "
            />
          </Link>

        </div>

      </section>

    </main>
  );
}