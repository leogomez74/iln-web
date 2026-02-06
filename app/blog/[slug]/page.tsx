"use client";

import Link from "next/link";
import { Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";
import { getPostBySlug } from "@/lib/blog";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { t } = useI18n();
  const post = getPostBySlug(params.slug);

  if (!post) {
    return (
      <main>
        <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
          <h1 className="text-2xl font-semibold tracking-tight">{t("blog.notFound.title")}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{t("blog.notFound.description")}</p>
          <div className="mt-6">
            <Button asChild>
              <Link href="/blog">{t("blog.back")}</Link>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main>
      <article>
        <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
          <p className="text-xs font-medium tracking-widest text-muted-foreground">{t("blog.sectionLabel")}</p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {t(`blog.posts.${post.key}.title`)}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Calendar className="size-4" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-2">
              <User className="size-4" />
              {post.author}
            </span>
          </div>

          <div className="mt-8 aspect-[16/10] w-full rounded-md bg-muted" />

          <div className="mt-8 grid gap-4 text-sm leading-relaxed text-foreground">
            <p>{t(`blog.posts.${post.key}.content.p1`)}</p>
            <p>{t(`blog.posts.${post.key}.content.p2`)}</p>
            <p>{t(`blog.posts.${post.key}.content.p3`)}</p>
          </div>

          <div className="mt-10">
            <Button asChild variant="outline">
              <Link href="/blog">{t("blog.back")}</Link>
            </Button>
          </div>
        </div>
      </article>
    </main>
  );
}
