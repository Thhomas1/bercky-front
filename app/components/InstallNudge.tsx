"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Share, Smartphone, X } from "lucide-react";

// Chrome/Edge only; not in TS's DOM lib
type InstallPromptEvent = Event & { prompt: () => Promise<void> };

const DISMISSED_KEY = "install-nudge-dismissed";

const getEnv = () => {
  const installed =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as { standalone?: boolean }).standalone === true;
  if (installed || localStorage.getItem(DISMISSED_KEY)) return "hide";
  // iPadOS reports itself as a Mac, touch support gives it away
  const ios =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.userAgent.includes("Macintosh") && navigator.maxTouchPoints > 1);
  return ios ? "ios" : "other";
};
const noSubscribe = () => () => {};

// set by the inline script in app/layout.tsx, which runs before React
const getPrompt = () =>
  (window as { __installPrompt?: InstallPromptEvent }).__installPrompt ?? null;
const onPromptChange = (cb: () => void) => {
  window.addEventListener("beforeinstallprompt", cb);
  return () => window.removeEventListener("beforeinstallprompt", cb);
};

export const InstallNudge = () => {
  const env = useSyncExternalStore(noSubscribe, getEnv, () => "hide");
  const promptEvent = useSyncExternalStore(onPromptChange, getPrompt, () => null);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    const onInstalled = () => setClosed(true);
    window.addEventListener("appinstalled", onInstalled);
    return () => window.removeEventListener("appinstalled", onInstalled);
  }, []);

  const mode = promptEvent ? "button" : env === "ios" ? "ios" : null;
  if (closed || env === "hide" || !mode) return null;

  const dismiss = () => {
    localStorage.setItem(DISMISSED_KEY, "1");
    setClosed(true);
  };

  const install = async () => {
    await promptEvent?.prompt();
    setClosed(true);
  };

  return (
    <section className="mx-auto max-w-6xl px-5 pt-4 sm:px-8">
      <div className="bg-brand-soft flex items-start gap-3 rounded-[18px] px-4 py-3.5">
        <Smartphone
          className="text-brand mt-0.5 size-5 shrink-0"
          strokeWidth={2}
        />
        <div className="flex flex-1 flex-col gap-1.5">
          <span className="font-display text-brand text-lg font-bold">
            Instalá Bercky
          </span>
          {mode === "button" ? (
            <>
              <p className="text-muted-foreground text-sm leading-snug">
                Tenela a mano en tu pantalla de inicio, como cualquier app.
              </p>
              <button
                type="button"
                onClick={install}
                className="text-brand self-start text-[15px] font-bold hover:underline"
              >
                Instalar
              </button>
            </>
          ) : (
            <p className="text-muted-foreground text-sm leading-snug">
              Tocá{" "}
              <Share
                className="text-brand inline size-4 align-text-bottom"
                aria-label="Compartir"
              />{" "}
              en Safari y después <strong>“Agregar a inicio”</strong>.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Cerrar"
          className="text-muted-foreground hover:text-brand -m-1 p-1"
        >
          <X className="size-4" />
        </button>
      </div>
    </section>
  );
};

export default InstallNudge;
