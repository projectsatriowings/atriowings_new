import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

const STORAGE_ROOT = path.resolve(
  process.cwd(),
  process.env.STORAGE_LOCAL_DIR || "./storage"
);

export const RESUME_MAX_BYTES = 5 * 1024 * 1024; // 5 MB
export const IMAGE_MAX_BYTES = 8 * 1024 * 1024; // 8 MB

export const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const ALLOWED_RESUME_MIMES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

export const ALLOWED_IMAGE_EXTENSIONS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".svg",
] as const;
export const ALLOWED_IMAGE_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
] as const;

function isS3Driver(): boolean {
  return process.env.FILE_STORAGE_DRIVER === "s3";
}

function getS3Client(): { client: S3Client; bucket: string } {
  const bucket = process.env.S3_BUCKET;
  const region = process.env.S3_REGION || "ap-south-1";
  const accessKeyId = process.env.S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
  const endpoint = process.env.S3_ENDPOINT || undefined;

  if (!bucket || !accessKeyId || !secretAccessKey) {
    throw new Error(
      "S3_BUCKET, S3_ACCESS_KEY_ID, and S3_SECRET_ACCESS_KEY are required when FILE_STORAGE_DRIVER=s3."
    );
  }

  const client = new S3Client({
    region,
    endpoint,
    forcePathStyle: Boolean(endpoint),
    credentials: { accessKeyId, secretAccessKey },
  });

  return { client, bucket };
}

function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_{2,}/g, "_")
    .slice(0, 100);
}

function verifyResumeMagicBytes(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 4) return false;
  if (ext === ".pdf") {
    return buffer.subarray(0, 4).toString("ascii") === "%PDF";
  }
  if (ext === ".doc") {
    return (
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }
  if (ext === ".docx") {
    return buffer[0] === 0x50 && buffer[1] === 0x4b;
  }
  return false;
}

function verifyImageMagicBytes(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 4) return false;
  if (ext === ".jpg" || ext === ".jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (ext === ".png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (ext === ".webp") {
    return (
      buffer.length >= 12 &&
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (ext === ".svg") {
    const head = buffer.subarray(0, 512).toString("utf8").toLowerCase();
    const hasSvg = head.includes("<svg");
    const hasScript = /<script|on\w+\s*=|javascript:/i.test(
      buffer.toString("utf8")
    );
    return hasSvg && !hasScript;
  }
  return false;
}

async function putObjectBytes(
  storageKey: string,
  buffer: Buffer,
  contentType: string
): Promise<void> {
  if (isS3Driver()) {
    const { client, bucket } = getS3Client();
    await client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: storageKey,
        Body: buffer,
        ContentType: contentType,
      })
    );
    return;
  }

  const normalized = path.normalize(storageKey).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullPath = path.resolve(STORAGE_ROOT, normalized);
  if (!fullPath.startsWith(STORAGE_ROOT)) {
    throw new Error("Invalid storage path.");
  }
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, buffer);
}

