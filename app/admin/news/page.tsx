"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Archive,
  CircleX,
  Edit3,
  Eye,
  FilePlus2,
  ImageIcon,
  Loader2,
  Newspaper,
  RefreshCw,
  Send,
  Trash2,
  Upload,
  Video,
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

import {
  uploadNewsImage,
  uploadNewsLogo,
  uploadNewsVideo,
} from "@/src/services/adminMediaService";

import type {
  AdminNewsArticle,
  CreateNewsRequest,
} from "@/src/types/adminNews";

// ============================================================
// FORM
// ============================================================

const EMPTY_FORM: CreateNewsRequest = {
  title: "",
  description: "",
  contentPreview: "",
  content: "",
  category: "Studio",
  game: "Duckzr Studios",
  tag: "DUCKZR STUDIOS",
  type: "article",
  imageUrl: "",
  videoUrl: "",
  videoDurationSeconds: null,
  logoUrl: "",
  author: "Duckzr Studios",
  source: "Duckzr Studios",
  featured: false,
};

// ============================================================
// PAGE
// ============================================================

export default function AdminNewsPage() {
  const [articles, setArticles] =
    useState<AdminNewsArticle[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [uploadingImage, setUploadingImage] =
    useState(false);

  const [uploadingLogo, setUploadingLogo] =
    useState(false);

  const [uploadingVideo, setUploadingVideo] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const [mediaMessage, setMediaMessage] =
    useState("");

  const [editorOpen, setEditorOpen] =
    useState(false);

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [form, setForm] =
    useState<CreateNewsRequest>({
      ...EMPTY_FORM,
    });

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

  function getToken() {
    if (
      typeof window ===
      "undefined"
    ) {
      return "";
    }

    return (
      localStorage.getItem(
        "duckzr_token"
      ) ?? ""
    );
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
    catch (error) {
      console.error(
        "ADMIN NEWS LOAD ERROR:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to load the administrative news feed."
      );
    }
    finally {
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

    setError("");

    setSuccess("");

    setMediaMessage("");

    setEditorOpen(
      true
    );
  }

  function openEdit(
    article: AdminNewsArticle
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

    setError("");

    setSuccess("");

    setMediaMessage("");

    setEditorOpen(
      true
    );
  }

  function closeEditor() {
    if (
      saving ||
      uploadingImage ||
      uploadingLogo ||
      uploadingVideo
    ) {
      return;
    }

    setEditorOpen(
      false
    );

    setEditingId(
      null
    );

    setMediaMessage("");
  }

  // ============================================================
  // FIELD
  // ============================================================

  function setField<
    K extends keyof CreateNewsRequest
  >(
    key: K,
    value: CreateNewsRequest[K]
  ) {
    setForm(
      current => ({
        ...current,
        [key]: value,
      })
    );
  }

  // ============================================================
  // IMAGE UPLOAD
  // ============================================================

  async function handleImageUpload(
    file: File
  ) {
    const token =
      getToken();

    if (!token) {
      setError(
        "You must be signed in."
      );

      return;
    }

    if (
      !file.type.startsWith(
        "image/"
      )
    ) {
      setError(
        "Please select a valid image file."
      );

      return;
    }

    try {
      setUploadingImage(
        true
      );

      setError("");

      setSuccess("");

      setMediaMessage(
        "Uploading cover image..."
      );

      const result =
        await uploadNewsImage(
          file,
          token
        );

      setField(
        "imageUrl",
        result.url
      );

      setMediaMessage(
        "Cover image uploaded successfully."
      );
    }
    catch (error) {
      console.error(
        "IMAGE UPLOAD ERROR:",
        error
      );

      setMediaMessage("");

      setError(
        error instanceof Error
          ? error.message
          : "Unable to upload image."
      );
    }
    finally {
      setUploadingImage(
        false
      );
    }
  }

  // ============================================================
  // LOGO UPLOAD
  // ============================================================

  async function handleLogoUpload(
    file: File
  ) {
    const token =
      getToken();

    if (!token) {
      setError(
        "You must be signed in."
      );

      return;
    }

    if (
      !file.type.startsWith(
        "image/"
      )
    ) {
      setError(
        "Please select a valid logo image."
      );

      return;
    }

    try {
      setUploadingLogo(
        true
      );

      setError("");

      setSuccess("");

      setMediaMessage(
        "Uploading logo..."
      );

      const result =
        await uploadNewsLogo(
          file,
          token
        );

      setField(
        "logoUrl",
        result.url
      );

      setMediaMessage(
        "Logo uploaded successfully."
      );
    }
    catch (error) {
      console.error(
        "LOGO UPLOAD ERROR:",
        error
      );

      setMediaMessage("");

      setError(
        error instanceof Error
          ? error.message
          : "Unable to upload logo."
      );
    }
    finally {
      setUploadingLogo(
        false
      );
    }
  }

  // ============================================================
  // VIDEO UPLOAD
  // ============================================================

  async function handleVideoUpload(
    file: File
  ) {
    const token =
      getToken();

    if (!token) {
      setError(
        "You must be signed in."
      );

      return;
    }

    if (
      !file.type.startsWith(
        "video/"
      )
    ) {
      setError(
        "Please select a valid video file."
      );

      return;
    }

    try {
      setUploadingVideo(
        true
      );

      setError("");

      setSuccess("");

      setMediaMessage(
        "Uploading video..."
      );

      const result =
        await uploadNewsVideo(
          file,
          token
        );

      setField(
        "videoUrl",
        result.url
      );

      setField(
        "videoDurationSeconds",
        Math.round(
          result.duration
        )
      );

      setMediaMessage(
        "Video uploaded successfully."
      );
    }
    catch (error) {
      console.error(
        "VIDEO UPLOAD ERROR:",
        error
      );

      setMediaMessage("");

      setError(
        error instanceof Error
          ? error.message
          : "Unable to upload video."
      );
    }
    finally {
      setUploadingVideo(
        false
      );
    }
  }

  // ============================================================
  // SAVE
  // ============================================================

  async function saveArticle() {
    const token =
      getToken();

    if (!token) {
      setError(
        "You must be signed in."
      );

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

    if (
      !form.description.trim()
    ) {
      setError(
        "Description is required."
      );

      return;
    }

    if (
      !form.content.trim()
    ) {
      setError(
        "Full article content is required."
      );

      return;
    }

    try {
      setSaving(
        true
      );

      setError("");

      setSuccess("");

      if (
        editingId ===
        null
      ) {
        await createNews(
          form,
          token
        );

        setSuccess(
          "Draft created successfully."
        );
      }
      else {
        await updateNews(
          editingId,
          form,
          token
        );

        setSuccess(
          "Article updated successfully."
        );
      }

      setEditorOpen(
        false
      );

      setEditingId(
        null
      );

      setMediaMessage("");

      await loadArticles();
    }
    catch (error) {
      console.error(
        "ADMIN NEWS SAVE ERROR:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : editingId === null
            ? "Unable to create article."
            : "Unable to update article."
      );
    }
    finally {
      setSaving(
        false
      );
    }
  }

  // ============================================================
  // ACTION
  // ============================================================

  async function execute(
    callback: (
      id: number,
      token: string
    ) => Promise<unknown>,

    id: number,

    successMessage:
      string
  ) {
    const token =
      getToken();

    if (!token) {
      setError(
        "You must be signed in."
      );

      return;
    }

    try {
      setError("");

      setSuccess("");

      await callback(
        id,
        token
      );

      setSuccess(
        successMessage
      );

      await loadArticles();
    }
    catch (error) {
      console.error(
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to complete this operation."
      );
    }
  }

  // ============================================================
  // DELETE
  // ============================================================

  async function handleDelete(
    article: AdminNewsArticle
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
      article.id,
      "Article deleted successfully."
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

  function statusClasses(
    status: number
  ) {
    switch (status) {
      case 1:
        return "bg-green-100 text-green-800 border-green-200";

      case 2:
        return "bg-neutral-200 text-neutral-700 border-neutral-300";

      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
    }
  }

  // ============================================================
  // UI
  // ============================================================

  return (
    <main
      className="
        min-h-screen
        bg-[#e9e9e9]
        text-black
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
            border-black/15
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
                text-black
              "
            >
              News Administration
            </h1>

            <p
              className="
                mt-5
                max-w-[700px]
                text-black/65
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
                border-black/25
                bg-white
                text-black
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
              bg-red-50
              text-red-900
              font-bold
            "
          >
            {error}
          </div>
        )}

        {/* SUCCESS */}

        {success && (
          <div
            className="
              mt-8
              p-5
              border-l-4
              border-green-600
              bg-green-50
              text-green-900
              font-bold
            "
          >
            {success}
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
                      : "bg-white text-black border-black/20 hover:border-red-600"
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
              text-black/50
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
                text-black/25
              "
            />

            <h2
              className="
                mt-6
                text-3xl
                font-black
                uppercase
                text-black
              "
            >
              No articles
            </h2>

            <p
              className="
                mt-3
                text-black/60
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
                    border-black/15
                    p-6
                    flex
                    gap-6
                    items-center
                    shadow-sm
                  "
                >

                  {/* IMAGE */}

                  <div
                    className="
                      w-[150px]
                      h-[95px]
                      bg-[#d7d7d7]
                      shrink-0
                      overflow-hidden
                      border
                      border-black/10
                    "
                  >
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
                          h-full
                          object-cover
                        "
                      />
                    ) : (
                      <div
                        className="
                          w-full
                          h-full
                          flex
                          items-center
                          justify-center
                          text-black/30
                        "
                      >
                        <ImageIcon
                          size={26}
                        />
                      </div>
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
                        flex-wrap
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
                        className={`
                          px-2
                          py-1
                          border
                          text-[10px]
                          uppercase
                          font-black
                          tracking-wider
                          ${statusClasses(
                            article.status
                          )}
                        `}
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
                        text-black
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
                        text-black/60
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
                          border-black/20
                          bg-white
                          text-black
                          flex
                          items-center
                          justify-center
                          hover:bg-black
                          hover:text-white
                          transition-colors
                        "
                        title="View article"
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
                        border-black/20
                        bg-white
                        text-black
                        flex
                        items-center
                        justify-center
                        hover:bg-black
                        hover:text-white
                        transition-colors
                      "
                      title="Edit"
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
                            article.id,
                            "Article published successfully."
                          )
                        }
                        title="Publish"
                        className="
                          w-[42px]
                          h-[42px]
                          border
                          border-red-600/30
                          bg-white
                          text-red-600
                          flex
                          items-center
                          justify-center
                          hover:bg-red-600
                          hover:text-white
                          transition-colors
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
                            article.id,
                            "Article moved back to draft."
                          )
                        }
                        title="Unpublish"
                        className="
                          px-4
                          h-[42px]
                          border
                          border-black/20
                          bg-white
                          text-black
                          uppercase
                          text-[10px]
                          font-black
                          hover:bg-black
                          hover:text-white
                          transition-colors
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
                            article.id,
                            "Article archived successfully."
                          )
                        }
                        title="Archive"
                        className="
                          w-[42px]
                          h-[42px]
                          border
                          border-black/20
                          bg-white
                          text-black
                          flex
                          items-center
                          justify-center
                          hover:bg-black
                          hover:text-white
                          transition-colors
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
                        bg-white
                        text-red-600
                        flex
                        items-center
                        justify-center
                        hover:bg-red-600
                        hover:text-white
                        transition-colors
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
              bg-[#ececec]
              text-black
              border
              border-black/20
              shadow-2xl
            "
          >

            {/* HEADER */}

            <div
              className="
                p-7
                border-b
                border-black/15
                flex
                justify-between
                items-center
                bg-white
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
                    text-black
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
                  text-black
                  border
                  border-black/15
                  bg-white
                  hover:bg-black
                  hover:text-white
                  transition-colors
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

              {/* MEDIA SECTION */}

              <div
                className="
                  col-span-2
                  pt-4
                  border-t
                  border-black/15
                "
              >
                <p
                  className="
                    text-sm
                    font-black
                    uppercase
                    tracking-[2px]
                    text-black
                  "
                >
                  Media
                </p>

                <p
                  className="
                    mt-2
                    text-sm
                    text-black/60
                  "
                >
                  Upload the cover image,
                  game or brand logo and
                  optional video.
                </p>
              </div>

              <MediaUploadCard
                title="Cover Image"
                description="Main image used on news cards, homepage and launcher."
                icon={
                  <ImageIcon
                    size={20}
                  />
                }
                accept="image/*"
                uploading={
                  uploadingImage
                }
                previewUrl={
                  form.imageUrl ??
                  ""
                }
                type="image"
                onUpload={
                  handleImageUpload
                }
                onRemove={() =>
                  setField(
                    "imageUrl",
                    ""
                  )
                }
              />

              <MediaUploadCard
                title="Game / Brand Logo"
                description="Logo associated with the game, launcher or Duckzr Studios."
                icon={
                  <ImageIcon
                    size={20}
                  />
                }
                accept="image/*"
                uploading={
                  uploadingLogo
                }
                previewUrl={
                  form.logoUrl ??
                  ""
                }
                type="image"
                onUpload={
                  handleLogoUpload
                }
                onRemove={() =>
                  setField(
                    "logoUrl",
                    ""
                  )
                }
              />

              <div className="col-span-2">
                <MediaUploadCard
                  title="Video"
                  description="Optional trailer, dev update or video associated with the article."
                  icon={
                    <Video
                      size={20}
                    />
                  }
                  accept="video/*"
                  uploading={
                    uploadingVideo
                  }
                  previewUrl={
                    form.videoUrl ??
                    ""
                  }
                  type="video"
                  onUpload={
                    handleVideoUpload
                  }
                  onRemove={() => {
                    setField(
                      "videoUrl",
                      ""
                    );

                    setField(
                      "videoDurationSeconds",
                      null
                    );
                  }}
                />

                {form.videoDurationSeconds != null && (
                  <p
                    className="
                      mt-3
                      text-xs
                      font-bold
                      text-black/60
                    "
                  >
                    Video duration:{" "}
                    {
                      form.videoDurationSeconds
                    }{" "}
                    seconds
                  </p>
                )}
              </div>

              {mediaMessage && (
                <div
                  className="
                    col-span-2
                    border-l-4
                    border-green-600
                    bg-green-50
                    px-4
                    py-3
                    text-sm
                    font-bold
                    text-green-900
                  "
                >
                  {mediaMessage}
                </div>
              )}

              {/* AUTHOR */}

              <div
                className="
                  col-span-2
                  pt-4
                  border-t
                  border-black/15
                "
              >
                <p
                  className="
                    text-sm
                    font-black
                    uppercase
                    tracking-[2px]
                    text-black
                  "
                >
                  Publication
                </p>
              </div>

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
                  col-span-2
                  flex
                  items-center
                  gap-3
                  bg-white
                  border
                  border-black/15
                  px-5
                  h-[56px]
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
                  className="
                    w-4
                    h-4
                    accent-red-600
                  "
                />

                <label
                  htmlFor="featured"
                  className="
                    uppercase
                    font-black
                    text-xs
                    tracking-wider
                    text-black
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
                border-black/15
                p-7
                flex
                justify-end
                gap-3
                bg-white
              "
            >
              <button
                onClick={
                  closeEditor
                }
                disabled={
                  saving ||
                  uploadingImage ||
                  uploadingLogo ||
                  uploadingVideo
                }
                className="
                  h-[50px]
                  px-7
                  border
                  border-black/20
                  bg-white
                  text-black
                  uppercase
                  font-black
                  text-xs
                  disabled:opacity-40
                  hover:bg-black
                  hover:text-white
                  transition-colors
                "
              >
                Cancel
              </button>

              <button
                onClick={
                  saveArticle
                }
                disabled={
                  saving ||
                  uploadingImage ||
                  uploadingLogo ||
                  uploadingVideo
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
                  disabled:cursor-not-allowed
                  hover:bg-black
                  transition-colors
                "
              >
                {saving
                  ? "Saving..."
                  : uploadingImage ||
                    uploadingLogo ||
                    uploadingVideo
                    ? "Waiting for upload..."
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
// MEDIA UPLOAD CARD
// ============================================================

function MediaUploadCard({
  title,
  description,
  icon,
  accept,
  uploading,
  previewUrl,
  type,
  onUpload,
  onRemove,
}: {
  title: string;

  description: string;

  icon: React.ReactNode;

  accept: string;

  uploading: boolean;

  previewUrl: string;

  type:
    | "image"
    | "video";

  onUpload:
    (
      file: File
    ) => Promise<void>;

  onRemove:
    () => void;
}) {
  return (
    <div
      className="
        bg-white
        border
        border-black/15
        p-5
      "
    >
      <div
        className="
          flex
          items-start
          justify-between
          gap-5
        "
      >
        <div
          className="
            flex
            gap-3
          "
        >
          <div
            className="
              w-[42px]
              h-[42px]
              bg-black
              text-white
              flex
              items-center
              justify-center
              shrink-0
            "
          >
            {icon}
          </div>

          <div>
            <h3
              className="
                text-sm
                font-black
                uppercase
                tracking-wider
                text-black
              "
            >
              {title}
            </h3>

            <p
              className="
                mt-1
                text-xs
                leading-relaxed
                text-black/55
              "
            >
              {description}
            </p>
          </div>
        </div>

        {previewUrl && (
          <button
            type="button"
            onClick={
              onRemove
            }
            className="
              text-red-600
              hover:text-red-800
              transition-colors
            "
            title="Remove media"
          >
            <CircleX
              size={19}
            />
          </button>
        )}
      </div>

      {/* PREVIEW */}

      {previewUrl && (
        <div
          className="
            mt-5
            overflow-hidden
            bg-black
            border
            border-black/10
          "
        >
          {type ===
          "image" ? (
            <img
              src={previewUrl}
              alt={title}
              className="
                w-full
                h-[190px]
                object-cover
              "
            />
          ) : (
            <video
              src={previewUrl}
              controls
              className="
                w-full
                max-h-[320px]
                bg-black
              "
            />
          )}
        </div>
      )}

      {/* UPLOAD */}

      <label
        className={`
          mt-5
          h-[46px]
          w-full
          border
          border-black/20
          flex
          items-center
          justify-center
          gap-3
          text-xs
          uppercase
          tracking-wider
          font-black
          text-black
          cursor-pointer
          transition-colors

          ${
            uploading
              ? "opacity-50 pointer-events-none"
              : "hover:bg-black hover:text-white"
          }
        `}
      >
        {uploading ? (
          <>
            <Loader2
              size={16}
              className="animate-spin"
            />

            Uploading...
          </>
        ) : (
          <>
            <Upload
              size={16}
            />

            {previewUrl
              ? "Replace File"
              : "Upload File"}
          </>
        )}

        <input
          type="file"
          accept={accept}
          className="hidden"
          disabled={
            uploading
          }
          onChange={async e => {
            const file =
              e.target.files?.[0];

            if (!file) {
              return;
            }

            await onUpload(
              file
            );

            e.target.value =
              "";
          }}
        />
      </label>

      {previewUrl && (
        <p
          className="
            mt-3
            text-[11px]
            text-black/40
            break-all
          "
        >
          {previewUrl}
        </p>
      )}
    </div>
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
          text-black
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
          text-black
          placeholder:text-black/30
          border
          border-black/20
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
          text-black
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
          text-black
          placeholder:text-black/30
          border
          border-black/20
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
          text-black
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
          text-black
          border
          border-black/20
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