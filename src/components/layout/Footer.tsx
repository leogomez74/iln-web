"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Mail, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mt-12 bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="inline-flex items-baseline gap-1 font-semibold tracking-tight">
            <span>{t("brand.name")}</span>
            <span className="text-background/80">{t("brand.tld")}</span>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-background/80">
            {t("footer.tagline")}
          </p>

          <div className="flex items-center gap-2">
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-background/10 text-background hover:bg-background/15"
            >
              <Facebook className="size-4" />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-background/10 text-background hover:bg-background/15"
            >
              <Instagram className="size-4" />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-background/10 text-background hover:bg-background/15"
            >
              <Twitter className="size-4" />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-background/10 text-background hover:bg-background/15"
            >
              <Linkedin className="size-4" />
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold tracking-wide">{t("footer.quickLinks")}</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="text-background/80 hover:text-background" href="/">
                {t("footer.home")}
              </Link>
            </li>
            <li>
              <Link className="text-background/80 hover:text-background" href="/nosotros">
                {t("nav.nosotros")}
              </Link>
            </li>
            <li>
              <Link className="text-background/80 hover:text-background" href="/contacto">
                {t("nav.contacto")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold tracking-wide">{t("footer.services")}</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="text-background/80 hover:text-background" href="/servicios/penal">{t("nav.penal")}</Link></li>
            <li><Link className="text-background/80 hover:text-background" href="/servicios/familia">{t("nav.familia")}</Link></li>
            <li><Link className="text-background/80 hover:text-background" href="/servicios/constitucional">{t("nav.constitucional")}</Link></li>
            <li><Link className="text-background/80 hover:text-background" href="/servicios/laboral">{t("nav.laboral")}</Link></li>
            <li><Link className="text-background/80 hover:text-background" href="/servicios/notariado">{t("nav.notariado")}</Link></li>
            <li><Link className="text-background/80 hover:text-background" href="/servicios/testamentario">{t("nav.testamentario")}</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold tracking-wide">{t("footer.contactInfo")}</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3 text-background/80">
              <Phone className="mt-0.5 size-4 text-background" />
              <span>{t("footer.contact.phone")}</span>
            </li>
            <li className="flex items-start gap-3 text-background/80">
              <Mail className="mt-0.5 size-4 text-background" />
              <span>{t("footer.contact.email")}</span>
            </li>
            <li className="flex items-start gap-3 text-background/80">
              <MapPin className="mt-0.5 size-4 text-background" />
              <span>{t("footer.contact.address")}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-background/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-background/70">
          {t("footer.copyright")}
        </div>
      </div>
    </footer>
  );
}
