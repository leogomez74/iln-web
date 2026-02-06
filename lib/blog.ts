export type BlogPost = {
  slug: string;
  date: string;
  author: string;
  key: "1" | "2" | "3";
};

export const BLOG_POSTS: BlogPost[] = [
  {
    key: "1",
    slug: "articulo-1",
    date: "22 Sep 2024",
    author: "ILN",
  },
  {
    key: "2",
    slug: "articulo-2",
    date: "23 Sep 2024",
    author: "ILN",
  },
  {
    key: "3",
    slug: "articulo-3",
    date: "24 Sep 2024",
    author: "ILN",
  },
];

export function pickRandomPosts(count: number): BlogPost[] {
  const copy = [...BLOG_POSTS];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }

  return copy.slice(0, Math.max(0, Math.min(count, copy.length)));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
