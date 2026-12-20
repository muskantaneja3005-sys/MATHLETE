import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageMeta, SITE_URL } from "../data/seo";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

// Gives every page its own title, description and canonical address.
export function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
    const meta = pageMeta[path];

    if (meta) {
      const url = `${SITE_URL}${path}`;
      document.title = meta.title;
      upsertMeta("name", "description", meta.description);
      upsertMeta("name", "robots", "index, follow");
      upsertCanonical(url);
      upsertMeta("property", "og:title", meta.title);
      upsertMeta("property", "og:description", meta.description);
      upsertMeta("property", "og:url", url);
    } else {
      document.title = "Page not found | MATHLETE";
      upsertMeta("name", "robots", "noindex");
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }
  }, [pathname]);

  return null;
}
