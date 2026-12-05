"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function HeaderScrollProgressBar() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const updateProgress = () => {
      raf = 0;
      const viewportH = window.visualViewport?.height ?? window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - viewportH;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setProgress(Math.round(ratio * 1000) / 10);
    };

    const scheduleUpdate = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.visualViewport?.addEventListener("resize", scheduleUpdate, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.visualViewport?.removeEventListener("resize", scheduleUpdate);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <div
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      className="relative h-[4px] w-full overflow-hidden bg-slate-200/85 sm:h-[3.5px]"
    >
      <div
        className="relative h-full rounded-r-full bg-gradient-to-r from-[#023373] via-teal-600 to-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.55)] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      >
        {progress > 1 && progress < 100 && (
          <span
            aria-hidden="true"
            className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-emerald-400 ring-2 ring-white"
          />
        )}
      </div>
    </div>
  );
}
