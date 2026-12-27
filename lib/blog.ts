import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

export type BlogPost = {
  slug: string;
  title: string;
  date?: string;
  excerpt: string;
  coverImage?: string;
  content: string;
};

const blogDirectory = path.join(process.cwd(), "public", "blog");

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function getTitle(content: string, slug: string): string {
  const heading = content.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const documentTitle = content.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = stripHtml(heading?.[1] ?? documentTitle?.[1] ?? "");

  return title || slug.replace(/[-_]+/g, " ");
}

function getDate(content: string): string | undefined {
  const match = content.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
  if (!match) return undefined;
  const raw = stripHtml(match[1]);
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) {
    const [year, month, day] = raw.split("-").map(Number);
    const dt = new Date(Date.UTC(year, month - 1, day));
    return dt.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
  }
  return undefined;
}

function getExcerpt(content: string): string {
  const paragraphs = Array.from(content.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi))
    .map((m) => stripHtml(m[1]))
    .filter(Boolean);
  const combined = paragraphs.slice(0, 2).join(" ");
  if (combined.length <= 185) return combined;
  return combined.slice(0, 182).replace(/\s+\S*$/, "") + "...";
}

function getFirstImage(content: string): string | undefined {
  const match = content.match(/<img\b[^>]*\bsrc\s*=\s*(["'])(.*?)\1/i);
  return match?.[2] || undefined;
}

function resolveRelativeUrls(content: string, slug: string): string {
  const baseUrl = new URL(`/blog/${encodeURIComponent(slug)}/`, "https://blog.local");

  return content.replace(
    /(\b(?:src|href|poster)\s*=\s*)(["'])(.*?)\2/gi,
    (attribute, prefix: string, quote: string, value: string) => {
      if (!value || /^(?:[a-z][a-z\d+.-]*:|\/\/|\/|#)/i.test(value)) {
        return attribute;
      }

      const resolved = new URL(value, baseUrl);
      if (resolved.origin !== baseUrl.origin) return attribute;

      return `${prefix}${quote}${resolved.pathname}${resolved.search}${resolved.hash}${quote}`;
    },
  );
}

function cleanBodyHtml(content: string): string {
  // Remove leading <h1> and leading date <h2> so the page header doesn't duplicate them
  return content
    .replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, "")
    .replace(/^\s*<h2\b[^>]*>\s*\d{4}-\d{2}-\d{2}\s*<\/h2>\s*/i, "")
    .replace(/^(?:\s*<br\s*\/?>\s*)+/i, "")
    .trim();
}

function createPost(slug: string, contentPath: string): BlogPost {
  const raw = readFileSync(contentPath, "utf8");
  const resolved = resolveRelativeUrls(raw, slug);

  return {
    slug,
    title: getTitle(resolved, slug),
    date: getDate(resolved),
    excerpt: getExcerpt(resolved),
    coverImage: getFirstImage(resolved),
    content: cleanBodyHtml(resolved),
  };
}

export function getBlogPosts(): BlogPost[] {
  const posts = readdirSync(blogDirectory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(blogDirectory, entry.name);

    if (entry.isDirectory()) {
      const contentPath = path.join(entryPath, "prose.html");
      const hasProse = readdirSync(entryPath, { withFileTypes: true }).some(
        (child) => child.isFile() && child.name === "prose.html",
      );

      return hasProse ? [createPost(entry.name, contentPath)] : [];
    }

    if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
      return [createPost(path.basename(entry.name, path.extname(entry.name)), entryPath)];
    }

    return [];
  });

  return posts.sort((a, b) => {
    const numA = parseInt(a.slug, 10);
    const numB = parseInt(b.slug, 10);
    if (!isNaN(numA) && !isNaN(numB)) {
      return numB - numA;
    }
    return b.slug.localeCompare(a.slug, undefined, { numeric: true });
  });
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return getBlogPosts().find((post) => post.slug === slug);
}
