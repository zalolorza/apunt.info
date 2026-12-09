"use client";

import { useEffect } from "react";

/**
 * The original template's scripts (jQuery + UIkit 2 + theme), in their original order.
 *
 * They are loaded one after another once React has hydrated the page, so the
 * DOM changes they make (dropdowns, off-canvas menu, split navbar, search
 * autocomplete, social buttons) do not clash with hydration.
 */
const SCRIPTS = [
  "/media/jui/js/jquery.min.js",
  "/media/jui/js/jquery-noconflict.js",
  "/media/jui/js/jquery-migrate.min.js",
  "/templates/yoo_nite/warp/vendor/uikit/js/uikit.js",
  "/templates/yoo_nite/warp/vendor/uikit/js/components/autocomplete.js",
  "/templates/yoo_nite/warp/vendor/uikit/js/components/search.js",
  "/templates/yoo_nite/warp/vendor/uikit/js/components/tooltip.js",
  "/templates/yoo_nite/warp/js/social.js",
  "/templates/yoo_nite/js/theme.js",
];

declare global {
  interface Window {
    __apuntLegacyLoaded?: boolean;
  }
}

function load(src: string): Promise<void> {
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => resolve();
    document.body.appendChild(s);
  });
}

export default function LegacyScripts() {
  useEffect(() => {
    if (window.__apuntLegacyLoaded) return;
    window.__apuntLegacyLoaded = true;
    (async () => {
      for (const src of SCRIPTS) await load(src);
    })();
  }, []);
  return null;
}
