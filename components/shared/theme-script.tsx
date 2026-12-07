"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

// Applies the saved theme before the first paint, so there is no flash.
// Dark is the default; a saved choice from the toggle wins.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

/**
 * Inserted into the server HTML outside React's hydrated tree (the approach the
 * Next.js docs recommend for theme scripts), so browser extensions that add
 * their own <script> tags can't cause a hydration mismatch with it.
 */
export function ThemeScript() {
  const inserted = useRef(false);

  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
  });

  return null;
}
