import { put, del } from "@vercel/blob";

const uploadToBlob = async (
  file: File,
  organizationId: string,
  userId: string,
): Promise<{ url: string; pathname: string }> => {
  try {
    const filename = `${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
    const pathname = `org-${organizationId}/user-${userId}/${filename}`;

    const blob = await put(pathname, file, {
      access: "public",
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
    return { url: blob.url, pathname };
  } catch (error) {
    console.error("Blob upload failed:", error);
    throw new Error("Failed to upload file to Blob storage", { cause: error });
  }
};
const deleteFromBlob = async (url: string): Promise<void> => {
  try {
    await del(url, {
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
  } catch (error) {
    console.error("Blob delete failed:", error);
    throw new Error("Failed to delete file from Blob storage", {
      cause: error,
    });
  }
};

export { uploadToBlob, deleteFromBlob };
