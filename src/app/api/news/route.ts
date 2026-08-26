import {
  NextResponse,
} from "next/server";

const API_URL = "https://duckzr-studios-api-production.up.railway.app";

export async function GET() {
  try {
    const response = await fetch(`${API_URL}/api/news`,
        {
          method: "GET",

          headers: {Accept:"application/json",
          },

          cache: "no-store",
        }
      );

    if (!response.ok) {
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
      }
    );
  }
  catch (error) {
    console.error(
      "News API proxy error:",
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