"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/I18nProvider";

export default function ConstitucionalPage() {
  const { t } = useI18n();

  return (
    <main className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("home.areas.constitucional.title")}
        </h1>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          {t("home.areas.constitucional.description")}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/agendar">{t("header.cta")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">{t("nav.servicios")}</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
