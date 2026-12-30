// Cloudflare Pages Function for "/": sends visitors to their language.
// Order: saved choice, then browser preference, then English.

const locales = ["hu", "en"];

const fromCookie = (header: string) =>
  header.match(/(?:^|;\s*)lang=([a-z]{2})/)?.[1];

const fromAcceptLanguage = (header: string) =>
  header
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.trim().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      return {
        locale: tag.slice(0, 2).toLowerCase(),
        quality: q ? Number(q.trim().slice(2)) : 1,
      };
    })
    .filter(({ locale, quality }) => locales.includes(locale) && quality > 0)
    .sort((a, b) => b.quality - a.quality)[0]?.locale;

export const onRequest = ({ request }: { request: Request }) => {
  const saved = fromCookie(request.headers.get("cookie") ?? "");
  const locale =
    saved && locales.includes(saved)
      ? saved
      : (fromAcceptLanguage(request.headers.get("accept-language") ?? "") ??
        "en");

  return new Response(null, {
    status: 302,
    headers: {
      Location: `/${locale}`,
      "Cache-Control": "private, no-store",
      Vary: "Accept-Language, Cookie",
    },
  });
};
