"use client";

import Link from "next/link";
import { Calendar, User } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useI18n } from "@/i18n/I18nProvider";
import { BLOG_POSTS } from "@/lib/blog";

export default function BlogPage() {
  const { t } = useI18n();

  return (
    <main>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="grid gap-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("blog.title")}</h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{t("blog.subtitle")}</p>
        </div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <Card className="h-full overflow-hidden transition-colors group-hover:bg-destructive group-hover:text-destructive-foreground">
                <div className="aspect-[16/10] w-full bg-muted transition-colors group-hover:bg-destructive/20" />
                <CardHeader>
                  <CardTitle className="text-xl">{t(`blog.posts.${post.key}.title`)}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground group-hover:text-destructive-foreground/80">
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="size-4" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <User className="size-4" />
                      {post.author}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground group-hover:text-destructive-foreground/90">
                    {t(`blog.posts.${post.key}.excerpt`)}
                  </p>
                </CardContent>
                <CardFooter>
                  <span className="text-sm font-medium">{t("blog.readMore")}</span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
