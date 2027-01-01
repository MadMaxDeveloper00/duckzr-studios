"use client";
import Header from "@/components/layout/Header";

import Link from "next/link";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronDown,
  ArrowRight,
  Search,
} from "lucide-react";

import {
  getNews,
} from "@/src/services/newsService";

import type {
  NewsArticle,
} from "@/src/types/news";

const INITIAL_VISIBLE_NEWS = 12;

export default function NewsSection() {
  // ============================================================
  // DATA
  // ============================================================

  const [news, setNews] =
    useState<NewsArticle[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  // ============================================================
  // FILTERS
  // ============================================================

  const [authorOpen, setAuthorOpen] = useState(false);

  const [gameOpen, setGameOpen] = useState(false);

  const [selectedAuthor, setSelectedAuthor] = useState("All Authors");

  const [selectedGame, setSelectedGame] = useState("All Games");

  const [search, setSearch] = useState("");

  // ============================================================
  // PAGINATION / VIEW MORE
  // ============================================================

  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_NEWS);

  // ============================================================
  // LOAD
  // ============================================================

  useEffect(() => {
    const controller =
      new AbortController();

    async function loadNews() {
      try {
        setLoading(true);

        setError(null);

        const result =
          await getNews(
            controller.signal
          );

        const publishedNews =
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
          publishedNews
        );
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }

        console.error(
          "Failed to load news:",
          error
        );

        setError(
          "News could not be loaded."
        );
      } finally {
        if (
          !controller.signal.aborted
        ) {
          setLoading(false);
        }
      }
    }

    loadNews();

    return () => {
      controller.abort();
    };
  }, []);

  // ============================================================
  // AUTHORS
  // ============================================================

  const authors =
    useMemo(() => {
      const uniqueAuthors =
        new Set(
          news
            .map(
              item =>
                item.author?.trim()
            )
            .filter(Boolean)
        );

      return [
        "All Authors",
        ...Array.from(
          uniqueAuthors
        ),
      ];
    }, [news]);

  // ============================================================
  // GAMES
  // ============================================================

  const games =
    useMemo(() => {
      const uniqueGames =
        new Set(
          news
            .map(
              item =>
                item.game?.trim()
            )
            .filter(Boolean)
        );

      return [
        "All Games",
        ...Array.from(
          uniqueGames
        ),
      ];
    }, [news]);

  // ============================================================
  // FILTERED NEWS
  // ============================================================

  const filteredNews =
    useMemo(() => {
      const normalizedSearch =
        search
          .trim()
          .toLowerCase();

      return news.filter(
        article => {
          const matchAuthor =
            selectedAuthor ===
              "All Authors" ||
            article.author ===
              selectedAuthor;

          const matchGame =
            selectedGame ===
              "All Games" ||
            article.game ===
              selectedGame;

          const matchSearch =
            normalizedSearch
              .length === 0 ||
            article.title
              .toLowerCase()
              .includes(
                normalizedSearch
              ) ||
            article.description
              .toLowerCase()
              .includes(
                normalizedSearch
              ) ||
            article.category
              .toLowerCase()
              .includes(
                normalizedSearch
              ) ||
            article.game
              .toLowerCase()
              .includes(
                normalizedSearch
              );

          return (
            matchAuthor &&
            matchGame &&
            matchSearch
          );
        }
      );
    }, [
      news,
      search,
      selectedAuthor,
      selectedGame,
    ]);

  // ============================================================
  // RESET VIEW MORE AFTER FILTER
  // ============================================================

  useEffect(() => {
    setVisibleCount(
      INITIAL_VISIBLE_NEWS
    );
  }, [
    search,
    selectedAuthor,
    selectedGame,
  ]);

  // ============================================================
  // VISIBLE NEWS
  // ============================================================

  const visibleNews =
    filteredNews.slice(
      0,
      visibleCount
    );

  const canLoadMore =
    visibleCount <
    filteredNews.length;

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
  // VIEW MORE
  // ============================================================

  function handleViewMore() {
    setVisibleCount(
      current =>
        current +
        INITIAL_VISIBLE_NEWS
    );
  }

  return (<><Header/><section
      className="
        relative
        w-full
        bg-[#ececec]
        py-28
        overflow-hidden
      "
    >

      {/* ====================================================== */}
      {/* TOP TITLE */}
      {/* ====================================================== */}

      <div
        className="
          max-w-[1600px]
          relative
          left-30
          bottom-10
          select-none
          mx-auto
          px-10
          mb-16
        "
      >

        <h2
          className="
            text-[72px]
            leading-[0.85]
            font-black
            uppercase
            text-[#4b4b4b]
            tracking-[-4px]
          "
        >
          All
        </h2>

        <h2
          className="
            text-[72px]
            leading-[0.85]
            font-black
            uppercase
            absolute
            z-10
            top-6
            left-15
            text-red-600
            [-webkit-text-stroke:1.5px_black]
            tracking-[-4px]
            ml-16
          "
        >
          News Of
        </h2>

        <h2
          className="
            text-[72px]
            leading-[0.85]
            font-black
            relative
            uppercase
            text-[#4b4b4b]
            tracking-[-4px]
            ml-16
          "
        >
          Duckzr Studios
        </h2>

      </div>

      {/* ====================================================== */}
      {/* FILTERS */}
      {/* ====================================================== */}

      {!loading &&
       !error &&
       news.length > 0 && (

        <div
          className="
            max-w-[1600px]
            mx-auto
            px-10
            mb-14
            relative
            left-200
            flex
            flex-wrap
            gap-5
            items-center
          "
        >

          {/* SEARCH */}

          <div
            className="
              flex
              items-center
              gap-3
              h-[62px]
              min-w-[320px]
              px-5
              border border-black/10
              bg-white
            "
          >

            <Search
              size={20}
              className="text-black/50"
            />

            <input
              type="text"
              placeholder="Search news..."
              value={search}
              onChange={e =>
                setSearch(
                  e.target.value
                )
              }
              className="
                w-full
                bg-transparent
                outline-none
                text-black
                font-medium
              "
            />

          </div>

          {/* AUTHOR FILTER */}

          <div className="relative">

            <button
              type="button"
              onClick={() => {
                setAuthorOpen(
                  value => !value
                );

                setGameOpen(false);
              }}
              className="
                flex
                items-center
                justify-between
                gap-8
                w-[280px]
                h-[62px]
                px-5
                bg-white
                border border-black/10
                text-black
                font-bold
                uppercase
                tracking-wide
              "
            >

              <span>
                {selectedAuthor}
              </span>

              <ChevronDown
                size={22}
                className={`
                  transition-transform
                  ${
                    authorOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />

            </button>

            {authorOpen && (

              <div
                className="
                  absolute
                  top-[60px]
                  left-0
                  w-full
                  bg-white
                  border border-black/10
                  shadow-2xl
                  z-50
                  p-3
                  grid
                  grid-cols-2
                  gap-2
                "
              >

                {authors.map(
                  author => (

                    <button
                      type="button"
                      key={author}
                      onClick={() => {
                        setSelectedAuthor(
                          author
                        );

                        setAuthorOpen(
                          false
                        );
                      }}
                      className="
                        h-[48px]
                        px-3
                        text-left
                        text-sm
                        font-semibold
                        text-black/70
                        hover:bg-red-500
                        hover:text-white
                        transition-all
                      "
                    >
                      {author}
                    </button>

                  )
                )}

              </div>
            )}

          </div>

          {/* GAME FILTER */}

          <div className="relative">

            <button
              type="button"
              onClick={() => {
                setGameOpen(
                  value => !value
                );

                setAuthorOpen(false);
              }}
              className="
                flex
                items-center
                justify-between
                gap-8
                w-[240px]
                h-[62px]
                px-5
                bg-white
                border border-black/10
                text-black
                font-bold
                uppercase
                tracking-wide
              "
            >

              <span>
                {selectedGame}
              </span>

              <ChevronDown
                size={22}
                className={`
                  transition-transform
                  ${
                    gameOpen
                      ? "rotate-180"
                      : ""
                  }
                `}
              />

            </button>

            {gameOpen && (

              <div
                className="
                  absolute
                  top-[60px]
                  left-0
                  w-full
                  bg-white
                  border border-black/10
                  shadow-2xl
                  z-50
                  p-3
                  grid
                  grid-cols-2
                  gap-2
                "
              >

                {games.map(
                  game => (

                    <button
                      type="button"
                      key={game}
                      onClick={() => {
                        setSelectedGame(
                          game
                        );

                        setGameOpen(
                          false
                        );
                      }}
                      className="
                        h-[48px]
                        px-3
                        text-left
                        text-sm
                        font-semibold
                        text-black/70
                        hover:bg-red-500
                        hover:text-white
                        transition-all
                      "
                    >
                      {game}
                    </button>

                  )
                )}

              </div>
            )}

          </div>

          {/* TOTAL */}

          <div
            className="
              ml-auto
              text-black/50
              font-semibold
              uppercase
              tracking-wider
              text-sm
            "
          >
            {filteredNews.length}{" "}
            {filteredNews.length === 1
              ? "Article"
              : "Articles"}
          </div>

        </div>

      )}

      {/* ====================================================== */}
      {/* LOADING */}
      {/* ====================================================== */}

      {loading && (

        <div
          className="
            max-w-[1600px]
            mx-auto
            px-10
            py-32
            text-center
          "
        >

          <p
            className="
              text-black/40
              uppercase
              tracking-[4px]
              text-sm
              font-black
            "
          >
            Loading News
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
            max-w-[1600px]
            mx-auto
            px-10
            py-32
            text-center
          "
        >

          <h3
            className="
              text-[32px]
              font-black
              uppercase
              text-black
            "
          >
            News unavailable
          </h3>

          <p
            className="
              mt-4
              text-black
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
      {/* EMPTY DATABASE */}
      {/* ====================================================== */}

      {!loading &&
       !error &&
       news.length === 0 && (

        <div
          className="
            max-w-[1600px]
            mx-auto
            px-10
            py-32
            text-center
          "
        >

          <p
            className="
              text-red-600
              font-black
              text-xs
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
              text-black
              tracking-[-2px]
            "
          >
            Nothing published yet.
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
            Studio announcements,
            development updates,
            releases and stories will
            appear here as soon as
            they&apos;re published.
          </p>

        </div>

      )}

      {/* ====================================================== */}
      {/* NO SEARCH RESULTS */}
      {/* ====================================================== */}

      {!loading &&
       !error &&
       news.length > 0 &&
       filteredNews.length === 0 && (

        <div
          className="
            max-w-[1600px]
            mx-auto
            px-10
            py-28
            text-center
          "
        >

          <h3
            className="
              text-[30px]
              font-black
              uppercase
              text-black
            "
          >
            No results found
          </h3>

          <p
            className="
              mt-4
              text-black/50
            "
          >
            Try another search,
            author or game.
          </p>

        </div>

      )}

      {/* ====================================================== */}
      {/* NEWS GRID */}
      {/* ====================================================== */}

      {!loading &&
       !error &&
       visibleNews.length > 0 && (

        <div
          className="
            max-w-[1600px]
            mx-auto
            px-10
            relative
            left-100
            top-12
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            gap-10
          "
        >

          {visibleNews.map(
            article => (

              <article
                key={article.id}
                className="
                  group
                  relative
                "
              >

                {/* SHADOW */}

                <div
                  className="
                    absolute
                    top-5
                    left-5
                    w-full
                    h-full
                    bg-[#d5d5d5]
                    transition-all
                    duration-500
                    group-hover:bg-red-600
                    group-hover:top-[-22]
                    group-hover:left-[-22]
                  "
                />

                {/* CARD */}

                <div
                  className="
                    relative
                    bg-[#f5f5f5]
                    z-10
                    h-full
                    flex
                    flex-col
                  "
                >

                  {/* CATEGORY */}

                  <div
                    className="
                      absolute
                      top-[-15px]
                      left-0
                      bg-[#5d5d5d]
                      text-white
                      px-4
                      py-2
                      font-black
                      uppercase
                      text-xs
                      tracking-widest
                      z-20
                    "
                  >
                    {article.category}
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
                          h-[250px]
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
                          h-[250px]
                          bg-[#dedede]
                        "
                      />

                    )}

                  </div>

                  {/* CONTENT */}

                  <div
                    className="
                      p-6
                      flex
                      flex-col
                      flex-1
                    "
                  >

                    <div
                      className="
                        flex
                        flex-wrap
                        gap-2
                        text-xs
                        uppercase
                        tracking-widest
                        font-black
                        mb-4
                      "
                    >

                      <span className="text-red-600">
                        {article.author}
                      </span>

                      <span className="text-black/50">
                        {formatNewsDate(
                          article.publishedAt
                        )}
                      </span>

                    </div>

                    <h3
                      className="
                        text-[30px]
                        leading-[1]
                        font-black
                        uppercase
                        text-black
                        tracking-[-1px]
                      "
                    >
                      {article.title}
                    </h3>

                    <p
                      className="
                        mt-5
                        text-black/65
                        leading-relaxed
                      "
                    >
                      {
                        article.description
                      }
                    </p>

                    {/* BUTTON */}

                    <Link
                      href={`/news/${article.slug}`}
                      className="
                        mt-auto
                        pt-8
                        flex
                        items-center
                        gap-3
                        uppercase
                        font-black
                        tracking-widest
                        text-sm
                        text-black
                        group-hover:text-red-600
                        transition-colors
                      "
                    >

                      Read More

                      <ArrowRight
                        size={18}
                        className="
                          transition-transform
                          group-hover:translate-x-1
                        "
                      />

                    </Link>

                  </div>

                </div>

              </article>

            )
          )}

        </div>

      )}

      {/* ====================================================== */}
      {/* VIEW MORE */}
      {/* ====================================================== */}

      {!loading &&
       !error &&
       canLoadMore && (

        <div
          className="
            max-w-[1600px]
            mx-auto
            relative
            text-center
            button-center
            left-110
            top-25
            px-10
            mt-20
            flex
            justify-center
          "
        >

          <button
            type="button"
            onClick={
              handleViewMore
            }
            className="
              group
              relative
              overflow-hidden
              h-[72px]
              w-[300px]
              px-12
              border
              border-black
              text-black
              font-black
              uppercase
              tracking-[3px]
            "
          >

            <div
              className="
                absolute
                inset-0
                bg-red-600
                translate-x-[-100%]
                transition-transform
                duration-800
                group-hover:translate-x-0
              "
            />

            <span
              className="
                relative
                z-10
                transition-colors
                duration-800
                group-hover:text-white
              "
            >
              View More News
            </span>

          </button>

        </div>

      )}

    </section></>); }
