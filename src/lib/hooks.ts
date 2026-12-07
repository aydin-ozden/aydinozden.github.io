import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "./toast";

/** Media query'yi canlı takip eder (SSR yok; doğrudan tarayıcı) */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const on = () => setMatches(mql.matches);
    on();
    mql.addEventListener("change", on);
    return () => mql.removeEventListener("change", on);
  }, [query]);
  return matches;
}

export const useIsTouch = () => useMediaQuery("(hover: none), (pointer: coarse)");

/** Panoya kopyalama: Clipboard API yoksa eski yönteme düşer */
export function useCopy(successMessage = "Panoya kopyalandı") {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const copy = useCallback(
    async (text: string) => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        try {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand("copy");
          ta.remove();
        } catch {
          ok = false;
        }
      }
      if (ok) {
        setCopied(true);
        toast(successMessage, { icon: "check" });
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), 1800);
      } else {
        toast("Kopyalanamadı — adresi elle seçebilirsin", { icon: "info" });
      }
    },
    [successMessage],
  );

  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { copied, copy };
}

/** Görünümdeki bölümü bulur (menüde aktif bağlantıyı vurgulamak için) */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(",");
  useEffect(() => {
    const els = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return active;
}
