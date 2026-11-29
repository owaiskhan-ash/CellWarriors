import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Resolve a public asset path.
 *
 * The web build serves from the domain root, so "/space/x.jpg" is fine. A
 * Capacitor WebView loads the bundle from https://localhost, and with a
 * relative base the document may sit in a subdirectory, where a root-absolute
 * path resolves outside the bundled files and 404s. Stripping the leading
 * slash keeps it relative to the document in both cases.
 */
export const asset = (path: string): string =>
  path.startsWith("/") ? `.${path}` : path;
