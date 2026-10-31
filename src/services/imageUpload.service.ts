import { put } from "@vercel/blob";
import { randomUUID } from "crypto";
import path from "path";

export async function uploadImageToBlob(
  file: Express.Multer.File
): Promise<string> {
  const extension = path.extname(file.originalname).toLowerCase();

  const allowedExtensions = [
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".gif",
  ];

  if (!allowedExtensions.includes(extension)) {
    throw new Error("Unsupported image extension");
  }

  const blob = await put(
    `uploads/${randomUUID()}${extension}`,
    file.buffer,
    {
      access: "public",
      contentType: file.mimetype,
      addRandomSuffix: true,
    }
  );

  return blob.url;
}