import {
  NextRequest,
  NextResponse,
} from "next/server";

const DUCKZR_API =
  "https://duckzr-studios-api-production.up.railway.app";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(
  request: NextRequest,
  context: RouteContext
) {
  const { id } =
    await context.params;

  const response =
    await fetch(
      `${DUCKZR_API}/api/admin/news/${encodeURIComponent(
        id
      )}/unpublish`,
      {
        method: "POST",

        headers: {
          Accept:
            "application/json",

          Authorization:
            request.headers.get(
              "authorization"
            ) ?? "",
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