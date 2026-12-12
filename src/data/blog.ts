import type { BlogPost } from "@/types";
import { articles } from "@/content/blog";
import { BLOG_CATEGORIES } from "@/content/blog/types";
import { editorialAuthor } from "@/content/blog/authors";
import { readingTime } from "@/content/blog/utils";

/**
 * Lightweight card data for every article, newest first. Server-side only —
 * pass to client components as props rather than importing this module there.
 */
export const blogPosts: BlogPost[] = articles
  .map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    author: editorialAuthor.shortName,
    date: a.datePublished,
    readingTime: `${readingTime(a)} min`,
    keywords: [a.primaryKeyword, ...a.relatedKeywords],
  }))
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export const blogCategories = ["All", ...BLOG_CATEGORIES];
