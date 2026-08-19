"use client";

import { useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";

export function useSmoothScroll() {
  const router = useRouter();
  const pathname = usePathname();

  const scrollTo = useCallback(
    (id: string) => {
      const cleanId = id.replace("#", "");

      // If we are not on the home page, navigate to home with hash
      if (pathname !== "/") {
        router.push(`/#${cleanId}`);
        return;
      }

      const el = document.getElementById(cleanId);
      if (!el) {
        router.push(`/#${cleanId}`);
        return;
      }

      const navHeight = 72;
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: "smooth" });
    },
    [router, pathname]
  );

  return { scrollTo };
}

