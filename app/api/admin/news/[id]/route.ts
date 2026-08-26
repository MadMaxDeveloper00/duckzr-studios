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
    id: string;
  }>;
};

function auth(
  request: NextRequest
) {
  return (
    request.headers.get(
      "authorization"
    ) ?? ""
  );
}

// ============================================================
// GET ONE
// ============================================================

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  const { id } =
    await context.params;

  const response =
    await fetch(
      `${DUCKZR_API}/api/admin/news/${encodeURIComponent(
        id
      )}`,
      {
        method: "GET",

        headers: {
          Accept:
            "application/json",

          Authorization:
            auth(request),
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
      },
    }
  );
}

// ============================================================
// PUT
// ============================================================

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  const { id } =
    await context.params;

  const payload =
    await request.json();

  const response =
    await fetch(
      `${DUCKZR_API}/api/admin/news/${encodeURIComponent(
        id
      )}`,
      {
        method: "PUT",

        headers: {
          Accept:
            "application/json",

          "Content-Type":
            "application/json",

          Authorization:
            auth(request),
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

// ============================================================
// DELETE
// ============================================================

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  const { id } =
    await context.params;

  const response =
    await fetch(
      `${DUCKZR_API}/api/admin/news/${encodeURIComponent(
        id
      )}`,
      {
        method:
          "DELETE",

        headers: {
          Authorization:
            auth(request),
        },

        cache:
          "no-store",
      }
    );

  if (
    response.status ===
    204
  ) {
    return new NextResponse(
      null,
      {
        status: 204,
      }
    );
  }

  const body =
    await response.text();

  return new NextResponse(
    body,
    {
      status:
        response.status,
    }
  );
}