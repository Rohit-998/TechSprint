import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const HOST = import.meta.env.VITE_SERVER_URL;
export const GENERATE = `${HOST}/api/v1/image/generate`;
export const POST = `${HOST}/api/v1/posts`;