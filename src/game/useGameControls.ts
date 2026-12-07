import { useEffect, type RefObject } from "react";
import { game } from "./controller";
import { gameStore } from "./store";

const EDITABLE = "input, textarea, select, [contenteditable=''], [contenteditable='true']";
const INTERACTIVE = "a[href], button, summary, [role='button'], [role='link'], [tabindex]:not([tabindex='-1'])";

/**
 * Klavye ve dokunma kontrolleri.
 *  - Space: oyunu başlatır / zıplatır. Tarayıcının sayfayı kaydırması engellenir.
 *    (Metin alanlarında ve klavyeyle odaklanılmış butonlarda Space'in doğal davranışı korunur.)
 *  - ↑ / W: oyun sırasında zıplatır.  · Esc: oyundan çıkar / Zen modunu kapatır.  · Z: Zen modu.
 *  - Dokunma/tıklama: oyun sırasında (ya da Zen modunda) ekrana dokunmak zıplatır.
 */
export function useGameControls(modalOpen: RefObject<boolean>) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || modalOpen.current) return;
      const target = e.target as Element | null;
      if (target?.closest?.(EDITABLE)) return;
      const s = gameStore.get();

      if (e.code === "Space" || e.key === " ") {
        const active = document.activeElement;
        if (
          active &&
          active !== document.body &&
          active.matches(INTERACTIVE) &&
          active.matches(":focus-visible") &&
          s.status !== "playing"
        ) {
          return; // klavye kullanıcısı bir butona odaklı: Space butonu tetiklesin
        }
        e.preventDefault();
        if (!e.repeat) game.press();
        return;
      }

      if ((e.code === "ArrowUp" || e.code === "KeyW") && s.status === "playing") {
        e.preventDefault();
        if (!e.repeat) game.press();
        return;
      }

      if (e.key === "Escape") {
        if (s.status === "playing") game.quit();
        else if (s.zen) game.setZen(false);
        gameStore.dismissLastRun();
        return;
      }

      if (e.code === "KeyZ" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.repeat) {
        game.toggleZen();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (modalOpen.current) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const target = e.target as Element | null;
      if (target?.closest?.("[data-ui]")) return; // üst menü, bildirimler vb.
      const s = gameStore.get();
      if (s.status === "playing" || s.zen) {
        e.preventDefault();
        game.press();
      }
    };

    const onHide = () => {
      if (document.visibilityState === "hidden") game.pause();
    };
    const onBlur = () => game.pause();

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown, { passive: false });
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("blur", onBlur);
    };
  }, [modalOpen]);

  // Oyun sırasında sayfa kaydırmasını ve mobil jestleri kilitle
  useEffect(
    () =>
      gameStore.subscribe(() => {
        const { status, zen } = gameStore.get();
        document.documentElement.classList.toggle("game-active", status === "playing" || zen);
      }),
    [],
  );
}
