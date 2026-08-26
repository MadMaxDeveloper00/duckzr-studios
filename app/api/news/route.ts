import {
  NextResponse,
} from "next/server";

const DUCKZR_API =
  "https://duckzr-studios-api-production.up.railway.app";

export const dynamic =
  "force-dynamic";

export async function GET() {
  try {
    const response =
      await fetch(
        `${DUCKZR_API}/api/news`,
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

    if (!response.ok) {
      const errorText =
        await response.text();

      console.error(
        "Duckzr API news error:",
        response.status,
        errorText
      );

      return NextResponse.json(
        {
          message:
            "Unable to load news.",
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
      "News proxy error:",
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