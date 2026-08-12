import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";
export const revalidate = false;

const routes = [
  "",
  "/features",
  "/download",
  "/pricing",
  "/about",
  "/docs",
  "/support",
  "/changelog",
  "/login",
  "/signup",
  "/account",
  "/privacy",
  "/terms",
];

export default function sitemap() {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date("2026-08-12"),
  }));
}
