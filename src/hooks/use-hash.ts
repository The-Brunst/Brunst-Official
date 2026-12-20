"use client";

import { useCallback, useSyncExternalStore } from "react";

const HASH_CHANGE_EVENT = "brunst-hash-change";

function subscribe(callback: () => void) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  window.addEventListener(HASH_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
    window.removeEventListener(HASH_CHANGE_EVENT, callback);
  };
}

function getSnapshot() {
  return window.location.hash;
}

function getServerSnapshot() {
  return "";
}

export function useHash() {
  const hash = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const navigateTo = useCallback((newHash: string) => {
    if (typeof window !== "undefined") {
      if (newHash === "") {
        // Clear hash cleanly without leaving a stray "#" in the browser URL bar
        window.history.pushState(null, "", window.location.pathname + window.location.search);
        window.dispatchEvent(new Event(HASH_CHANGE_EVENT));
      } else {
        window.location.hash = newHash;
      }
    }
  }, []);

  return [hash, navigateTo] as const;
}
