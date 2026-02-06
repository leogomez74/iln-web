"use client";

import Link from "next/link";
import {
  Calendar,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  FileText,
  Heart,
  Mail,
  MessageSquare,
  Phone,
  Scale,
  ScrollText,
  Shield,
  User,
} from "lucide-react";
import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n/I18nProvider";
import { pickRandomPosts } from "@/lib/blog";

export default function Home() {
  const { t } = useI18n();

  const services = React.useMemo(
    () => [
      {
        id: "penal",
        href: "/servicios/penal",
        Icon: Shield,
        titleKey: "home.areas.penal.title",
        descriptionKey: "home.areas.penal.description",
        image: "penal.webp",
      },
      {
        id: "divorcio",
        href: "https://www.divorcio.cr",
        Icon: Heart,
        titleKey: "home.areas.divorcio.title",
        descriptionKey: "home.areas.divorcio.description",
        image: "familia.jpg",
        external: true,
      },
      {
        id: "fideicomiso",
        href: "https://www.fideicomiso.cr",
        Icon: Scale,
        titleKey: "home.areas.fideicomisos.title",
        descriptionKey: "home.areas.fideicomisos.description",
        image: "guarantee-trust.jpg",
        external: true,
      },
      {
        id: "laboral",
        href: "/servicios/laboral",
        Icon: Briefcase,
        titleKey: "home.areas.laboral.title",
        descriptionKey: "home.areas.laboral.description",
        image: "mediation.jpg",
      },
      {
        id: "notariado",
        href: "/servicios/notariado",
        Icon: FileText,
        titleKey: "home.areas.notariado.title",
        descriptionKey: "home.areas.notariado.description",
        image: "corporate.jpg",
      },
      {
        id: "testamentario",
        href: "https://www.testamento.cr",
        Icon: ScrollText,
        titleKey: "home.areas.testamentario.title",
        descriptionKey: "home.areas.testamentario.description",
        image: "trust.jpg",
        external: true,
      },
    ],
    []
  );

  const featuredPosts = React.useMemo(() => pickRandomPosts(3), []);

  const getSlideSrc = React.useCallback(
    (id: string, variant: "desktop" | "tablet" | "mobile") => {
      const size = variant === "desktop" ? "001" : variant === "tablet" ? "002" : "003";
      return `/images/slider/${id}.${size}.webp`;
    },
    []
  );

  const slides = React.useMemo(
    () => [
      { id: "001", alt: "" },
      { id: "002", alt: "" },
      // Add more images here, e.g.:
      // { id: "003", alt: "" },
    ],
    []
  );

  const [activeSlide, setActiveSlide] = React.useState(0);

  const goPrev = React.useCallback(() => {
    setActiveSlide((i) => (i - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goNext = React.useCallback(() => {
    setActiveSlide((i) => (i + 1) % slides.length);
  }, [slides.length]);

  return (
    <main>
      <section className="relative w-full overflow-hidden">
        <div className="relative w-full sm:h-[70vh] sm:min-h-[480px]">
          <picture className="absolute inset-0">
            <source
              media="(max-width: 639px)"
              srcSet={getSlideSrc(slides[activeSlide]?.id ?? "001", "mobile")}
            />
            <source
              media="(min-width: 640px) and (max-width: 1023px)"
              srcSet={getSlideSrc(slides[activeSlide]?.id ?? "001", "tablet")}
            />
            <img
              src={getSlideSrc(slides[activeSlide]?.id ?? "001", "desktop")}
              alt={slides[activeSlide]?.alt ?? ""}
              className="h-full w-full object-cover"
              loading="eager"
            />
          </picture>
          <div className="absolute inset-0 bg-foreground/45" />

          <div className="relative z-10 flex items-start pt-28 pb-10 sm:absolute sm:inset-0 sm:items-center sm:py-0">
            <div className="mx-auto w-full max-w-6xl px-4">
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className="order-2 text-center sm:order-1 lg:text-left">
                  <p className="text-xs font-medium tracking-widest text-primary-foreground/80">
                    {t("nav.contacto")}
                  </p>
                  <h1 className="mt-3 text-balance text-3xl font-medium tracking-tight text-primary-foreground drop-shadow sm:text-5xl">
                    {t("home.hero.title")}
                  </h1>
                  <p className="mt-3 text-pretty text-sm text-primary-foreground/90 drop-shadow sm:mt-4 sm:text-base">
                    {t("home.hero.subtitle")}
                  </p>

                  <div className="mt-6 flex justify-center lg:justify-start">
                    <Button asChild variant="destructive" className="rounded-full px-8">
                      <Link href="/#penal">{t("home.hero.primary")}</Link>
                    </Button>
                  </div>
                </div>

                <Card className="order-1 mx-auto w-full max-w-xl bg-background/90 shadow-sm backdrop-blur sm:order-2 lg:mx-0">
                  <CardHeader>
                    <CardTitle className="text-xl">{t("home.schedule.title")}</CardTitle>
                    <CardDescription>{t("home.schedule.description")}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-3">
                    <div className="flex overflow-hidden rounded-md border bg-background">
                      <div className="flex w-11 items-center justify-center bg-muted text-muted-foreground">
                        <User className="size-4" />
                      </div>
                      <Input
                        placeholder={t("home.schedule.name")}
                        className="h-11 rounded-none border-0 focus-visible:ring-0"
                      />
                    </div>

                    <div className="flex overflow-hidden rounded-md border bg-background">
                      <div className="flex w-11 items-center justify-center bg-muted text-muted-foreground">
                        <Mail className="size-4" />
                      </div>
                      <Input
                        placeholder={t("home.schedule.email")}
                        type="email"
                        className="h-11 rounded-none border-0 focus-visible:ring-0"
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="flex overflow-hidden rounded-md border bg-background">
                        <div className="flex w-11 items-center justify-center bg-muted text-muted-foreground">
                          <Phone className="size-4" />
                        </div>
                        <Input
                          placeholder={t("home.schedule.phone")}
                          inputMode="tel"
                          className="h-11 rounded-none border-0 focus-visible:ring-0"
                        />
                      </div>

                      <div className="flex overflow-hidden rounded-md border bg-background">
                        <div className="flex w-11 items-center justify-center bg-muted text-muted-foreground">
                          <Calendar className="size-4" />
                        </div>
                        <Input
                          type="date"
                          aria-label={t("home.schedule.date")}
                          className="h-11 rounded-none border-0 focus-visible:ring-0"
                        />
                      </div>
                    </div>

                    <div className="flex overflow-hidden rounded-md border bg-background">
                      <div className="flex w-11 items-start justify-center bg-muted pt-3 text-muted-foreground">
                        <MessageSquare className="size-4" />
                      </div>
                      <Textarea
                        placeholder={t("home.schedule.message")}
                        className="min-h-28 resize-none rounded-none border-0 focus-visible:ring-0"
                      />
                    </div>

                    <Button asChild variant="destructive" className="w-fit rounded-full px-6">
                      <Link href="/contacto">{t("home.schedule.submit")}</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full"
            aria-label="Previous"
            onClick={goPrev}
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full"
            aria-label="Next"
            onClick={goNext}
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        <section className="grid gap-6 py-8 sm:py-12">
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{t("home.areas.title")}</h2>

          {/* Mobile: compact, easy-to-scan list */}
          <div className="grid gap-3 sm:hidden">
            {services.map(({ id, href, Icon, titleKey, descriptionKey, external }) => (
              <Link
                key={id}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-start gap-3 rounded-md border bg-card p-4 transition-colors hover:bg-accent/40"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors group-hover:text-foreground">
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold">{t(titleKey)}</div>
                  <div className="mt-1 text-sm text-muted-foreground [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden">
                    {t(descriptionKey)}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Desktop/tablet: image cards with hover overlay (like reference) */}
          <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ id, href, Icon, titleKey, descriptionKey, image, external }) => {
              const imageUrl = `/images/services/${image}`;

              return (
                <Link key={id} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md border bg-muted">
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${imageUrl})` }}
                    />
                    <div className="absolute inset-0 bg-foreground/10" />

                    {/* Default bottom strip */}
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-primary/75 px-5 py-4 text-primary-foreground backdrop-blur">
                      <h3 className="text-lg font-semibold tracking-tight">{t(titleKey)}</h3>
                      <div className="flex size-10 items-center justify-center rounded-md bg-primary-foreground/10">
                        <Icon className="size-5" />
                      </div>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 translate-y-full bg-primary/85 text-primary-foreground transition-transform duration-300 group-hover:translate-y-0">
                      <div className="flex h-full flex-col justify-between p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div className="grid gap-1">
                            <div className="text-xs font-medium tracking-widest text-primary-foreground/80">
                              {t("nav.servicios")}
                            </div>
                            <div className="text-xl font-semibold tracking-tight">{t(titleKey)}</div>
                          </div>
                          <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary-foreground/10">
                            <Icon className="size-5" />
                          </div>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-primary-foreground/90">
                          {t(descriptionKey)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="grid gap-6 pb-10 sm:pb-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="grid gap-1">
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{t("blog.title")}</h2>
              <p className="text-sm text-muted-foreground">{t("blog.subtitle")}</p>
            </div>
            <Button asChild variant="outline" className="w-fit">
              <Link href="/blog">{t("blog.viewAll")}</Link>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <Card className="h-full overflow-hidden transition-colors group-hover:bg-destructive group-hover:text-destructive-foreground">
                  <div className="aspect-[16/10] w-full bg-muted transition-colors group-hover:bg-destructive/20" />
                  <CardHeader>
                    <CardTitle className="text-xl">{t(`blog.posts.${post.key}.title`)}</CardTitle>
                    <CardDescription className="group-hover:text-destructive-foreground/80">
                      {t(`blog.posts.${post.key}.excerpt`)}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <span className="text-sm font-medium">{t("blog.readMore")}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
