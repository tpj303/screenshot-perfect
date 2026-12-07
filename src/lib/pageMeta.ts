import { useEffect } from "react";

const META_KEYS = [
  ["name", "description"],
  ["property", "og:title"],
  ["property", "og:description"],
] as const;

function setMeta(attr: string, key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/** Sets the document title and description meta tags for the current page (client-side). */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    for (const [attr, key] of META_KEYS) {
      setMeta(attr, key, key.endsWith("title") ? title : description);
    }
  }, [title, description]);
}
