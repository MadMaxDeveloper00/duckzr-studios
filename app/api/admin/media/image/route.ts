import {
  NextRequest,
  NextResponse,
} from "next/server";

const DUCKZR_API =
  "https://duckzr-studios-api-production.up.railway.app";

export const dynamic =
  "force-dynamic";

export async function POST(
  request: NextRequest
) {
  try {
    const authorization =
      request.headers.get(
        "authorization"
      );

    if (!authorization) {
      return NextResponse.json(
        {
          message:
            "Authorization token is required.",
        },
        {
          status: 401,
        }
      );
    }

    const formData =
      await request.formData();

    const response =
      await fetch(
        `${DUCKZR_API}/api/admin/media/image`,
        {
          method: "POST",

          headers: {
            Authorization:
              authorization,
          },

          body: formData,

          cache: "no-store",
        }
      );

    const body =
      await response.text();

    return new NextResponse(
      body,
      {
        status: response.status,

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
      "Image upload proxy error:",
      error
    );

    return NextResponse.json(
      {
        message:
          "Unable to upload image.",
      },
      {
        status: 500,
      }
    );
  }
}