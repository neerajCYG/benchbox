const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefixes a public-folder asset path with the site's basePath.
 * Needed for raw <img> tags and CSS url() values, which Next.js does not
 * rewrite automatically (only <Link> and next/image do).
 */
export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}
