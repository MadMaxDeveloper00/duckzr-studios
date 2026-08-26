"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ArrowRight,
} from "lucide-react";

import Link from "next/link";

import {
  getNews,
} from "@/src/services/newsService";

import type {
  NewsArticle,
} from "@/src/types/news";

export default function LatestNewsSection() {
  // ============================================================
  // DATA
  // ============================================================

  const [news, setNews] =
    useState<NewsArticle[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(false);

  // ============================================================
  // LOAD
  // ============================================================

  useEffect(() => {
    const controller =
      new AbortController();

    async function loadLatestNews() {
      try {
        setLoading(true);

        setError(false);

        const result =
          await getNews(
            controller.signal
          );

        const ordered =
          [...result].sort(
            (a, b) =>
              new Date(
                b.publishedAt
              ).getTime() -
              new Date(
                a.publishedAt
              ).getTime()
          );

        setNews(
          ordered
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
          "Failed to load homepage news:",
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

    loadLatestNews();

    return () => {
      controller.abort();
    };
  }, []);

  // ============================================================
  // FEATURED
  // ============================================================

  const featuredNews =
    useMemo(() => {
      if (news.length === 0) {
        return null;
      }

      return (
        news.find(
          article =>
            article.featured
        ) ??
        news[0]
      );
    }, [news]);

  // ============================================================
  // SIDE NEWS
  // ============================================================

  const sideNews =
    useMemo(() => {
      if (
        !featuredNews
      ) {
        return [];
      }

      return news
        .filter(
          article =>
            article.id !==
            featuredNews.id
        )
        .slice(
          0,
          2
        );
    }, [
      news,
      featuredNews,
    ]);

  // ============================================================
  // DATE
  // ============================================================

  function formatNewsDate(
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
  // EMPTY
  // ============================================================

  const hasNews =
    featuredNews !== null;

  return (
    <section
      className="
        relative
        w-full
        bg-[#efefef]
        py-32
        overflow-hidden
      "
    >

      {/* ====================================================== */}
      {/* TITLE */}
      {/* ====================================================== */}

      <div
        className="
          max-w-[1400px]
          mx-auto
          px-6
          mb-20
        "
      >

        <div
          className="
            leading-none
            uppercase
            font-black
            tracking-tight
          "
        >

          <h2
            className="
              text-[90px]
              text-black/20
              stroke-text
              leading-[50px]
              select-none
              ml-16
            "
          >
            Latest
          </h2>

          <h2
            className="
              text-[90px]
              text-red-600
              leading-[145px]
              left-53
              top-[-70px]
              select-none
              relative
              z-10
            "
          >
            news
          </h2>

          <h2
            className="
              text-[90px]
              text-[#5e5e5e]/50
              stroke-text
              leading-[500px]
              absolute
              left-4
              top-[-35px]
              select-none
              ml-16
            "
          >
            Of DuckzrStudios
          </h2>

        </div>

      </div>

      {/* ====================================================== */}
      {/* LOADING */}
      {/* ====================================================== */}

      {loading && (

        <div
          className="
            max-w-[1400px]
            mx-auto
            px-8
            py-24
            text-center
          "
        >

          <p
            className="
              text-black/40
              uppercase
              tracking-[4px]
              font-black
              text-sm
            "
          >
            Loading latest news
          </p>

        </div>

      )}

      {/* ====================================================== */}
      {/* ERROR */}
      {/* ====================================================== */}

      {!loading &&
       error && (

        <div
          className="
            max-w-[1400px]
            mx-auto
            px-8
            py-24
            text-center
          "
        >

          <h3
            className="
              text-[32px]
              font-black
              uppercase
              text-[#1a1a1a]
            "
          >
            News unavailable
          </h3>

          <p
            className="
              mt-4
              text-black/50
              font-medium
            "
          >
            We couldn&apos;t load the
            latest Duckzr Studios
            updates.
          </p>

        </div>

      )}

      {/* ====================================================== */}
      {/* EMPTY */}
      {/* ====================================================== */}

      {!loading &&
       !error &&
       !hasNews && (

        <div
          className="
            max-w-[1400px]
            mx-auto
            px-8
            py-24
            text-center
          "
        >

          <p
            className="
              text-red-600
              text-xs
              font-black
              uppercase
              tracking-[5px]
            "
          >
            Duckzr Studios
          </p>

          <h3
            className="
              mt-5
              text-[38px]
              leading-none
              font-black
              uppercase
              tracking-[-2px]
              text-[#1a1a1a]
            "
          >
            No news yet.
          </h3>

          <p
            className="
              max-w-[560px]
              mx-auto
              mt-5
              text-black/50
              leading-relaxed
              font-medium
            "
          >
            Our latest announcements,
            development updates and
            studio stories will appear
            here when they&apos;re
            published.
          </p>

        </div>

      )}

      {/* ====================================================== */}
      {/* REAL NEWS */}
      {/* ====================================================== */}

      {!loading &&
       !error &&
       featuredNews && (

        <>
          {/* GRID */}

          <div
            className="
              max-w-[2450px]
              mx-auto
              px-8
              flex
              justify-center
            "
          >

            <div
              className="
                w-full
                flex
                gap-20
                items-start
                justify-center
              "
            >

              {/* ================================================= */}
              {/* FEATURED */}
              {/* ================================================= */}

              <Link
                href={`/news/${featuredNews.slug}`}
                className="
                  group
                  relative
                  w-[980px]
                  shrink-0
                "
              >

                {/* SHADOW PANEL */}

                <div
                  className="
                    absolute
                    bottom-10
                    right-10
                    w-full
                    h-full
                    bg-[#cfcfcf]
                    transition-all
                    duration-500
                    group-hover:bg-red-600
                    group-hover:bottom-[-40px]
                    group-hover:right-[-40px]
                  "
                />

                {/* CARD */}

                <div
                  className="
                    relative
                    z-10
                    bg-[#e3e3e3]
                  "
                >

                  {/* TAG */}

                  <div
                    className="
                      absolute
                      top-0
                      left-0
                      z-20
                      bg-[#5c5c5c]
                      text-white
                      text-sm
                      font-black
                      tracking-widest
                      px-5
                      py-2
                    "
                  >
                    {featuredNews.tag ||
                     featuredNews.category}
                  </div>

                  {/* IMAGE */}

                  <div
                    className="
                      relative
                      overflow-hidden
                    "
                  >

                    {featuredNews.imageUrl ? (

                      <img
                        src={
                          featuredNews.imageUrl
                        }
                        alt={
                          featuredNews.title
                        }
                        className="
                          w-full
                          h-[580px]
                          object-cover
                          transition-transform
                          duration-700
                          group-hover:scale-[1.03]
                        "
                      />

                    ) : (

                      <div
                        className="
                          w-full
                          h-[580px]
                          bg-[#d7d7d7]
                        "
                      />

                    )}

                  </div>

                  {/* CONTENT */}

                  <div className="p-10">

                    {/* AUTHOR */}

                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        text-sm
                        uppercase
                        tracking-wider
                        mb-6
                      "
                    >

                      <span
                        className="
                          text-red-600
                          font-black
                        "
                      >
                        {featuredNews.author}
                      </span>

                      <span
                        className="
                          text-black/60
                          font-bold
                        "
                      >
                        {formatNewsDate(
                          featuredNews.publishedAt
                        )}
                      </span>

                    </div>

                    {/* TITLE */}

                    <h3
                      className="
                        text-[62px]
                        leading-[62px]
                        font-black
                        uppercase
                        text-[#151515]
                        max-w-[760px]
                      "
                    >
                      {featuredNews.title}
                    </h3>

                    {/* DESCRIPTION */}

                    <p
                      className="
                        mt-8
                        text-[22px]
                        text-black/70
                        leading-relaxed
                        max-w-[760px]
                      "
                    >
                      {
                        featuredNews.description
                      }
                    </p>

                  </div>

                  {/* BUTTON */}

                  <div
                    className="
                      absolute
                      right-[-38px]
                      top-155
                      left-220
                      -translate-y-1/2
                      w-[95px]
                      h-[95px]
                      rounded-full
                      bg-white
                      border
                      border-red-500
                      flex
                      items-center
                      justify-center
                      opacity-0
                      scale-75
                      transition-all
                      duration-500
                      group-hover:opacity-100
                      group-hover:scale-100
                    "
                  >

                    <ArrowRight
                      size={44}
                      className="text-red-600"
                    />

                  </div>

                </div>

              </Link>

              {/* ================================================= */}
              {/* SIDE NEWS */}
              {/* ================================================= */}

              <div
                className="
                  w-[430px]
                  flex
                  flex-col
                  gap-16
                  pt-2
                "
              >

                {sideNews.map(
                  article => (

                    <Link
                      key={article.id}
                      href={`/news/${article.slug}`}
                      className="
                        group
                        relative
                        block
                      "
                    >

                      {/* SHADOW */}

                      <div
                        className="
                          absolute
                          bottom-5
                          right-5
                          w-full
                          h-full
                          bg-[#cfcfcf]
                          transition-all
                          duration-500
                          group-hover:bg-red-600
                          group-hover:bottom-[-20px]
                          group-hover:right-[-20px]
                        "
                      />

                      {/* CARD */}

                      <div
                        className="
                          relative
                          z-10
                          bg-[#efefef]
                          transition-colors
                          duration-300
                        "
                      >

                        {/* TAG */}

                        <div
                          className="
                            absolute
                            top-0
                            left-0
                            z-20
                            bg-[#5f5f5f]
                            text-white
                            text-xs
                            font-black
                            tracking-widest
                            px-4
                            py-2
                          "
                        >
                          {article.tag ||
                           article.category}
                        </div>

                        {/* IMAGE */}

                        <div className="overflow-hidden">

                          {article.imageUrl ? (

                            <img
                              src={
                                article.imageUrl
                              }
                              alt={
                                article.title
                              }
                              className="
                                w-full
                                h-[240px]
                                object-cover
                                transition-transform
                                duration-700
                                group-hover:scale-[1.04]
                              "
                            />

                          ) : (

                            <div
                              className="
                                w-full
                                h-[240px]
                                bg-[#d7d7d7]
                              "
                            />

                          )}

                        </div>

                        {/* CONTENT */}

                        <div className="pt-6">

                          {/* AUTHOR */}

                          <div
                            className="
                              flex
                              items-center
                              gap-2
                              text-xs
                              uppercase
                              tracking-widest
                              mb-4
                            "
                          >

                            <span
                              className="
                                text-red-600
                                font-black
                              "
                            >
                              {article.author}
                            </span>

                            <span
                              className="
                                text-black/50
                                font-bold
                              "
                            >
                              {formatNewsDate(
                                article.publishedAt
                              )}
                            </span>

                          </div>

                          {/* TITLE */}

                          <h3
                            className="
                              text-[34px]
                              leading-[38px]
                              font-black
                              uppercase
                              text-[#1a1a1a]
                            "
                          >
                            {article.title}
                          </h3>

                          {/* DESCRIPTION */}

                          <p
                            className="
                              mt-8
                              text-[22px]
                              text-black/70
                              leading-relaxed
                              max-w-[760px]
                            "
                          >
                            {
                              article.description
                            }
                          </p>

                          {/* BUTTON */}

                          <div
                            className="
                              absolute
                              right-[-38px]
                              top-70
                              left-95
                              -translate-y-1/2
                              w-[50px]
                              h-[50px]
                              rounded-full
                              bg-white
                              border
                              border-red-500
                              flex
                              items-center
                              justify-center
                              opacity-0
                              scale-75
                              transition-all
                              duration-500
                              group-hover:opacity-100
                              group-hover:scale-100
                            "
                          >

                            <ArrowRight
                              size={22}
                              className="text-red-600"
                            />

                          </div>

                        </div>

                      </div>

                    </Link>

                  )
                )}

              </div>

            </div>

          </div>

          {/* =================================================== */}
          {/* VIEW ALL */}
          {/* =================================================== */}

          <div
            className="
              mt-24
              flex
              flex-col
              items-center
              justify-center
            "
          >

            <Link
              href="/news"
              className="
                h-[80px]
                px-14
                border
                border-black/30
                flex
                items-center
                justify-center
                gap-6
                uppercase
                tracking-[0.2em]
                text-[18px]
                font-black
                text-[#1a1a1a]
                hover:bg-red-600
                hover:border-red-600
                hover:text-white
                transition-all
                duration-800
              "
            >

              View All News

              <ArrowRight
                size={24}
              />

            </Link>

            <p
              className="
                mt-6
                relative
                top-10
                text-white/80
                text-lg
                bg-black/50
              "
            >
              Stay updated with our
              latest news and
              announcements.
            </p>

          </div>

        </>

      )}

    </section>
  );
}