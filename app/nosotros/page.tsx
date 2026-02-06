"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";

export default function NosotrosPage() {
  const { t } = useI18n();

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("nav.nosotros")}
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          {t("home.hero.subtitle")}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contacto">{t("nav.contacto")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Inicio</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
