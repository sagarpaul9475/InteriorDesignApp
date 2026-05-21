import jwt, { JwtPayload } from "jsonwebtoken";
import { generateComponents } from "@uploadthing/react";
//import type { OurFileRouter } from "../app/api/uploadthing/core";

const JWT_SECRET = process.env.JWT_SECRET as string;

// 🔐 Get User ID from Token
const getIdByToken = async (token: any) => {
  try {
    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined");
    }

    const decoded = jwt.verify(token?.value, JWT_SECRET) as JwtPayload;

    if (!decoded || typeof decoded === "string") {
      throw new Error("Invalid token");
    }

    return decoded._id;
  } catch (error) {
    throw new Error(`No token: ${error}`);
  }
};

export default getIdByToken;

// ⚠️ Error Handler
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  } else if (
    error &&
    typeof error === "object" &&
    "message" in error
  ) {
    return String((error as any).message);
  } else if (typeof error === "string") {
    return error;
  } else {
    return "Something went wrong";
  }
}

// 📅 Format Date (DD MMM YYYY)
export function formatDateInDMY(inputDate: string): string {
  const date = new Date(inputDate);

  if (isNaN(date.getTime())) return "";

  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  return date.toLocaleDateString(undefined, options);
}

// 📅 Format Date (Full format)
export function formatDMY(date: string, weekday?: boolean) {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  if (weekday) {
    options.weekday = "short";
  }

  return new Date(date).toLocaleDateString(undefined, options);
}

// ☁️ UploadThing Components
//export const { UploadButton, UploadDropzone, Uploader } =
  //generateComponents<OurFileRouter>();