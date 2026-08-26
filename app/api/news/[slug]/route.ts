import {
  NextRequest,
  NextResponse,
} from "next/server";

const DUCKZR_API =
  "https://duckzr-studios-api-production.up.railway.app";

export const dynamic =
  "force-dynamic";

type RouteContext = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const {
      slug,
    } =
      await context.params;

    if (!slug) {
      return NextResponse.json(
        {
          message:
            "News slug is required.",
        },
        {
          status: 400,
        }
      );
    }

    const response =
      await fetch(
        `${DUCKZR_API}/api/news/${encodeURIComponent(
          slug
        )}`,
        {
          method: "GET",

          headers: {
            Accept:
              "application/json",
          },

          cache:
            "no-store",
        }
      );

    if (response.status === 404) {
      return NextResponse.json(
        {
          message:
            "News article not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (!response.ok) {
      const errorText =
        await response.text();

      console.error(
        "Duckzr API article error:",
        response.status,
        errorText
      );

      return NextResponse.json(
        {
          message:
            "Unable to load article.",
        },
        {
          status:
            response.status,
        }
      );
    }

    const data =
      await response.json();

    return NextResponse.json(
      data,
      {
        status: 200,
        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  }
  catch (error) {
    console.error(
      "News article proxy error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Unable to connect to Duckzr API.",
      },
      {
        status: 500,
      }
    );
  }
}