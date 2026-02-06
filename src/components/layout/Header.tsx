"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";

export function Header() {
  const { locale, setLocale, t } = useI18n();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const servicesRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!servicesOpen) return;

    const onPointerDown = (ev: PointerEvent) => {
      const target = ev.target as Node | null;
      if (!target) return;
      if (servicesRef.current && !servicesRef.current.contains(target)) {
        setServicesOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [servicesOpen]);

  const closeMobile = React.useCallback(() => setMobileOpen(false), []);
  const closeServices = React.useCallback(() => setServicesOpen(false), []);

  const logoClassName = isHome ? "h-[7.5rem] w-[7.5rem]" : "h-[6.75rem] w-[6.75rem]";

  return (
    <header
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-50 bg-transparent"
          : "sticky top-0 z-50 border-b bg-background/80 backdrop-blur"
      }
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative py-4 sm:min-h-[8rem]">
          {/* Mobile header (logo + hamburger) */}
          <div className="flex items-center justify-between sm:hidden">
            <Link href="/" className="inline-flex items-center" onClick={closeMobile}>
              <Image
                src="/images/logo-white.png"
                alt={`${t("brand.name")}${t("brand.tld")}`}
                width={200}
                height={200}
                className={logoClassName}
                priority
              />
              <span className="sr-only">
                {t("brand.name")}
                {t("brand.tld")}
              </span>
            </Link>

            <Button
              type="button"
              size="icon"
              variant={isHome ? "ghost" : "outline"}
              className={isHome ? "text-primary-foreground hover:bg-primary-foreground/10" : undefined}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>
          </div>

          {/* Desktop header: logo and menu are separate divs (logo is out of flow) */}
          <Link
            href="/"
            className="absolute left-0 top-1/2 hidden -translate-y-1/2 items-center sm:inline-flex"
            onClick={closeMobile}
          >
            <Image
              src="/images/logo-white.png"
              alt={`${t("brand.name")}${t("brand.tld")}`}
              width={200}
              height={200}
              className={logoClassName}
              priority
            />
            <span className="sr-only">
              {t("brand.name")}
              {t("brand.tld")}
            </span>
          </Link>

          <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
            <div
              className={
                isHome
                  ? "flex items-center justify-center gap-6 whitespace-nowrap text-xs font-medium tracking-widest text-primary-foreground/90"
                  : "flex items-center gap-6 whitespace-nowrap text-sm"
              }
            >
              <Link
                href="/nosotros"
                className={
                  isHome
                    ? "hover:text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }
                onClick={closeServices}
              >
                {t("nav.nosotros")}
              </Link>

              <div className="relative" ref={servicesRef}>
                <Button
                  type="button"
                  variant={isHome ? "ghost" : "link"}
                  size="sm"
                  className={
                    isHome
                      ? "h-auto px-0 text-xs font-medium tracking-widest text-primary-foreground/90 hover:bg-transparent hover:text-primary-foreground"
                      : "h-auto px-0 text-muted-foreground hover:text-foreground"
                  }
                  aria-haspopup="menu"
                  aria-expanded={servicesOpen}
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  {t("nav.servicios")}
                </Button>

                {servicesOpen ? (
                  <div
                    role="menu"
                    className="absolute left-1/2 z-50 mt-2 w-60 -translate-x-1/2 rounded-md border bg-background/95 p-2 text-foreground shadow-sm backdrop-blur"
                  >
                    <Link href="/servicios/penal" className="block rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeServices}>
                      {t("nav.penal")}
                    </Link>
                    <Link href="/servicios/familia" className="block rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeServices}>
                      {t("nav.familia")}
                    </Link>
                    <Link href="/servicios/constitucional" className="block rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeServices}>
                      {t("nav.constitucional")}
                    </Link>
                    <Link href="/servicios/laboral" className="block rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeServices}>
                      {t("nav.laboral")}
                    </Link>
                    <Link href="/servicios/notariado" className="block rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeServices}>
                      {t("nav.notariado")}
                    </Link>
                    <Link href="/servicios/testamentario" className="block rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeServices}>
                      {t("nav.testamentario")}
                    </Link>
                  </div>
                ) : null}
              </div>

              <Link
                href="/blog"
                className={
                  isHome
                    ? "hover:text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }
                onClick={closeServices}
              >
                {t("nav.blog")}
              </Link>

              <Link
                href="/contacto"
                className={
                  isHome
                    ? "hover:text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }
                onClick={closeServices}
              >
                {t("nav.contacto")}
              </Link>
            </div>
          </nav>

          <div className="hidden items-center justify-end gap-2 sm:flex">
            <Button
              type="button"
              size="sm"
              variant={isHome ? "ghost" : locale === "es" ? "default" : "outline"}
              className={isHome ? "text-primary-foreground hover:bg-primary-foreground/10" : undefined}
              onClick={() => setLocale("es")}
            >
              {t("header.lang.es")}
            </Button>
            <Button
              type="button"
              size="sm"
              variant={isHome ? "ghost" : locale === "en" ? "default" : "outline"}
              className={isHome ? "text-primary-foreground hover:bg-primary-foreground/10" : undefined}
              onClick={() => setLocale("en")}
            >
              {t("header.lang.en")}
            </Button>

            <Button asChild size="sm" variant={isHome ? "destructive" : "default"}>
              <Link href="/agendar" className="gap-2">
                <Mail className="size-4" />
                {t("header.cta")}
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div
          className={
            isHome
              ? "sm:hidden border-t border-primary-foreground/15 bg-background/95 backdrop-blur"
              : "sm:hidden border-t bg-background/95 backdrop-blur"
          }
        >
          <div className="mx-auto max-w-6xl px-4 py-4">
            <div className="flex items-center gap-2">
              <Button type="button" size="sm" variant={locale === "es" ? "default" : "outline"} onClick={() => setLocale("es")}>
                {t("header.lang.es")}
              </Button>
              <Button type="button" size="sm" variant={locale === "en" ? "default" : "outline"} onClick={() => setLocale("en")}>
                {t("header.lang.en")}
              </Button>

              <Button asChild size="sm" className="ml-auto" variant={isHome ? "destructive" : "default"}>
                <Link href="/agendar" className="gap-2" onClick={closeMobile}>
                  <Mail className="size-4" />
                  {t("header.cta")}
                </Link>
              </Button>
            </div>

            <div className="mt-4 grid gap-2">
              <Link href="/nosotros" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                {t("nav.nosotros")}
              </Link>

              <Accordion type="single" collapsible className="rounded-md border">
                <AccordionItem value="services" className="border-b-0">
                  <AccordionTrigger className="px-2 py-3">{t("nav.servicios")}</AccordionTrigger>
                  <AccordionContent className="px-2">
                    <div className="grid gap-2">
                      <Link href="/servicios/penal" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                        {t("nav.penal")}
                      </Link>
                      <Link href="/servicios/familia" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                        {t("nav.familia")}
                      </Link>
                      <Link href="/servicios/constitucional" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                        {t("nav.constitucional")}
                      </Link>
                      <Link href="/servicios/laboral" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                        {t("nav.laboral")}
                      </Link>
                      <Link href="/servicios/notariado" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                        {t("nav.notariado")}
                      </Link>
                      <Link href="/servicios/testamentario" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                        {t("nav.testamentario")}
                      </Link>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <Link href="/blog" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                {t("nav.blog")}
              </Link>

              <Link href="/contacto" className="rounded-md px-2 py-2 text-sm hover:bg-accent" onClick={closeMobile}>
                {t("nav.contacto")}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
