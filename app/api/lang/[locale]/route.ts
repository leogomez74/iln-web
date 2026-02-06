import { readFile } from "node:fs/promises";
import path from "node:path";

const SUPPORTED = new Set(["es", "en"]);

type Params = { params: Promise<{ locale: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { locale } = await params;
  const safeLocale = SUPPORTED.has(locale) ? locale : "es";

  const filePath = path.join(process.cwd(), "lang", `${safeLocale}.json`);
  const raw = await readFile(filePath, "utf8");

  return Response.json(JSON.parse(raw), {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
