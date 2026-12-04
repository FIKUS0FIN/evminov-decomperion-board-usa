"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Locale } from "@/i18n/types";

const FAQ_TOGGLE_COPY: Record<Locale, { showMore: string; showFewer: string }> = {
  en: { showMore: "Show all {count} questions", showFewer: "Show fewer questions" },
  es: { showMore: "Ver las {count} preguntas", showFewer: "Ver menos preguntas" },
  fr: { showMore: "Voir les {count} questions", showFewer: "Afficher moins de questions" },
  de: { showMore: "Alle {count} Fragen anzeigen", showFewer: "Weniger Fragen anzeigen" },
  pl: { showMore: "Pokaż wszystkie {count} pytań", showFewer: "Pokaż mniej pytań" },
  nl: { showMore: "Alle {count} vragen tonen", showFewer: "Minder vragen tonen" },
  uk: { showMore: "Показати всі {count} запитань", showFewer: "Згорнути запитання" },
  ru: { showMore: "Показать все {count} вопросов", showFewer: "Свернуть вопросы" },
};

export function HomeFaqAccordion({
  items,
  lang,
  initialCount = 6,
}: {
  items: Array<{ question: string; answer: string }>;
  lang: Locale;
  initialCount?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const copy = FAQ_TOGGLE_COPY[lang];
  const visible = expanded ? items : items.slice(0, initialCount);
  const hasMore = items.length > initialCount;

  return (
    <>
      <div className="mt-7 space-y-3">
        {visible.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-sm font-bold text-slate-950 sm:text-base">
              <span>{item.question}</span>
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      {hasMore && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-extrabold text-slate-900 shadow-xs transition hover:border-teal-700 hover:text-teal-800"
          >
            <span>
              {expanded
                ? copy.showFewer
                : copy.showMore.replace("{count}", String(items.length))}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      )}
    </>
  );
}
