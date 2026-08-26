export type UploadedImage = {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
};

export type UploadedVideo = {
  url: string;
  publicId: string;
  duration: number;
  width: number;
  height: number;
  format: string;
};

async function uploadFile<T>(
  endpoint: string,
  file: File,
  token: string
): Promise<T> {
  const formData = new FormData();

  formData.append("file", file);

  const response = await fetch(
    endpoint,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  const text = await response.text();

  if (!response.ok) {
    throw new Error(
      text || `Upload failed: ${response.status}`
    );
  }

  return JSON.parse(text);
}

export function uploadNewsImage(
  file: File,
  token: string
) {
  return uploadFile<UploadedImage>(
    "/api/admin/media/image",
    file,
    token
  );
}

export function uploadNewsLogo(
  file: File,
  token: string
) {
  return uploadFile<UploadedImage>(
    "/api/admin/media/logo",
    file,
    token
  );
}

export function uploadNewsVideo(
  file: File,
  token: string
) {
  return uploadFile<UploadedVideo>(
    "/api/admin/media/video",
    file,
    token
  );
}