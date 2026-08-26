"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Archive,
  Copy,
  Edit3,
  Eye,
  FilePlus2,
  Newspaper,
  RefreshCw,
  Send,
  Trash2,
  X,
} from "lucide-react";

import {
  archiveNews,
  createNews,
  deleteNews,
  getAdminNews,
  publishNews,
  unpublishNews,
  updateNews,
} from "@/src/services/adminNewsService";

import type {
  AdminNewsArticle,
  CreateNewsRequest,
} from "@/src/types/adminNews";

// ============================================================
// FORM
// ============================================================

const EMPTY_FORM:
  CreateNewsRequest = {
    title: "",

    description: "",

    contentPreview: "",

    content: "",

    category:
      "Studio",

    game:
      "Duckzr Studios",

    tag:
      "DUCKZR STUDIOS",

    type:
      "article",

    imageUrl: "",

    videoUrl: "",

    videoDurationSeconds:
      null,

    logoUrl: "",

    author:
      "Duckzr Studios",

    source:
      "Duckzr Studios",

    featured:
      false,
  };

// ============================================================
// PAGE
// ============================================================

export default function AdminNewsPage() {
  const [articles, setArticles] =
    useState<AdminNewsArticle[]>(
      []
    );

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState("");

  const [editorOpen, setEditorOpen] =
    useState(false);

  const [editingId, setEditingId] =
    useState<number | null>(
      null
    );

  const [form, setForm] =
    useState<CreateNewsRequest>(
      EMPTY_FORM
    );

  const [filter, setFilter] =
    useState<
      "all" |
      "draft" |
      "published" |
      "archived"
    >("all");

  // ============================================================
  // TOKEN
  // ============================================================

  function getToken() 
  {
    if (typeof window ===
      "undefined"
    ) 
    {
      return "";
    }

    const token = localStorage.getItem("duckzr_token");

    console.log("[ADMIN TOKEN]",token
        ? `FOUND (${token.length} chars)`
        : "NOT FOUND");

    return token ?? "";

    return (localStorage.getItem("duckzr_token") ?? "");
  }

  // ============================================================
  // LOAD
  // ============================================================

  async function loadArticles() {
    const token =
      getToken();

    if (!token) {
      setError(
        "You must be signed in to access the news administration."
      );

      setLoading(false);

      return;
    }

    try {
      setLoading(true);

      setError("");

      const result =
        await getAdminNews(
          token
        );

      setArticles(
        result
      );
    }
    catch (error) 
    {
      console.error("ADMIN NEWS LOAD ERROR:",error);

      setError(error instanceof Error
          ? error.message
          : "Unable to load the administrative news feed."
      );
    }
    finally 
    {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadArticles();
  }, []);

  // ============================================================
  // FILTER
  // ============================================================

  const filtered =
    useMemo(() => {
      if (
        filter ===
        "all"
      ) {
        return articles;
      }

      const status =
        filter ===
        "draft"
          ? 0
          : filter ===
              "published"
            ? 1
            : 2;

      return articles.filter(
        article =>
          article.status ===
          status
      );
    }, [
      articles,
      filter,
    ]);

  // ============================================================
  // EDITOR
  // ============================================================

  function openCreate() {
    setEditingId(
      null
    );

    setForm({
      ...EMPTY_FORM,
    });

    setEditorOpen(
      true
    );
  }

  function openEdit(
    article:
      AdminNewsArticle
  ) {
    setEditingId(
      article.id
    );

    setForm({
      title:
        article.title,

      description:
        article.description,

      contentPreview:
        article.contentPreview ??
        "",

      content:
        article.content ??
        "",

      category:
        article.category,

      game:
        article.game,

      tag:
        article.tag,

      type:
        article.type,

      imageUrl:
        article.imageUrl ??
        "",

      videoUrl:
        article.videoUrl ??
        "",

      videoDurationSeconds:
        article.videoDurationSeconds ??
        null,

      logoUrl:
        article.logoUrl ??
        "",

      author:
        article.author,

      source:
        article.source,

      featured:
        article.featured,
    });

    setEditorOpen(
      true
    );
  }

  function closeEditor() {
    if (saving) {
      return;
    }

    setEditorOpen(
      false
    );

    setEditingId(
      null
    );
  }

  // ============================================================
  // FIELD
  // ============================================================

  function setField<
    K extends keyof
      CreateNewsRequest
  >(
    key: K,
    value:
      CreateNewsRequest[K]
  ) {
    setForm(
      current => ({
        ...current,
        [key]:
          value,
      })
    );
  }

  // ============================================================
  // SAVE
  // ============================================================

  async function saveArticle() {
    const token =
      getToken();

    if (!token) {
      return;
    }

    if (
      !form.title.trim()
    ) {
      setError(
        "Title is required."
      );

      return;
    }

    try {
      setSaving(true);

      setError("");

      if (
        editingId ===
        null
      ) {
        await createNews(
          form,
          token
        );
      }
      else {
        await updateNews(
          editingId,
          form,
          token
        );
      }

      setEditorOpen(
        false
      );

      setEditingId(
        null
      );

      await loadArticles();
    }
    catch (error) 
    {
      console.error("ADMIN NEWS SAVE ERROR:",error);

      setError(error instanceof Error
          ? error.message
          : editingId === null
            ? "Unable to create article."
            : "Unable to update article."
      );
    }
    finally 
    {
      setSaving(false);
    }
  }

  // ============================================================
  // ACTION
  // ============================================================

  async function execute(
    callback:
      (
        id: number,
        token: string
      ) =>
        Promise<unknown>,

    id: number
  ) {
    const token =
      getToken();

    if (!token) {
      return;
    }

    try {
      setError("");

      await callback(
        id,
        token
      );

      await loadArticles();
    }
    catch (error) {
      console.error(error);

      setError(
        "Unable to complete this operation."
      );
    }
  }

  // ============================================================
  // DELETE
  // ============================================================

  async function handleDelete(
    article:
      AdminNewsArticle
  ) {
    const confirmed =
      window.confirm(
        `Delete "${article.title}" permanently?`
      );

    if (!confirmed) {
      return;
    }

    await execute(
      deleteNews,
      article.id
    );
  }

  // ============================================================
  // STATUS
  // ============================================================

  function statusName(
    status: number
  ) {
    switch (status) {
      case 1:
        return "Published";

      case 2:
        return "Archived";

      default:
        return "Draft";
    }
  }

  // ============================================================
  // UI
  // ============================================================

  return (
    <main
      className="
        min-h-screen
        bg-[#eeeeee]
        text-[#181818]
        px-10
        py-20
      "
    >
      <div
        className="
          max-w-[1500px]
          mx-auto
        "
      >

        {/* HEADER */}

        <header
          className="
            flex
            items-end
            justify-between
            gap-10
            border-b
            border-black/10
            pb-10
          "
        >
          <div>
            <p
              className="
                text-red-600
                font-black
                uppercase
                tracking-[5px]
                text-xs
              "
            >
              Duckzr Studios
            </p>

            <h1
              className="
                mt-4
                text-[64px]
                leading-none
                font-black
                uppercase
                tracking-[-4px]
              "
            >
              News Administration
            </h1>

            <p
              className="
                mt-5
                max-w-[700px]
                text-black/50
              "
            >
              Create, edit,
              publish and manage
              articles distributed
              across Duckzr Studios.
            </p>
          </div>

          <div
            className="
              flex
              gap-3
            "
          >
            <button
              onClick={
                loadArticles
              }
              className="
                h-[54px]
                px-5
                border
                border-black/20
                flex
                items-center
                gap-3
                font-black
                uppercase
                text-xs
                tracking-wider
                hover:bg-black
                hover:text-white
                transition-colors
              "
            >
              <RefreshCw
                size={17}
              />

              Refresh
            </button>

            <button
              onClick={
                openCreate
              }
              className="
                h-[54px]
                px-6
                bg-red-600
                text-white
                flex
                items-center
                gap-3
                font-black
                uppercase
                text-xs
                tracking-wider
                hover:bg-black
                transition-colors
              "
            >
              <FilePlus2
                size={18}
              />

              New Article
            </button>
          </div>
        </header>

        {/* ERROR */}

        {error && (
          <div
            className="
              mt-8
              p-5
              border-l-4
              border-red-600
              bg-white
              font-bold
            "
          >
            {error}
          </div>
        )}

        {/* FILTERS */}

        <div
          className="
            mt-10
            flex
            gap-2
          "
        >
          {(
            [
              "all",
              "draft",
              "published",
              "archived",
            ] as const
          ).map(
            value => (
              <button
                key={value}
                onClick={() =>
                  setFilter(
                    value
                  )
                }
                className={`
                  px-5
                  h-[44px]
                  uppercase
                  text-xs
                  font-black
                  tracking-wider
                  border
                  transition-colors

                  ${
                    filter ===
                    value
                      ? "bg-black text-white border-black"
                      : "border-black/15 hover:bg-white"
                  }
                `}
              >
                {value}
              </button>
            )
          )}
        </div>

        {/* CONTENT */}

        {loading ? (
          <div
            className="
              py-32
              text-center
              uppercase
              font-black
              tracking-[4px]
              text-black/40
            "
          >
            Loading Articles
          </div>
        ) : filtered.length ===
          0 ? (
          <div
            className="
              py-32
              text-center
            "
          >
            <Newspaper
              size={45}
              className="
                mx-auto
                text-black/20
              "
            />

            <h2
              className="
                mt-6
                text-3xl
                font-black
                uppercase
              "
            >
              No articles
            </h2>

            <p
              className="
                mt-3
                text-black/50
              "
            >
              Create your first
              Duckzr Studios news
              article.
            </p>
          </div>
        ) : (
          <div
            className="
              mt-10
              space-y-4
            "
          >
            {filtered.map(
              article => (
                <article
                  key={
                    article.id
                  }
                  className="
                    bg-white
                    border
                    border-black/10
                    p-6
                    flex
                    gap-6
                    items-center
                  "
                >
                  {/* IMAGE */}

                  <div
                    className="
                      w-[150px]
                      h-[95px]
                      bg-[#dedede]
                      shrink-0
                      overflow-hidden
                    "
                  >
                    {article.imageUrl && (
                      <img
                        src={
                          article.imageUrl
                        }
                        alt={
                          article.title
                        }
                        className="
                          w-full
                          h-full
                          object-cover
                        "
                      />
                    )}
                  </div>

                  {/* INFO */}

                  <div
                    className="
                      flex-1
                      min-w-0
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-3
                        mb-2
                      "
                    >
                      <span
                        className="
                          text-red-600
                          uppercase
                          font-black
                          tracking-wider
                          text-xs
                        "
                      >
                        {
                          article.game
                        }
                      </span>

                      <span
                        className="
                          text-black/40
                          uppercase
                          font-bold
                          text-xs
                        "
                      >
                        {statusName(
                          article.status
                        )}
                      </span>

                      {article.featured && (
                        <span
                          className="
                            bg-black
                            text-white
                            px-2
                            py-1
                            text-[10px]
                            uppercase
                            font-black
                          "
                        >
                          Featured
                        </span>
                      )}
                    </div>

                    <h2
                      className="
                        text-2xl
                        font-black
                        uppercase
                        truncate
                      "
                    >
                      {
                        article.title
                      }
                    </h2>

                    <p
                      className="
                        mt-2
                        text-sm
                        text-black/50
                        line-clamp-1
                      "
                    >
                      {
                        article.description
                      }
                    </p>
                  </div>

                  {/* ACTIONS */}

                  <div
                    className="
                      flex
                      gap-2
                      shrink-0
                    "
                  >
                    {article.status ===
                      1 && (
                      <a
                        href={`/news/${article.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          w-[42px]
                          h-[42px]
                          border
                          border-black/15
                          flex
                          items-center
                          justify-center
                          hover:bg-black
                          hover:text-white
                        "
                      >
                        <Eye
                          size={17}
                        />
                      </a>
                    )}

                    <button
                      onClick={() =>
                        openEdit(
                          article
                        )
                      }
                      className="
                        w-[42px]
                        h-[42px]
                        border
                        border-black/15
                        flex
                        items-center
                        justify-center
                        hover:bg-black
                        hover:text-white
                      "
                    >
                      <Edit3
                        size={17}
                      />
                    </button>

                    {article.status !==
                      1 && (
                      <button
                        onClick={() =>
                          execute(
                            publishNews,
                            article.id
                          )
                        }
                        title="Publish"
                        className="
                          w-[42px]
                          h-[42px]
                          border
                          border-black/15
                          flex
                          items-center
                          justify-center
                          hover:bg-red-600
                          hover:text-white
                        "
                      >
                        <Send
                          size={17}
                        />
                      </button>
                    )}

                    {article.status ===
                      1 && (
                      <button
                        onClick={() =>
                          execute(
                            unpublishNews,
                            article.id
                          )
                        }
                        title="Unpublish"
                        className="
                          px-4
                          h-[42px]
                          border
                          border-black/15
                          uppercase
                          text-[10px]
                          font-black
                          hover:bg-black
                          hover:text-white
                        "
                      >
                        Unpublish
                      </button>
                    )}

                    {article.status !==
                      2 && (
                      <button
                        onClick={() =>
                          execute(
                            archiveNews,
                            article.id
                          )
                        }
                        title="Archive"
                        className="
                          w-[42px]
                          h-[42px]
                          border
                          border-black/15
                          flex
                          items-center
                          justify-center
                          hover:bg-black
                          hover:text-white
                        "
                      >
                        <Archive
                          size={17}
                        />
                      </button>
                    )}

                    <button
                      onClick={() =>
                        handleDelete(
                          article
                        )
                      }
                      title="Delete"
                      className="
                        w-[42px]
                        h-[42px]
                        border
                        border-red-600/30
                        text-red-600
                        flex
                        items-center
                        justify-center
                        hover:bg-red-600
                        hover:text-white
                      "
                    >
                      <Trash2
                        size={17}
                      />
                    </button>
                  </div>
                </article>
              )
            )}
          </div>
        )}
      </div>

      {/* ====================================================== */}
      {/* EDITOR */}
      {/* ====================================================== */}

      {editorOpen && (
        <div
          className="
            fixed
            inset-0
            z-[999]
            bg-black/70
            overflow-y-auto
            px-6
            py-12
          "
        >
          <div
            className="
              max-w-[1050px]
              mx-auto
              bg-[#f4f4f4]
              border
              border-black/15
            "
          >
            {/* EDITOR HEADER */}

            <div
              className="
                p-7
                border-b
                border-black/10
                flex
                justify-between
                items-center
              "
            >
              <div>
                <p
                  className="
                    text-red-600
                    text-xs
                    font-black
                    uppercase
                    tracking-[3px]
                  "
                >
                  Editor
                </p>

                <h2
                  className="
                    text-3xl
                    uppercase
                    font-black
                    mt-1
                  "
                >
                  {editingId ===
                  null
                    ? "New Article"
                    : "Edit Article"}
                </h2>
              </div>

              <button
                onClick={
                  closeEditor
                }
                className="
                  w-[44px]
                  h-[44px]
                  flex
                  items-center
                  justify-center
                  hover:bg-black
                  hover:text-white
                "
              >
                <X
                  size={20}
                />
              </button>
            </div>

            {/* FORM */}

            <div
              className="
                p-8
                grid
                grid-cols-2
                gap-6
              "
            >
              <Field
                label="Title"
                value={
                  form.title
                }
                onChange={value =>
                  setField(
                    "title",
                    value
                  )
                }
                full
              />

              <TextArea
                label="Description"
                value={
                  form.description
                }
                onChange={value =>
                  setField(
                    "description",
                    value
                  )
                }
                full
                rows={3}
              />

              <TextArea
                label="Launcher Preview"
                value={
                  form.contentPreview ??
                  ""
                }
                onChange={value =>
                  setField(
                    "contentPreview",
                    value
                  )
                }
                full
                rows={4}
              />

              <TextArea
                label="Full Article"
                value={
                  form.content
                }
                onChange={value =>
                  setField(
                    "content",
                    value
                  )
                }
                full
                rows={12}
              />

              <Field
                label="Category"
                value={
                  form.category
                }
                onChange={value =>
                  setField(
                    "category",
                    value
                  )
                }
              />

              <Field
                label="Game"
                value={
                  form.game
                }
                onChange={value =>
                  setField(
                    "game",
                    value
                  )
                }
              />

              <Field
                label="Tag"
                value={
                  form.tag
                }
                onChange={value =>
                  setField(
                    "tag",
                    value
                  )
                }
              />

              <SelectField
                label="Type"
                value={
                  form.type
                }
                onChange={value =>
                  setField(
                    "type",
                    value
                  )
                }
              />

              <Field
                label="Image URL"
                value={
                  form.imageUrl ??
                  ""
                }
                onChange={value =>
                  setField(
                    "imageUrl",
                    value
                  )
                }
              />

              <Field
                label="Video URL"
                value={
                  form.videoUrl ??
                  ""
                }
                onChange={value =>
                  setField(
                    "videoUrl",
                    value
                  )
                }
              />

              <Field
                label="Logo URL"
                value={
                  form.logoUrl ??
                  ""
                }
                onChange={value =>
                  setField(
                    "logoUrl",
                    value
                  )
                }
              />

              <Field
                label="Author"
                value={
                  form.author
                }
                onChange={value =>
                  setField(
                    "author",
                    value
                  )
                }
              />

              <Field
                label="Source"
                value={
                  form.source
                }
                onChange={value =>
                  setField(
                    "source",
                    value
                  )
                }
              />

              <div
                className="
                  flex
                  items-center
                  gap-3
                  pt-7
                "
              >
                <input
                  id="featured"
                  type="checkbox"
                  checked={
                    form.featured
                  }
                  onChange={e =>
                    setField(
                      "featured",
                      e.target.checked
                    )
                  }
                />

                <label
                  htmlFor="featured"
                  className="
                    uppercase
                    font-black
                    text-xs
                    tracking-wider
                  "
                >
                  Featured article
                </label>
              </div>
            </div>

            {/* FOOTER */}

            <div
              className="
                border-t
                border-black/10
                p-7
                flex
                justify-end
                gap-3
              "
            >
              <button
                onClick={
                  closeEditor
                }
                className="
                  h-[50px]
                  px-7
                  border
                  border-black/20
                  uppercase
                  font-black
                  text-xs
                "
              >
                Cancel
              </button>

              <button
                onClick={
                  saveArticle
                }
                disabled={
                  saving
                }
                className="
                  h-[50px]
                  px-8
                  bg-red-600
                  text-white
                  uppercase
                  font-black
                  text-xs
                  disabled:opacity-40
                "
              >
                {saving
                  ? "Saving..."
                  : editingId ===
                    null
                    ? "Create Draft"
                    : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

// ============================================================
// FIELD
// ============================================================

function Field({
  label,
  value,
  onChange,
  full = false,
}: {
  label: string;

  value: string;

  onChange:
    (
      value: string
    ) => void;

  full?: boolean;
}) {
  return (
    <label
      className={
        full
          ? "col-span-2"
          : ""
      }
    >
      <span
        className="
          block
          mb-2
          uppercase
          font-black
          text-xs
          tracking-wider
        "
      >
        {label}
      </span>

      <input
        value={value}
        onChange={e =>
          onChange(
            e.target.value
          )
        }
        className="
          w-full
          h-[50px]
          bg-white
          border
          border-black/15
          px-4
          outline-none
          focus:border-red-600
        "
      />
    </label>
  );
}

// ============================================================
// TEXTAREA
// ============================================================

function TextArea({
  label,
  value,
  onChange,
  rows,
  full = false,
}: {
  label: string;

  value: string;

  onChange:
    (
      value: string
    ) => void;

  rows: number;

  full?: boolean;
}) {
  return (
    <label
      className={
        full
          ? "col-span-2"
          : ""
      }
    >
      <span
        className="
          block
          mb-2
          uppercase
          font-black
          text-xs
          tracking-wider
        "
      >
        {label}
      </span>

      <textarea
        rows={rows}
        value={value}
        onChange={e =>
          onChange(
            e.target.value
          )
        }
        className="
          w-full
          resize-y
          bg-white
          border
          border-black/15
          p-4
          outline-none
          focus:border-red-600
        "
      />
    </label>
  );
}

// ============================================================
// TYPE
// ============================================================

function SelectField({
  label,
  value,
  onChange,
}: {
  label: string;

  value: string;

  onChange:
    (
      value: string
    ) => void;
}) {
  return (
    <label>
      <span
        className="
          block
          mb-2
          uppercase
          font-black
          text-xs
          tracking-wider
        "
      >
        {label}
      </span>

      <select
        value={value}
        onChange={e =>
          onChange(
            e.target.value
          )
        }
        className="
          w-full
          h-[50px]
          bg-white
          border
          border-black/15
          px-4
          outline-none
          focus:border-red-600
        "
      >
        <option value="article">
          Article
        </option>

        <option value="announcement">
          Announcement
        </option>

        <option value="patch_notes">
          Patch Notes
        </option>

        <option value="video">
          Video
        </option>

        <option value="event">
          Event
        </option>

        <option value="development">
          Development
        </option>

        <option value="release">
          Release
        </option>

        <option value="esports">
          Esports
        </option>

        <option value="system">
          System
        </option>
      </select>
    </label>
  );
}