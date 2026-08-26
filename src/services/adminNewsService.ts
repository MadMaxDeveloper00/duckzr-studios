import type {
  AdminNewsArticle,
  CreateNewsRequest,
  UpdateNewsRequest,
} from "@/src/types/adminNews";

function getAuthHeaders(
  token: string
) {
  return {
    Accept: "application/json",

    "Content-Type":
      "application/json",

    Authorization:
      `Bearer ${token}`,
  };
}

// ============================================================
// GET ALL
// ============================================================

export async function getAdminNews(
  token: string
): Promise<AdminNewsArticle[]> {
  const response =
    await fetch(
      "/api/admin/news",
      {
        method: "GET",

        headers:
          getAuthHeaders(
            token
          ),

        cache:
          "no-store",
      }
    );

  if (!response.ok) {
    throw new Error(
      `Failed to load news: ${response.status}`
    );
  }

  const data =
    await response.json();

  return Array.isArray(data)
    ? data
    : [];
}

// ============================================================
// GET ONE
// ============================================================

export async function getAdminNewsById(
  id: number,
  token: string
): Promise<AdminNewsArticle> {
  const response =
    await fetch(
      `/api/admin/news/${id}`,
      {
        method: "GET",

        headers:
          getAuthHeaders(
            token
          ),

        cache:
          "no-store",
      }
    );

  if (!response.ok) {
    throw new Error(
      `Failed to load article: ${response.status}`
    );
  }

  return response.json();
}

// ============================================================
// CREATE
// ============================================================

export async function createNews(
  request:
    CreateNewsRequest,
  token: string
): Promise<AdminNewsArticle> {
  const response =
    await fetch(
      "/api/admin/news",
      {
        method: "POST",

        headers:
          getAuthHeaders(
            token
          ),

        body:
          JSON.stringify(
            request
          ),
      }
    );

  if (!response.ok) {
    const error =
      await response.text();

    throw new Error(
      error ||
      `Create failed: ${response.status}`
    );
  }

  return response.json();
}

// ============================================================
// UPDATE
// ============================================================

export async function updateNews(
  id: number,
  request:
    UpdateNewsRequest,
  token: string
): Promise<AdminNewsArticle> {
  const response =
    await fetch(
      `/api/admin/news/${id}`,
      {
        method: "PUT",

        headers:
          getAuthHeaders(
            token
          ),

        body:
          JSON.stringify(
            request
          ),
      }
    );

  if (!response.ok) {
    const error =
      await response.text();

    throw new Error(
      error ||
      `Update failed: ${response.status}`
    );
  }

  return response.json();
}

// ============================================================
// DELETE
// ============================================================

export async function deleteNews(
  id: number,
  token: string
): Promise<void> {
  const response =
    await fetch(
      `/api/admin/news/${id}`,
      {
        method:
          "DELETE",

        headers:
          getAuthHeaders(
            token
          ),
      }
    );

  if (!response.ok) {
    throw new Error(
      `Delete failed: ${response.status}`
    );
  }
}

// ============================================================
// PUBLISH
// ============================================================

export async function publishNews(
  id: number,
  token: string
): Promise<AdminNewsArticle> {
  return executeNewsAction(
    id,
    "publish",
    token
  );
}

// ============================================================
// UNPUBLISH
// ============================================================

export async function unpublishNews(
  id: number,
  token: string
): Promise<AdminNewsArticle> {
  return executeNewsAction(
    id,
    "unpublish",
    token
  );
}

// ============================================================
// ARCHIVE
// ============================================================

export async function archiveNews(
  id: number,
  token: string
): Promise<AdminNewsArticle> {
  return executeNewsAction(
    id,
    "archive",
    token
  );
}

// ============================================================
// GENERIC ACTION
// ============================================================

async function executeNewsAction(
  id: number,
  action: string,
  token: string
): Promise<AdminNewsArticle> {
  const response =
    await fetch(
      `/api/admin/news/${id}/${action}`,
      {
        method:
          "POST",

        headers:
          getAuthHeaders(
            token
          ),
      }
    );

  if (!response.ok) {
    const error =
      await response.text();

    throw new Error(
      error ||
      `Action failed: ${response.status}`
    );
  }

  return response.json();
}