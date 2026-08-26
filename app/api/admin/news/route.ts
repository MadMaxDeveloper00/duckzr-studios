import {
  NextRequest,
  NextResponse,
} from "next/server";

const DUCKZR_API =
  "https://duckzr-studios-api-production.up.railway.app";

export const dynamic =
  "force-dynamic";

function authorization(
  request: NextRequest
) {
  return (
    request.headers.get(
      "authorization"
    ) ?? ""
  );
}

// ============================================================
// GET
// ============================================================

export async function GET(
  request: NextRequest
) {
  try {
    const response =
      await fetch(
        `${DUCKZR_API}/api/admin/news`,
        {
          method: "GET",

          headers: {
            Accept:
              "application/json",

            Authorization:
              authorization(
                request
              ),
          },

          cache:
            "no-store",
        }
      );

    const body =
      await response.text();

    return new NextResponse(
      body,
      {
        status:
          response.status,

        headers: {
          "Content-Type":
            response.headers.get(
              "content-type"
            ) ??
            "application/json",

          "Cache-Control":
            "no-store",
        },
      }
    );
  }
  catch (error) {
    console.error(
      "Admin news GET error:",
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

// ============================================================
// POST
// ============================================================

export async function POST(
  request: NextRequest
) {
  try {
    const payload =
      await request.json();

    const response =
      await fetch(
        `${DUCKZR_API}/api/admin/news`,
        {
          method: "POST",

          headers: {
            Accept:
              "application/json",

            "Content-Type":
              "application/json",

            Authorization:
              authorization(
                request
              ),
          },

          body:
            JSON.stringify(
              payload
            ),

          cache:
            "no-store",
        }
      );

    const body =
      await response.text();

    return new NextResponse(
      body,
      {
        status:
          response.status,

        headers: {
          "Content-Type":
            response.headers.get(
              "content-type"
            ) ??
            "application/json",
        },
      }
    );
  }
  catch (error) {
    console.error(
      "Admin news POST error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Unable to create article.",
      },
      {
        status: 500,
      }
    );
  }
}