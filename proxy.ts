import { NextRequest, NextResponse } from "next/server";
import { detect, isLocale } from "./lib/locales";

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const [,prefix,...rest] = url.pathname.split("/");
  const explicit = isLocale(prefix);
  const locale = explicit ? prefix : detect(req.cookies.get("ds_locale")?.value ?? "", req.headers.get("accept-language") ?? "");
  if (!explicit) {
    url.pathname = "/" + locale + (url.pathname === "/" ? "" : url.pathname);
    const redirect = NextResponse.redirect(url);
    redirect.headers.set("Cache-Control","private, no-store");
    redirect.headers.set("Vary","Accept-Language, Cookie");
    return redirect;
  }
  url.pathname = "/" + rest.join("/");
  const headers = new Headers(req.headers);
  headers.set("x-ds-locale",locale);
  const response = NextResponse.rewrite(url,{request:{headers}});
  if (req.headers.get("sec-fetch-dest") === "document") {
    response.cookies.set("ds_locale",locale,{path:"/",sameSite:"lax",maxAge:31536000});
  }
  return response;
}

export const config = {
  matcher: ["/","/projects","/news/:path*","/careers","/company","/internships","/launcher",
    "/:locale(pt-br|en-us|es-es)", "/:locale(pt-br|en-us|es-es)/:page(projects|careers|company|internships|launcher)",
    "/:locale(pt-br|en-us|es-es)/news/:path*"]
};