export async function savePrivateResume(file: File): Promise<{
  storageKey: string;
  filename: string;
  mimeType: string;
  size: number;
}> {
  if (!file || file.size === 0) {
    throw new Error("Resume file is required.");
  }
  if (file.size > RESUME_MAX_BYTES) {
    throw new Error("Resume file must be 5 MB or smaller.");
  }

  const ext = path.extname(file.name).toLowerCase();
  if (
    !ALLOWED_RESUME_EXTENSIONS.includes(
      ext as (typeof ALLOWED_RESUME_EXTENSIONS)[number]
    )
  ) {
    throw new Error("Only PDF, DOC, and DOCX resume files are allowed.");
  }

  if (
    file.type &&
    !ALLOWED_RESUME_MIMES.includes(
      file.type as (typeof ALLOWED_RESUME_MIMES)[number]
    ) &&
    file.type !== "application/octet-stream"
  ) {
    throw new Error("Invalid resume MIME type.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!verifyResumeMagicBytes(buffer, ext)) {
    throw new Error("Resume file content does not match its file extension.");
  }

  const safeName = sanitizeFilename(path.basename(file.name, ext));
  const uniqueId = crypto.randomBytes(12).toString("hex");
  const storageKey = `resumes/${Date.now()}-${uniqueId}-${safeName}${ext}`;
  const mimeType =
    file.type ||
    (ext === ".pdf"
      ? "application/pdf"
      : ext === ".doc"
      ? "application/msword"
      : "application/vnd.openxmlformats-officedocument.wordprocessingml.document");

  await putObjectBytes(storageKey, buffer, mimeType);

  return {
    storageKey,
    filename: `${safeName}${ext}`,
    mimeType,
    size: buffer.length,
  };
}

export async function readPrivateFile(storageKey: string): Promise<Buffer> {
  const normalized = path.normalize(storageKey).replace(/^(\.\.(\/|\\|$))+/, "");

  if (isS3Driver()) {
    const { client, bucket } = getS3Client();
    const res = await client.send(
      new GetObjectCommand({
        Bucket: bucket,
        Key: normalized.replace(/\\/g, "/"),
      })
    );
    if (!res.Body) {
      throw new Error("File not found in object storage.");
    }
    const bytes = await res.Body.transformToByteArray();
    return Buffer.from(bytes);
  }

  const fullPath = path.resolve(STORAGE_ROOT, normalized);
  if (!fullPath.startsWith(STORAGE_ROOT)) {
    throw new Error("Invalid storage path.");
  }
  return fs.readFile(fullPath);
}

export async function saveMediaAssetFile(
  file: File,
  category = "general"
): Promise<{
  storageKey: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
}> {
  if (!file || file.size === 0) {
    throw new Error("Image file is required.");
  }
  if (file.size > IMAGE_MAX_BYTES) {
    throw new Error("Image file must be 8 MB or smaller.");
  }

  const ext = path.extname(file.name).toLowerCase();
  if (
    !ALLOWED_IMAGE_EXTENSIONS.includes(
      ext as (typeof ALLOWED_IMAGE_EXTENSIONS)[number]
    )
  ) {
    throw new Error("Only JPG, JPEG, PNG, WEBP, and safe SVG files are allowed.");
  }
  if (
    file.type &&
    !ALLOWED_IMAGE_MIMES.includes(
      file.type as (typeof ALLOWED_IMAGE_MIMES)[number]
    )
  ) {
    throw new Error("Invalid image MIME type.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!verifyImageMagicBytes(buffer, ext)) {
    throw new Error("Image content failed validation or contains unsafe markup.");
  }

  const safeCategory = category.replace(/[^a-zA-Z0-9_-]/g, "") || "general";
  const safeName = sanitizeFilename(path.basename(file.name, ext));
  const uniqueId = crypto.randomBytes(10).toString("hex");
  const filename = `${Date.now()}-${uniqueId}-${safeName}${ext}`;
  const storageKey = `media/${safeCategory}/${filename}`;
  const mimeType = file.type || "application/octet-stream";

  await putObjectBytes(storageKey, buffer, mimeType);

  return {
    storageKey,
    url: `/api/media/${safeCategory}/${filename}`,
    filename: `${safeName}${ext}`,
    mimeType,
    size: buffer.length,
  };
}

export async function deleteStoredFile(storageKey: string): Promise<void> {
  const normalized = path.normalize(storageKey).replace(/^(\.\.(\/|\\|$))+/, "");

  if (isS3Driver()) {
    try {
      const { client, bucket } = getS3Client();
      await client.send(
        new DeleteObjectCommand({
          Bucket: bucket,
          Key: normalized.replace(/\\/g, "/"),
        })
      );
    } catch {
      // Ignore if already deleted
    }
    return;
  }

  const fullPath = path.resolve(STORAGE_ROOT, normalized);
  if (!fullPath.startsWith(STORAGE_ROOT)) return;
  try {
    await fs.unlink(fullPath);
  } catch {
    // Ignore if already deleted
  }
}
