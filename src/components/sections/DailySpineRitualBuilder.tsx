"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Pause, Play, RotateCcw, Sparkles, Wind } from "lucide-react";
import { Locale } from "@/i18n/types";
import { getLocalizedHref } from "@/lib/url";
import { type EuWave1Locale, IS_CANADA, IS_EUROPE, IS_UKRAINE } from "@/lib/region-config";
import type { FullExperienceLocale } from "@/lib/regional-experience";

type ScenarioId = "desk" | "morning" | "sport" | "family";

interface RitualPhase {
  minutes: string;
  title: string;
  detail: string;
}

interface RitualScenario {
  id: ScenarioId;
  tabLabel: string;
  angle: string;
  focus: string;
  phases: [RitualPhase, RitualPhase, RitualPhase];
}

interface RitualCopy {
  eyebrow: string;
  heading: string;
  subtitle: string;
  pacerTitle: string;
  pacerSubtitle: string;
  startBtn: string;
  pauseBtn: string;
  resetBtn: string;
  inhaleLabel: string;
  elongateLabel: string;
  exhaleLabel: string;
  secondsLeft: string;
  ctaLabel: string;
  disclaimer: string;
  scenarios: RitualScenario[];
}

function getRegionalDeskTag(
  lang: FullExperienceLocale,
  fallbackLabel: string
): string {
  if (IS_UKRAINE) {
    return lang === "ru" ? "Ноутбук и офис" : "Ноутбук і віддалена робота";
  }
  if (IS_CANADA) {
    if (lang === "fr") return "Télétravail & Condo";
    if (lang === "uk") return "Ноутбук і кондо";
    if (lang === "ru") return "Ноутбук и кондо";
    return "Remote Work & Condo";
  }
  if (IS_EUROPE && lang === "en") {
    return "Home Office & Desk";
  }
  return fallbackLabel;
}

const RITUAL_COPY: Record<FullExperienceLocale, RitualCopy> = {
  en: {
    eyebrow: "10-MINUTE WELLNESS RITUAL",
    heading: "Build Your Daily 10-Minute Spine Decompression Ritual",
    subtitle:
      "Pick how your day looks and preview the exact 3-step head-up conditioning session — plus try the 60-second breathing pacer right now.",
    pacerTitle: "60-Second Guided Breathing & Traction Pacer",
    pacerSubtitle: "Follow this gentle rhythm on your board at 15°–20° head-up incline:",
    startBtn: "Start 60s Pacer",
    pauseBtn: "Pause",
    resetBtn: "Reset",
    inhaleLabel: "Breathe In Deeply",
    elongateLabel: "Softly Lengthen Spine",
    exhaleLabel: "Slow Exhale & Release",
    secondsLeft: "remaining",
    ctaLabel: "Save Routine & Choose Your Board",
    disclaimer:
      "General wellness and conditioning routine for daily comfort and posture maintenance. Consult a licensed professional before beginning any exercise program if you have acute discomfort.",
    scenarios: [
      {
        id: "desk",
        tabLabel: "WFH & Desk Reset",
        angle: "18°–20° Head-Up",
        focus: "Lower back & shoulder unloading after 8 hours seated",
        phases: [
          { minutes: "Min 1–3", title: "Passive Breathing & Shoulder Drop", detail: "Lie supine head-up, let knees soften slightly, and take 10 slow nasal breaths." },
          { minutes: "Min 4–7", title: "Low-Amplitude Lumbar Sliding", detail: "Slow 1-inch pelvic tilts and gentle heel reaches without forcing range." },
          { minutes: "Min 8–10", title: "Light Core Bracing", detail: "Hold gentle deep-core tension for 5 seconds per exhale before stepping off slowly." },
        ],
      },
      {
        id: "morning",
        tabLabel: "Morning Reset",
        angle: "12°–15° Gentle",
        focus: "Hydrating back comfort & upright posture before coffee",
        phases: [
          { minutes: "Min 1–3", title: "Warm Horizontal Unloading", detail: "Start at a shallow 12° angle to let paraspinal tension ease naturally." },
          { minutes: "Min 4–7", title: "Thoracic Chest Opening", detail: "Soft overhead arm glides on the carriage to undo overnight stiffness." },
          { minutes: "Min 8–10", title: "Standing Posture Check", detail: "Step off to the side gently and feel taller rib-to-pelvis alignment." },
        ],
      },
      {
        id: "sport",
        tabLabel: "Post-Gym / Run",
        angle: "22°–30° Athletic",
        focus: "Posterior-chain length & deep core balance after squats/running",
        phases: [
          { minutes: "Min 1–3", title: "Down-Regulate Heart Rate", detail: "Set 22°–25° incline and let breathing slow down with supported legs." },
          { minutes: "Min 4–7", title: "Slow-Tempo Leg Extensions", detail: "Controlled single-leg lowers while keeping lower ribs steady on the wood." },
          { minutes: "Min 8–10", title: "Controlled Hanging Finish", detail: "60 seconds of pure relaxed length with zero rush." },
        ],
      },
      {
        id: "family",
        tabLabel: "Family & Teen Posture",
        angle: "12°–18° Light",
        focus: "\"Spine Toothbrush\" habit for students & parents (8–10 min/day)",
        phases: [
          { minutes: "Min 1–3", title: "Backpack & Screen Unload", detail: "Gentle lie-down stretch after school or study sessions." },
          { minutes: "Min 4–7", title: "Symmetrical Rib Reach", detail: "Slow alternating arm lifts keeping both hips even on the panel." },
          { minutes: "Min 8–10", title: "Balanced Posture Lock-In", detail: "Calm nasal breaths to finish relaxed and upright." },
        ],
      },
    ],
  },
  uk: {
    eyebrow: "10-ХВИЛИННИЙ ЩОДЕННИЙ РИТУАЛ",
    heading: "Конструктор 10-хвилинного ритуалу для спини",
    subtitle:
      "Оберіть ваш ритм дня — і подивіться покрокову 3-фазну сесію головою вгору, а також спробуйте живий 60-секундний таймер дихання.",
    pacerTitle: "Таймер дихання та м’якого витяжіння (60 сек)",
    pacerSubtitle: "Спробуйте спокійний ритм під кутом 15°–20° головою вгору:",
    startBtn: "Запустити таймер",
    pauseBtn: "Пауза",
    resetBtn: "Скинути",
    inhaleLabel: "Глибокий вдих",
    elongateLabel: "М’яке витяжіння",
    exhaleLabel: "Повільний видих",
    secondsLeft: "залишилось",
    ctaLabel: "Підібрати дошку під цей ритуал",
    disclaimer:
      "Оздоровчий комплекс загального зміцнення та постави (General Wellness). За наявності гострого болю проконсультуйтесь із фахівцем.",
    scenarios: [
      {
        id: "desk",
        tabLabel: "Ноутбук і офіс",
        angle: "18°–20° головою вгору",
        focus: "М’яке розвантаження попереку та плечей після 8 год сидіння",
        phases: [
          { minutes: "1–3 хв", title: "Пасивне розслаблення і дихання", detail: "Ляжте головою вгору, розслабте плечі й зробіть 10 спокійних вдихів." },
          { minutes: "4–7 хв", title: "Мікро-рухи малої амплітуди", detail: "Плавне потягування тазом і п’ятами по дошці без ривків." },
          { minutes: "8–10 хв", title: "Легке зміцнення кору", detail: "Спокійна фіксація м’язів живота на видиху, потім м’який схід убік." },
        ],
      },
      {
        id: "morning",
        tabLabel: "Ранковий тонус",
        angle: "12°–15° м’яко",
        focus: "Делікатне пробудження спини та постави зранку",
        phases: [
          { minutes: "1–3 хв", title: "М’який старт під малим кутом", detail: "Спокійне витяжіння на 12° для зняття ранкової скутості." },
          { minutes: "4–7 хв", title: "Розкриття грудного відділу", detail: "Плавні рухи руками за голову на каретці у комфортному темпі." },
          { minutes: "8–10 хв", title: "Легкість у поставі", detail: "Плавне завершення та відчуття вільної, рівної спини на весь день." },
        ],
      },
      {
        id: "sport",
        tabLabel: "Після бігу / залу",
        angle: "22°–30° спорт",
        focus: "Зняття компресії після присідань, пробіжок або тренувань",
        phases: [
          { minutes: "1–3 хв", title: "Заспокоєння пульсу", detail: "Кут 22°–25°, спокійне глибоке дихання з опорою ніг." },
          { minutes: "4–7 хв", title: "Контрольоване витяжіння ніг", detail: "Почергове плавне випрямлення ніг без відриву попереку від дерева." },
          { minutes: "8–10 хв", title: "Фінальне розвантаження", detail: "60 секунд спокійної релаксації на дошці." },
        ],
      },
      {
        id: "family",
        tabLabel: "Для всієї родини",
        angle: "12°–18° легкий",
        focus: "Щоденна звичка «як чистити зуби» для підлітків і батьків",
        phases: [
          { minutes: "1–3 хв", title: "Зняття напруги після навчання", detail: "М’який відпочинок на похилій сосновій поверхні." },
          { minutes: "4–7 хв", title: "Симетричні потягування", detail: "Спокійні вправи для рівномірної симетрії плечей та спини." },
          { minutes: "8–10 хв", title: "Спокійне дихання", detail: "Закріплення комфортної прямої постави перед сном." },
        ],
      },
    ],
  },
  ru: {
    eyebrow: "10-МИНУТНЫЙ ЕЖЕДНЕВНЫЙ РИТУАЛ",
    heading: "Конструктор 10-минутного ритуала для спины",
    subtitle:
      "Выберите ваш сценарий дня — посмотрите 3-фазную сессию головой вверх и попробуйте 60-секундный таймер дыхания.",
    pacerTitle: "Таймер дыхания и мягкого вытяжения (60 сек)",
    pacerSubtitle: "Спокойный ритм на доске под углом 15°–20° головой вверх:",
    startBtn: "Запустить таймер",
    pauseBtn: "Пауза",
    resetBtn: "Сбросить",
    inhaleLabel: "Глубокий вдох",
    elongateLabel: "Мягкое вытяжение",
    exhaleLabel: "Медленный выдох",
    secondsLeft: "осталось",
    ctaLabel: "Подобрать доску под этот ритуал",
    disclaimer:
      "Общеоздоровительная рутина (General Wellness) для ежедневного комфорта и осанки. При острой боли проконсультируйтесь со специалистом.",
    scenarios: [
      {
        id: "desk",
        tabLabel: "Ноутбук и офис",
        angle: "18°–20° головой вверх",
        focus: "Мягкая разгрузка поясницы и плеч после 8 часов сидения",
        phases: [
          { minutes: "1–3 мин", title: "Пассивное расслабление", detail: "Лягте головой вверх и сделайте 10 спокойных вдохов." },
          { minutes: "4–7 мин", title: "Микро-движения малой амплитуды", detail: "Плавные потягивания без резких рывков." },
          { minutes: "8–10 мин", title: "Лёгкое укрепление кора", detail: "Спокойная фиксация на выдохе и плавный сход в сторону." },
        ],
      },
      {
        id: "morning",
        tabLabel: "Утренний тонус",
        angle: "12°–15° мягко",
        focus: "Деликатное пробуждение спины и осанки утром",
        phases: [
          { minutes: "1–3 мин", title: "Мягкий старт на 12°", detail: "Естественное расслабление без лишней нагрузки." },
          { minutes: "4–7 мин", title: "Раскрытие грудного отдела", detail: "Плавные скользящие движения руками на каретке." },
          { minutes: "8–10 мин", title: "Лёгкость осанки", detail: "Плавный выход с ощущением выпрямленной спины." },
        ],
      },
      {
        id: "sport",
        tabLabel: "После бега / зала",
        angle: "22°–30° спорт",
        focus: "Снятие нагрузки после приседаний, пробежек и тренировок",
        phases: [
          { minutes: "1–3 мин", title: "Восстановление дыхания", detail: "Угол 22°–25°, спокойное глубокое дыхание." },
          { minutes: "4–7 мин", title: "Контролируемое вытяжение", detail: "Плавные движения ногами без отрыва поясницы." },
          { minutes: "8–10 мин", title: "Финальная разгрузка", detail: "60 секунд полного расслабления." },
        ],
      },
      {
        id: "family",
        tabLabel: "Для всей семьи",
        angle: "12°–18° лёгкий",
        focus: "Ежедневная привычка «как чистить зубы» для подростков и родителей",
        phases: [
          { minutes: "1–3 мин", title: "Снятие напряжения после учёбы", detail: "Мягкий отдых на тёплой сосновой поверхности." },
          { minutes: "4–7 мин", title: "Симметричные потягивания", detail: "Спокойные движения для ровных плеч и спины." },
          { minutes: "8–10 мин", title: "Спокойное дыхание", detail: "Закрепление комфортной осанки перед сном." },
        ],
      },
    ],
  },
  es: {
    eyebrow: "RITUAL DIARIO DE 10 MINUTOS",
    heading: "Diseñe Su Rutina Diaria de 10 Minutos",
    subtitle: "Elija su estilo de vida y pruebe el ritmo de respiración guiada de 60 segundos.",
    pacerTitle: "Guía de Respiración y Estiramiento (60s)",
    pacerSubtitle: "Siga este ritmo suave a 15°–20° cabeza arriba:",
    startBtn: "Iniciar 60s",
    pauseBtn: "Pausa",
    resetBtn: "Reiniciar",
    inhaleLabel: "Inhale profundo",
    elongateLabel: "Alargue suave",
    exhaleLabel: "Exhale lento",
    secondsLeft: "restantes",
    ctaLabel: "Elegir tabla para este ritual",
    disclaimer: "Rutina de bienestar general (General Wellness) para postura y confort diario.",
    scenarios: [
      {
        id: "desk",
        tabLabel: "Oficina / Casa",
        angle: "18°–20° Cabeza arriba",
        focus: "Alivio lumbar suave tras horas frente a pantallas",
        phases: [
          { minutes: "Min 1–3", title: "Respiración pasiva", detail: "Acuéstese cabeza arriba y realice 10 respiraciones lentas." },
          { minutes: "Min 4–7", title: "Micro-deslizamientos", detail: "Pequeños estiramientos controlados sin forzar." },
          { minutes: "Min 8–10", title: "Activación suave", detail: "Tensión abdominal ligera al exhalar." },
        ],
      },
      {
        id: "morning",
        tabLabel: "Mañana",
        angle: "12°–15° Suave",
        focus: "Movilidad matinal y postura erguida",
        phases: [
          { minutes: "Min 1–3", title: "Descarga a 12°", detail: "Inicio suave sobre pino natural." },
          { minutes: "Min 4–7", title: "Apertura torácica", detail: "Extensión suave de brazos." },
          { minutes: "Min 8–10", title: "Cierre postural", detail: "Incorporación lateral tranquila." },
        ],
      },
      {
        id: "sport",
        tabLabel: "Post-Entreno",
        angle: "22°–30° Atlético",
        focus: "Relajación muscular tras gimnasio o running",
        phases: [
          { minutes: "Min 1–3", title: "Calma respiratoria", detail: "Inclinación de 22°–25° con apoyo." },
          { minutes: "Min 4–7", title: "Control de piernas", detail: "Extensiones alternas lentas." },
          { minutes: "Min 8–10", title: "Descarga final", detail: "60 segundos de relajación continua." },
        ],
      },
      {
        id: "family",
        tabLabel: "Familia",
        angle: "12°–18° Ligero",
        focus: "Hábito diario de 10 minutos para jóvenes y adultos",
        phases: [
          { minutes: "Min 1–3", title: "Descarga tras estudios", detail: "Estiramiento suave sin tensión." },
          { minutes: "Min 4–7", title: "Simetría de hombros", detail: "Elevaciones alternas lentas." },
          { minutes: "Min 8–10", title: "Respiración final", detail: "Postura relajada antes de dormir." },
        ],
      },
    ],
  },
  fr: {
    eyebrow: "RITUEL QUOTIDIEN DE 10 MINUTES",
    heading: "Composez Votre Rituel Dos en 10 Minutes",
    subtitle: "Choisissez votre rythme de vie et testez le guide respiratoire de 60 secondes.",
    pacerTitle: "Guide Respiration & Allongement (60s)",
    pacerSubtitle: "À suivre en douceur à 15°–20° tête en haut :",
    startBtn: "Lancer 60s",
    pauseBtn: "Pause",
    resetBtn: "Réinitialiser",
    inhaleLabel: "Inspirez calmement",
    elongateLabel: "Allongez en douceur",
    exhaleLabel: "Expirez lentement",
    secondsLeft: "restantes",
    ctaLabel: "Choisir ma planche pour ce rituel",
    disclaimer: "Routine de bien-être général et d'entretien postural (General Wellness).",
    scenarios: [
      {
        id: "desk",
        tabLabel: "Bureau & Télétravail",
        angle: "18°–20° Tête en haut",
        focus: "Détente lombaire et épaules après une journée assise",
        phases: [
          { minutes: "Min 1–3", title: "Respiration passive", detail: "Allongé tête en haut, 10 respirations profondes." },
          { minutes: "Min 4–7", title: "Micro-mouvements", detail: "Douce extension sans forcer." },
          { minutes: "Min 8–10", title: "Gainage léger", detail: "Tonification douce sur l'expiration." },
        ],
      },
      {
        id: "morning",
        tabLabel: "Réveil Doux",
        angle: "12°–15° Doux",
        focus: "Réveil progressif du dos le matin",
        phases: [
          { minutes: "Min 1–3", title: "Décharge à 12°", detail: "Relâchement progressif sur le bois." },
          { minutes: "Min 4–7", title: "Ouverture thoracique", detail: "Mouvements lents des bras." },
          { minutes: "Min 8–10", title: "Posture droite", detail: "Sortie latérale en douceur." },
        ],
      },
      {
        id: "sport",
        tabLabel: "Après Sport",
        angle: "22°–30° Sport",
        focus: "Récupération musculaire après course, vélo ou ski",
        phases: [
          { minutes: "Min 1–3", title: "Retour au calme", detail: "Inclinaison 22°–25°." },
          { minutes: "Min 4–7", title: "Contrôle des jambes", detail: "Allongements lents." },
          { minutes: "Min 8–10", title: "Suspension calme", detail: "60 secondes d'allongement." },
        ],
      },
      {
        id: "family",
        tabLabel: "Famille & Ados",
        angle: "12°–18° Léger",
        focus: "Habitude quotidienne 10 min pour toute la famille",
        phases: [
          { minutes: "Min 1–3", title: "Pause post-écran", detail: "Détente douce en fin de journée." },
          { minutes: "Min 4–7", title: "Symétrie douce", detail: "Alignement des épaules." },
          { minutes: "Min 8–10", title: "Respiration calme", detail: "Posture apaisée." },
        ],
      },
    ],
  },
  de: {
    eyebrow: "10-MINUTEN-RÜCKENRITUAL",
    heading: "Ihr tägliches 10-Minuten-Entlastungsritual",
    subtitle: "Wählen Sie Ihren Alltag und testen Sie den 60-Sekunden-Atem-Pacer direkt hier.",
    pacerTitle: "60-Sekunden Atem- & Dehnungs-Pacer",
    pacerSubtitle: "Sanfter Rhythmus bei 15°–20° Kopf-oben-Neigung:",
    startBtn: "60s starten",
    pauseBtn: "Pause",
    resetBtn: "Reset",
    inhaleLabel: "Tief einatmen",
    elongateLabel: "Sanft strecken",
    exhaleLabel: "Langsam ausatmen",
    secondsLeft: "verbleibend",
    ctaLabel: "Board passend wählen",
    disclaimer: "Allgemeine Wellness- und Haltungsroutine für den Heimgebrauch.",
    scenarios: [
      {
        id: "desk",
        tabLabel: "Homeoffice",
        angle: "18°–20° Kopf oben",
        focus: "Sanfte Entlastung nach langem Sitzen",
        phases: [
          { minutes: "Min 1–3", title: "Ruhige Atmung", detail: "10 tiefe Atemzüge mit entspannten Schultern." },
          { minutes: "Min 4–7", title: "Mikro-Bewegungen", detail: "Kleine kontrollierte Dehnungen." },
          { minutes: "Min 8–10", title: "Sanfter Core", detail: "Leichte Rumpfspannung beim Ausatmen." },
        ],
      },
      {
        id: "morning",
        tabLabel: "Morgen-Reset",
        angle: "12°–15° Sanft",
        focus: "Locker in den Tag starten",
        phases: [
          { minutes: "Min 1–3", title: "Start bei 12°", detail: "Sanftes Aufliegen auf Kiefernholz." },
          { minutes: "Min 4–7", title: "Brustöffnung", detail: "Langsames Armstrecken." },
          { minutes: "Min 8–10", title: "Aufrechte Haltung", detail: "Ruhiges seitliches Aufstehen." },
        ],
      },
      {
        id: "sport",
        tabLabel: "Nach dem Sport",
        angle: "22°–30° Aktiv",
        focus: "Regeneration nach Laufen oder Krafttraining",
        phases: [
          { minutes: "Min 1–3", title: "Puls beruhigen", detail: "22°–25° Neigung." },
          { minutes: "Min 4–7", title: "Beinstreckung", detail: "Langsame kontrollierte Abläufe." },
          { minutes: "Min 8–10", title: "Ausklang", detail: "60 Sekunden ruhige Länge." },
        ],
      },
      {
        id: "family",
        tabLabel: "Familie",
        angle: "12°–18° Leicht",
        focus: "Tägliche 10-Minuten-Gewohnheit für Jung & Alt",
        phases: [
          { minutes: "Min 1–3", title: "Schul- & Büro-Pause", detail: "Leichte Entlastung." },
          { minutes: "Min 4–7", title: "Symmetrie", detail: "Ausgeglichene Streckung." },
          { minutes: "Min 8–10", title: "Ruhephase", detail: "Entspannt in den Abend." },
        ],
      },
    ],
  },
  pl: {
    eyebrow: "10-MINUTOWY RYTUAŁ DNIA",
    heading: "Zbuduj swój 10-minutowy rytuał dla pleców",
    subtitle: "Wybierz scenariusz dnia i wypróbuj 60-sekundowy rytm oddechu i rozluźnienia.",
    pacerTitle: "60-sekundowy Pacer Oddechu",
    pacerSubtitle: "Spokojny rytm pod kątem 15°–20° głową w górę:",
    startBtn: "Start 60s",
    pauseBtn: "Pauza",
    resetBtn: "Reset",
    inhaleLabel: "Głęboki wdech",
    elongateLabel: "Delikatne wydłużenie",
    exhaleLabel: "Powolny wydech",
    secondsLeft: "pozostało",
    ctaLabel: "Dobierz deskę do rytuału",
    disclaimer: "Ogólny program wellness i komfortu postawy do użytku domowego.",
    scenarios: [
      {
        id: "desk",
        tabLabel: "Praca biurowa",
        angle: "18°–20° głową w górę",
        focus: "Ulga dla lędźwi i barków po pracy przy biurku",
        phases: [
          { minutes: "1–3 min", title: "Spokojny oddech", detail: "10 głębokich wdechów na desce." },
          { minutes: "4–7 min", title: "Mikro-ruchy", detail: "Delikatne rozciąganie bez szarpnięć." },
          { minutes: "8–10 min", title: "Lekki core", detail: "Stabilizacja przy wydechu." },
        ],
      },
      {
        id: "morning",
        tabLabel: "Poranny reset",
        angle: "12°–15° łagodnie",
        focus: "Delikatny start kręgosłupa o poranku",
        phases: [
          { minutes: "1–3 min", title: "Kąt 12°", detail: "Łagodne ułożenie na sośnie." },
          { minutes: "4–7 min", title: "Otwarcie klatki", detail: "Powolne ruchy ramion." },
          { minutes: "8–10 min", title: "Równa postawa", detail: "Spokojne zejście na bok." },
        ],
      },
      {
        id: "sport",
        tabLabel: "Po treningu",
        angle: "22°–30° sport",
        focus: "Regeneracja po bieganiu lub siłowni",
        phases: [
          { minutes: "1–3 min", title: "Wyciszenie tętna", detail: "Kąt 22°–25°." },
          { minutes: "4–7 min", title: "Praca nóg", detail: "Kontrolowane prostowanie." },
          { minutes: "8–10 min", title: "Pełny relaks", detail: "60 sekund spokojnego rozluźnienia." },
        ],
      },
      {
        id: "family",
        tabLabel: "Dla rodziny",
        angle: "12°–18° lekki",
        focus: "Codzienny nawyk 10 minut dla rodziców i młodzieży",
        phases: [
          { minutes: "1–3 min", title: "Po szkole / pracy", detail: "Lekkie rozłożenie ciężaru." },
          { minutes: "4–7 min", title: "Symetria pleców", detail: "Równe ruchy ramion." },
          { minutes: "8–10 min", title: "Spokojny finisz", detail: "Wyrównanie oddechu." },
        ],
      },
    ],
  },
  nl: {
    eyebrow: "DAGELIJKS 10-MINUTEN RITUEEL",
    heading: "Stel Uw Dagelijkse 10-Minuten Rugritueel Samen",
    subtitle: "Kies uw dagritme en test meteen de 60-seconden ademhalings- en rek-pacer.",
    pacerTitle: "60-Seconden Adem & Stretch Pacer",
    pacerSubtitle: "Volg dit rustige ritme op 15°–20° hoofd-omhoog:",
    startBtn: "Start 60s",
    pauseBtn: "Pauze",
    resetBtn: "Reset",
    inhaleLabel: "Adem rustig in",
    elongateLabel: "Verleng zachtjes",
    exhaleLabel: "Adem traag uit",
    secondsLeft: "resterend",
    ctaLabel: "Kies uw board",
    disclaimer: "Algemene wellness- en houdingsroutine voor thuiscomfort.",
    scenarios: [
      {
        id: "desk",
        tabLabel: "Thuiswerk & Kantoor",
        angle: "18°–20° Hoofd omhoog",
        focus: "Zachte ontlasting na een werkdag achter het scherm",
        phases: [
          { minutes: "Min 1–3", title: "Passieve ademhaling", detail: "10 diepe rustige ademhalingen." },
          { minutes: "Min 4–7", title: "Micro-bewegingen", detail: "Zachte gecontroleerde verlenging." },
          { minutes: "Min 8–10", title: "Lichte core", detail: "Subtiele activatie bij uitademing." },
        ],
      },
      {
        id: "morning",
        tabLabel: "Ochtendreset",
        angle: "12°–15° Zacht",
        focus: "Rustig wakker worden voor de rug",
        phases: [
          { minutes: "Min 1–3", title: "Start op 12°", detail: "Ontspannen op natuurlijk grenen." },
          { minutes: "Min 4–7", title: "Borstopening", detail: "Trage armbewegingen." },
          { minutes: "Min 8–10", title: "Rechte houding", detail: "Zijwaarts rustig opstaan." },
        ],
      },
      {
        id: "sport",
        tabLabel: "Na Sport",
        angle: "22°–30° Actief",
        focus: "Herstel na fietsen, hardlopen of gym",
        phases: [
          { minutes: "Min 1–3", title: "Hartslag laten dalen", detail: "22°–25° helling." },
          { minutes: "Min 4–7", title: "Beenstrekking", detail: "Beheerste bewegingen." },
          { minutes: "Min 8–10", title: "Slotontspanning", detail: "60 seconden rustige lengte." },
        ],
      },
      {
        id: "family",
        tabLabel: "Gezin & Houding",
        angle: "12°–18° Licht",
        focus: "Dagelijkse gewoonte van 10 min voor het hele gezin",
        phases: [
          { minutes: "Min 1–3", title: "Na school of werk", detail: "Lichte ontlading." },
          { minutes: "Min 4–7", title: "Symmetrie", detail: "Gelijkmatige strekking." },
          { minutes: "Min 8–10", title: "Rustig afronden", detail: "Ontspannen houding." },
        ],
      },
    ],
  },
  it: {
    eyebrow: "RITUALE QUOTIDIANO DI 10 MINUTI",
    heading: "Crea il Tuo Rituale Schiena in 10 Minuti",
    subtitle: "Scegli il tuo momento della giornata e prova subito la guida respiratoria di 60 secondi.",
    pacerTitle: "Guida Respiro & Allungamento (60s)",
    pacerSubtitle: "Segui questo ritmo dolce a 15°–20° a testa in su:",
    startBtn: "Avvia 60s",
    pauseBtn: "Pausa",
    resetBtn: "Reset",
    inhaleLabel: "Inspira profondamente",
    elongateLabel: "Allunga con dolcezza",
    exhaleLabel: "Espira lentamente",
    secondsLeft: "rimanenti",
    ctaLabel: "Scegli la tavola per questo rituale",
    disclaimer: "Routine di benessere generale (General Wellness) per comfort e postura quotidiana.",
    scenarios: [
      { id: "desk", tabLabel: "Ufficio / PC", angle: "18°–20° Testa in su", focus: "Rilascio dolce dopo ore seduti alla scrivania", phases: [{ minutes: "Min 1–3", title: "Respiro passivo", detail: "10 respiri lenti sul pino naturale." }, { minutes: "Min 4–7", title: "Micro-allungamenti", detail: "Movimenti controllati senza forzare." }, { minutes: "Min 8–10", title: "Attivazione leggera", detail: "Tono dolce sull'espirazione." }] },
      { id: "morning", tabLabel: "Risveglio Mattutino", angle: "12°–15° Dolce", focus: "Postura elastica a inizio giornata", phases: [{ minutes: "Min 1–3", title: "Partenza a 12°", detail: "Rilassamento graduale." }, { minutes: "Min 4–7", title: "Apertura toracica", detail: "Distensione lenta delle braccia." }, { minutes: "Min 8–10", title: "Postura eretta", detail: "Uscita laterale tranquilla." }] },
      { id: "sport", tabLabel: "Post-Allenamento", angle: "22°–30° Sportivo", focus: "Defaticamento dopo corsa o palestra", phases: [{ minutes: "Min 1–3", title: "Calma del battito", detail: "Inclinazione 22°–25°." }, { minutes: "Min 4–7", title: "Controllo gambe", detail: "Estensioni lente e guidate." }, { minutes: "Min 8–10", title: "Rilascio finale", detail: "60 secondi di distensione completa." }] },
      { id: "family", tabLabel: "Famiglia", angle: "12°–18° Leggero", focus: "Abitudine quotidiana da 10 minuti per tutta la famiglia", phases: [{ minutes: "Min 1–3", title: "Pausa post-studio", detail: "Scarico delicato." }, { minutes: "Min 4–7", title: "Simmetria spalle", detail: "Movimenti equilibrati." }, { minutes: "Min 8–10", title: "Respiro finale", detail: "Postura rilassata." }] },
    ],
  },
  cs: {
    eyebrow: "10MINUTOVÝ DENNÍ RITUÁL",
    heading: "Sestavte si 10minutový Rituál pro Záda",
    subtitle: "Vyberte svůj denní scénář a vyzkoušejte 60sekundový dechový pacer hned teď.",
    pacerTitle: "60sekundový Dechový a Protažovací Pacer",
    pacerSubtitle: "Klidný rytmus pod úhlem 15°–20° hlavou nahoru:",
    startBtn: "Spustit 60s",
    pauseBtn: "Pauza",
    resetBtn: "Reset",
    inhaleLabel: "Hluboký nádech",
    elongateLabel: "Jemné protažení",
    exhaleLabel: "Pomalý výdech",
    secondsLeft: "zbývá",
    ctaLabel: "Vybrat lavici k rituálu",
    disclaimer: "Obecná wellness rutina pro každodenní komfort a zdravé držení těla.",
    scenarios: [
      { id: "desk", tabLabel: "Práce u PC", angle: "18°–20° Hlavou nahoru", focus: "Jemná úleva po dlouhém sezení u počítače", phases: [{ minutes: "1–3 min", title: "Klidný dech", detail: "10 pomalých nádechů na borovici." }, { minutes: "4–7 min", title: "Mikro-pohyby", detail: "Kontrolované protažení bez švihů." }, { minutes: "8–10 min", title: "Lehký core", detail: "Jemná aktivace při výdechu." }] },
      { id: "morning", tabLabel: "Ranní probuzení", angle: "12°–15° Jemný", focus: "Lehký start zad před odchodem", phases: [{ minutes: "1–3 min", title: "Start pod 12°", detail: "Přirozené uvolnění." }, { minutes: "4–7 min", title: "Otevření hrudníku", detail: "Pomalé vzpažení na vozíku." }, { minutes: "8–10 min", title: "Rovný postoj", detail: "Klidné vstání do boku." }] },
      { id: "sport", tabLabel: "Po sportu", angle: "22°–30° Aktivní", focus: "Regenerace po běhu či posilovně", phases: [{ minutes: "1–3 min", title: "Zklidnění tepu", detail: "Úhel 22°–25°." }, { minutes: "4–7 min", title: "Práce nohou", detail: "Pomalé kontrolované spouštění." }, { minutes: "8–10 min", title: "Finální relax", detail: "60 sekund klidné délky." }] },
      { id: "family", tabLabel: "Pro rodinu", angle: "12°–18° Lehký", focus: "Denní 10minutový návyk pro rodiče a děti", phases: [{ minutes: "1–3 min", title: "Po škole / práci", detail: "Lehké vyvěšení." }, { minutes: "4–7 min", title: "Symetrie zad", detail: "Rovnoměrné protažení." }, { minutes: "8–10 min", title: "Klidný dech", detail: "Uvolněné držení těla." }] },
    ],
  },
  sk: {
    eyebrow: "10-MINÚTOVÝ DENNÝ RITUÁL",
    heading: "Zostavte si 10-minútový Rituál pre Chrbát",
    subtitle: "Vyberte si váš denný režim a vyskúšajte 60-sekundový dychový časovač priamo tu.",
    pacerTitle: "60-sekundový Dychový Pacer",
    pacerSubtitle: "Pokojný rytmus pod uhlom 15°–20° hlavou nahor:",
    startBtn: "Spustiť 60s",
    pauseBtn: "Pauza",
    resetBtn: "Reset",
    inhaleLabel: "Hlboký nádych",
    elongateLabel: "Jemné natiahnutie",
    exhaleLabel: "Pomalý výdych",
    secondsLeft: "zostáva",
    ctaLabel: "Vybrať dosku k rituálu",
    disclaimer: "Všeobecná wellness rutina pre každodenné pohodlie a správne držanie tela.",
    scenarios: [
      { id: "desk", tabLabel: "Práca za PC", angle: "18°–20° Hlavou nahor", focus: "Jemné uvoľnenie po dlhom sedení", phases: [{ minutes: "1–3 min", title: "Pasívny dych", detail: "10 pomalých nádychov." }, { minutes: "4–7 min", title: "Mikro-pohyby", detail: "Kontrolované natiahnutie bez švihov." }, { minutes: "8–10 min", title: "Ľahký stred tela", detail: "Jemná aktivácia s výdychom." }] },
      { id: "morning", tabLabel: "Ranný štart", angle: "12°–15° Jemný", focus: "Svieži chrbát na začiatok dňa", phases: [{ minutes: "1–3 min", title: "Uhol 12°", detail: "Plynulé uvoľnenie." }, { minutes: "4–7 min", title: "Otvorenie hrudníka", detail: "Pomalé pohyby rúk." }, { minutes: "8–10 min", title: "Vzpriamený postoj", detail: "Pokojné postavenie nabok." }] },
      { id: "sport", tabLabel: "Po športe", angle: "22°–30° Aktívny", focus: "Regenerácia po behu alebo tréningu", phases: [{ minutes: "1–3 min", title: "Upokojenie tepu", detail: "Sklon 22°–25°." }, { minutes: "4–7 min", title: "Kontrola nôh", detail: "Pomalé spúšťanie." }, { minutes: "8–10 min", title: "Záverečný oddych", detail: "60 sekúnd pokojnej dĺžky." }] },
      { id: "family", tabLabel: "Pre rodinu", angle: "12°–18° Ľahký", focus: "Denný 10-minútový návyk pre celú rodinu", phases: [{ minutes: "1–3 min", title: "Po škole / práci", detail: "Jemné uvoľnenie." }, { minutes: "4–7 min", title: "Symetria ramien", detail: "Rovnomerné natiahnutie." }, { minutes: "8–10 min", title: "Pokojný výdych", detail: "Uvoľnené držanie tela." }] },
    ],
  },
  ro: {
    eyebrow: "RITUAL ZILNIC DE 10 MINUTE",
    heading: "Construiește-ți Ritualul Zilnic de 10 Minute",
    subtitle: "Alege scenariul tău zilnic și testează acum ghidajul respirator de 60 de secunde.",
    pacerTitle: "Ghid Respirație & Alungire (60s)",
    pacerSubtitle: "Urmează acest ritm blând la 15°–20° cu capul sus:",
    startBtn: "Start 60s",
    pauseBtn: "Pauză",
    resetBtn: "Reset",
    inhaleLabel: "Inspiră adânc",
    elongateLabel: "Alungește blând",
    exhaleLabel: "Expiră lent",
    secondsLeft: "rămase",
    ctaLabel: "Alege placa pentru acest ritual",
    disclaimer: "Rutină generală de wellness pentru confort zilnic și postură.",
    scenarios: [
      { id: "desk", tabLabel: "Birou / Laptop", angle: "18°–20° Capul sus", focus: "Relaxare blândă după ore la birou", phases: [{ minutes: "Min 1–3", title: "Respirație pasivă", detail: "10 respirații lente pe pin natural." }, { minutes: "Min 4–7", title: "Micro-mișcări", detail: "Întindere ușoară fără forțare." }, { minutes: "Min 8–10", title: "Tonus blând", detail: "Activare ușoară pe expirație." }] },
      { id: "morning", tabLabel: "Dimineața", angle: "12°–15° Blând", focus: "Deșteptare ușoară a posturii", phases: [{ minutes: "Min 1–3", title: "Start la 12°", detail: "Detensionare treptată." }, { minutes: "Min 4–7", title: "Deschidere toracică", detail: "Mișcări lente ale brațelor." }, { minutes: "Min 8–10", title: "Postură dreaptă", detail: "Ridicare laterală calmă." }] },
      { id: "sport", tabLabel: "După Sport", angle: "22°–30° Activ", focus: "Refacere după alergare sau sală", phases: [{ minutes: "Min 1–3", title: "Liniștirea pulsului", detail: "Înclinație 22°–25°." }, { minutes: "Min 4–7", title: "Control picioare", detail: "Coborâri lente controlate." }, { minutes: "Min 8–10", title: "Relaxare finală", detail: "60 de secunde de detensionare." }] },
      { id: "family", tabLabel: "Familie", angle: "12°–18° Ușor", focus: "Obicei zilnic de 10 minute pentru părinți și adolescenți", phases: [{ minutes: "Min 1–3", title: "După școală", detail: "Relaxează spatele." }, { minutes: "Min 4–7", title: "Simetrie umeri", detail: "Alungiri echilibrate." }, { minutes: "Min 8–10", title: "Respirație calmă", detail: "Postură relaxată." }] },
    ],
  },
  pt: {
    eyebrow: "RITUAL DIÁRIO DE 10 MINUTOS",
    heading: "Crie o Seu Ritual Diário de 10 Minutos",
    subtitle: "Escolha o seu ritmo diário e experimente agora o guia de respiração de 60 segundos.",
    pacerTitle: "Guia de Respiração & Alongamento (60s)",
    pacerSubtitle: "Siga este ritmo suave a 15°–20° com a cabeça elevada:",
    startBtn: "Iniciar 60s",
    pauseBtn: "Pausa",
    resetBtn: "Reiniciar",
    inhaleLabel: "Inspire fundo",
    elongateLabel: "Alongue suave",
    exhaleLabel: "Expire lento",
    secondsLeft: "restantes",
    ctaLabel: "Escolher tábua para este ritual",
    disclaimer: "Rotina de bem-estar geral (General Wellness) para postura e conforto diário.",
    scenarios: [
      { id: "desk", tabLabel: "Escritório / PC", angle: "18°–20° Cabeça cima", focus: "Alívio lombar suave após horas sentado", phases: [{ minutes: "Min 1–3", title: "Respiração passiva", detail: "10 respirações lentas." }, { minutes: "Min 4–7", title: "Micro-movimentos", detail: "Alongamento controlado sem forçar." }, { minutes: "Min 8–10", title: "Ativação leve", detail: "Tensão suave ao expirar." }] },
      { id: "morning", tabLabel: "Manhã", angle: "12°–15° Suave", focus: "Despertar leve da postura", phases: [{ minutes: "Min 1–3", title: "Início a 12°", detail: "Relaxamento natural." }, { minutes: "Min 4–7", title: "Abertura torácica", detail: "Movimentos lentos dos braços." }, { minutes: "Min 8–10", title: "Postura direita", detail: "Saída lateral tranquila." }] },
      { id: "sport", tabLabel: "Pós-Treino", angle: "22°–30° Atlético", focus: "Recuperação após corrida ou ginásio", phases: [{ minutes: "Min 1–3", title: "Baixar ritmo", detail: "Inclinação 22°–25°." }, { minutes: "Min 4–7", title: "Controlo pernas", detail: "Extensões lentas." }, { minutes: "Min 8–10", title: "Relaxamento final", detail: "60 segundos contínuos." }] },
      { id: "family", tabLabel: "Família", angle: "12°–18° Leve", focus: "Hábito diário de 10 minutos para toda a família", phases: [{ minutes: "Min 1–3", title: "Após estudo/ecrãs", detail: "Descanso suave." }, { minutes: "Min 4–7", title: "Simetria ombros", detail: "Alongamentos equilibrados." }, { minutes: "Min 8–10", title: "Respiração calma", detail: "Postura serena." }] },
    ],
  },
  sv: {
    eyebrow: "DAGLIG 10-MINUTERSRITUAL",
    heading: "Bygg Din Dagliga 10-Minutersryggrutinen",
    subtitle: "Välj ditt vardagsscenario och testa 60-sekunders andningsguiden direkt här.",
    pacerTitle: "60-Sekunders Andnings- & Sträckguide",
    pacerSubtitle: "Följ denna lugna rytm i 15°–20° huvud-upp-lutning:",
    startBtn: "Starta 60s",
    pauseBtn: "Paus",
    resetBtn: "Nollställ",
    inhaleLabel: "Andas in djupt",
    elongateLabel: "Förläng mjukt",
    exhaleLabel: "Andas ut sakta",
    secondsLeft: "kvar",
    ctaLabel: "Välj bräda för denna rutin",
    disclaimer: "Allmän friskvårds- och hållningsrutin för dagligt välbefinnande hemma.",
    scenarios: [
      { id: "desk", tabLabel: "Hemmakontor", angle: "18°–20° Huvud upp", focus: "Skonsam avlastning efter en dag framför skärm", phases: [{ minutes: "Min 1–3", title: "Passiv andning", detail: "10 lugna andetag på furubrädan." }, { minutes: "Min 4–7", title: "Mikro-rörelser", detail: "Mjuk förlängning utan ryck." }, { minutes: "Min 8–10", title: "Lätt bålaktivering", detail: "Lätt spänning vid utandning." }] },
      { id: "morning", tabLabel: "Morgonstart", angle: "12°–15° Mjuk", focus: "Vakna med rak och mjuk hållning", phases: [{ minutes: "Min 1–3", title: "Start i 12°", detail: "Lugn avslappning." }, { minutes: "Min 4–7", title: "Bröstöppning", detail: "Långsamma armlyft." }, { minutes: "Min 8–10", title: "Rak hållning", detail: "Lugn sidresning." }] },
      { id: "sport", tabLabel: "Efter Träning", angle: "22°–30° Aktiv", focus: "Återhämtning efter löpning, skidåkning eller gym", phases: [{ minutes: "Min 1–3", title: "Lugna pulsen", detail: "22°–25° lutning." }, { minutes: "Min 4–7", title: "Bensträck", detail: "Kontrollerade rörelser." }, { minutes: "Min 8–10", title: "Avslutande vila", detail: "60 sekunders lugn längd." }] },
      { id: "family", tabLabel: "Familj & Tonår", angle: "12°–18° Lätt", focus: "10 minuters daglig vana för föräldrar och ungdomar", phases: [{ minutes: "Min 1–3", title: "Efter skola/jobb", detail: "Mjuk avlastning." }, { minutes: "Min 4–7", title: "Symmetri", detail: "Jämn sträckning." }, { minutes: "Min 8–10", title: "Lugn andning", detail: "Avslappnad hållning." }] },
    ],
  },
  hu: {
    eyebrow: "NAPI 10 PERCES RUTIN",
    heading: "Állítsa Össze Napi 10 Perces Gerinc-Ritualéját",
    subtitle: "Válassza ki a napi életmódját és próbálja ki azonnal a 60 másodperces légzésvezetőt.",
    pacerTitle: "60 Másodperces Légzés & Nyújtás Vezető",
    pacerSubtitle: "Kövesse ezt a nyugodt ritmust 15°–20°-os fejjel felfelé szögben:",
    startBtn: "60 mp indítása",
    pauseBtn: "Szünet",
    resetBtn: "Vissza",
    inhaleLabel: "Mély belégzés",
    elongateLabel: "Finom nyújtózás",
    exhaleLabel: "Lassú kilégzés",
    secondsLeft: "hátravan",
    ctaLabel: "Pad választása a rutinhoz",
    disclaimer: "Általános wellness és testtartás-támogató otthoni rutin.",
    scenarios: [
      { id: "desk", tabLabel: "Irodai / Home Office", angle: "18°–20° Fejjel fent", focus: "Lágy tehermentesítés hosszú ülőmunka után", phases: [{ minutes: "1–3 perc", title: "Nyugodt légzés", detail: "10 lassú légvétel a fenyőlapon." }, { minutes: "4–7 perc", title: "Mikro-mozgások", detail: "Finom, rángatásmentes nyújtás." }, { minutes: "8–10 perc", title: "Könnyű törzsfeszítés", detail: "Gyengéd aktiválás kilégzéskor." }] },
      { id: "morning", tabLabel: "Reggeli Indítás", angle: "12°–15° Kímélő", focus: "Friss, egyenes tartás reggel", phases: [{ minutes: "1–3 perc", title: "12°-os kezdés", detail: "Természetes ellazulás." }, { minutes: "4–7 perc", title: "Mellkasnyitás", detail: "Lassú karnyújtások." }, { minutes: "8–10 perc", title: "Egyenes tartás", detail: "Nyugodt oldalsó felkelés." }] },
      { id: "sport", tabLabel: "Edzés Után", angle: "22°–30° Sportos", focus: "Regeneráció futás vagy súlyzós edzés után", phases: [{ minutes: "1–3 perc", title: "Pulzus megnyugtatása", detail: "22°–25° dőlésszög." }, { minutes: "4–7 perc", title: "Lábkontroll", detail: "Lassú, irányított mozdulatok." }, { minutes: "8–10 perc", title: "Végső ellazulás", detail: "60 másodperc teljes nyújtás." }] },
      { id: "family", tabLabel: "Családi Rutin", angle: "12°–18° Könnyű", focus: "Napi 10 perces szokás szülőknek és diákoknak", phases: [{ minutes: "1–3 perc", title: "Iskola / munka után", detail: "Könnyed pihenés." }, { minutes: "4–7 perc", title: "Szimmetria", detail: "Egyenletes nyújtás." }, { minutes: "8–10 perc", title: "Nyugodt zárás", detail: "Kiegyensúlyozott tartás." }] },
    ],
  },
  he: {
    eyebrow: "שגרת בריאות יומית של 10 דקות",
    heading: "בנו את שגרת ה-10 דקות היומית לגב",
    subtitle: "בחרו את שגרת היום שלכם, צפו בתוכנית 3 השלבים עם הראש למעלה ונסו עכשיו את מד הנשימה ל-60 שניות.",
    pacerTitle: "מד נשימה ומתיחה מודרכת (60 שניות)",
    pacerSubtitle: "קצב רגוע על הלוח בזווית 15°–20° עם הראש כלפי מעלה:",
    startBtn: "התחל 60 שניות",
    pauseBtn: "השהה",
    resetBtn: "אפס",
    inhaleLabel: "שאיפה עמוקה ורגועה",
    elongateLabel: "התארכות עדינה של הגב",
    exhaleLabel: "נשיפה איטית ושחרור",
    secondsLeft: "שניות נותרו",
    ctaLabel: "התאמת לוח לשגרה הזו",
    disclaimer: "שגרת Wellness יומית לטיפוח יציבה ונוחות כללית בבית.",
    scenarios: [
      { id: "desk", tabLabel: "הייטק ועבודה מול מסך", angle: "18°–20° ראש למעלה", focus: "שחרור עדין לגב התחתון ולכתפיים אחרי יום ישיבה", phases: [{ minutes: "דקות 1–3", title: "נשימה פסיבית ושחרור כתפיים", detail: "שכיבה נוחה על עץ האורן עם 10 נשימות עמוקות." }, { minutes: "דקות 4–7", title: "תנועות מיקרו עדינות", detail: "הארכה איטית ומבוקרת ללא מאמץ פתאומי." }, { minutes: "דקות 8–10", title: "ייצוב עדין של הליבה", detail: "חיזוק מתון בזמן הנשיפה וקימה רגועה מהצד." }] },
      { id: "morning", tabLabel: "רענון בוקר", angle: "12°–15° עדין", focus: "יציבה זקופה ותחושת קלילות בתחילת היום", phases: [{ minutes: "דקות 1–3", title: "התחלה רכה ב-12°", detail: "הרפיה טבעית של שרירי הגב." }, { minutes: "דקות 4–7", title: "פתיחת בית החזה", detail: "מתיחות ידיים איטיות מעבר לראש." }, { minutes: "דקות 8–10", title: "יציבה מאוזנת", detail: "חזרה הדרגתית לעמידה זקופה." }] },
      { id: "sport", tabLabel: "אחרי ריצה / חדר כושר", angle: "22°–30° ספורטיבי", focus: "שחרור אחרי אימון כוח, ריצה או פילאטיס", phases: [{ minutes: "דקות 1–3", title: "הורדת דופק והרפיה", detail: "זווית 22°–25° עם תמיכה." }, { minutes: "דקות 4–7", title: "שליטה איטית ברגליים", detail: "תנועות רגליים מבוקרות." }, { minutes: "דקות 8–10", title: "סיום מתיחה מלא", detail: "60 שניות של הרפיה שקטה." }] },
      { id: "family", tabLabel: "לכל המשפחה", angle: "12°–18° קל", focus: "הרגל יומי של 10 דקות להורים ולבני נוער", phases: [{ minutes: "דקות 1–3", title: "פריקה אחרי לימודים", detail: "מנוחה מרווחת על הלוח." }, { minutes: "דקות 4–7", title: "סימטריה לכתפיים", detail: "הנפות ידיים מאוזנות." }, { minutes: "דקות 8–10", title: "נשימה רגועה", detail: "סיום נינוח לפני שינה." }] },
    ],
  },
};

export function DailySpineRitualBuilder({
  lang,
  wave1Locale,
}: {
  lang: Locale;
  wave1Locale?: EuWave1Locale;
}) {
  const displayLang: FullExperienceLocale = wave1Locale ?? lang;
  const copy = RITUAL_COPY[displayLang];
  const deskTag = getRegionalDeskTag(displayLang, copy.scenarios[0].tabLabel);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const activeScenario = copy.scenarios[scenarioIdx] || copy.scenarios[0];
  const elapsed = 60 - secondsLeft;
  const cycleSec = elapsed % 14;
  const phaseCue =
    cycleSec < 4
      ? copy.inhaleLabel
      : cycleSec < 8
      ? copy.elongateLabel
      : copy.exhaleLabel;
  const progressPct = Math.round(((60 - secondsLeft) / 60) * 100);

  const ctaHref = wave1Locale
    ? `/order/?product=3-piece-travel-board&width=standard&shipping=direct${
        wave1Locale === "he" ? "&state=Israel+%28Long-Haul+Air%29" : ""
      }&routine=${activeScenario.id}&step=1#order-form`
    : `${getLocalizedHref("/order/", lang)}?routine=${activeScenario.id}#order-form`;

  return (
    <section id="ritual-builder" className="mx-auto max-w-7xl px-4 py-10 sm:py-16">
      <div className="max-w-3xl">
        <div className="regional-craft-divider mb-4 w-24 rounded-full" />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-600/30 bg-teal-500/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-teal-800">
          <Clock className="h-3.5 w-3.5" />
          <span>{copy.eyebrow}</span>
        </span>
        <h2 className="mt-3 font-display text-2xl font-black tracking-tight text-slate-950 sm:text-3xl md:text-4xl">
          {copy.heading}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {copy.subtitle}
        </p>
      </div>

      <div className="no-scrollbar mt-5 flex max-w-full snap-x gap-2 overflow-x-auto pb-1 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {copy.scenarios.map((scenario, idx) => {
          const active = idx === scenarioIdx;
          const label = idx === 0 ? deskTag : scenario.tabLabel;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => setScenarioIdx(idx)}
              className={`min-h-[44px] shrink-0 snap-start whitespace-nowrap rounded-2xl border px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                active
                  ? "border-slate-950 bg-slate-950 text-white shadow-sm"
                  : "border-stone-200 bg-white text-slate-700 hover:border-teal-600 hover:text-teal-800"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-12">
        <div className="regional-card min-w-0 space-y-4 rounded-3xl border border-stone-200 p-4 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3.5 sm:pb-4">
            <div>
              <span className="text-xs font-bold text-slate-500">{activeScenario.focus}</span>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-800">
              {activeScenario.angle}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {activeScenario.phases.map((phase) => (
              <div
                key={phase.minutes}
                className="flex min-w-0 flex-col rounded-2xl border border-stone-200 bg-[var(--surface-tint)] p-3.5 sm:p-4"
              >
                <span className="inline-block w-fit rounded-lg bg-white px-2.5 py-0.5 text-[11px] font-black text-amber-800 shadow-2xs">
                  {phase.minutes}
                </span>
                <h3 className="mt-2 font-display text-sm font-black text-slate-950 sm:mt-2.5">
                  {phase.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:pt-2">
            <p className="max-w-lg text-[11px] leading-relaxed text-slate-500">
              {copy.disclaimer}
            </p>
            <Link
              href={ctaHref}
              data-track-location="ritual_builder_cta"
              className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-2xl bg-teal-700 px-5 py-3 text-center text-xs font-black text-white shadow-sm transition hover:bg-teal-800 sm:w-auto sm:text-sm"
            >
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>{copy.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>
        </div>

        <div className="regional-hero-bg relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-5 text-white shadow-md sm:p-6 lg:col-span-5">
          <div aria-hidden="true" className="regional-hero-motif pointer-events-none absolute inset-0" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              <Wind className="h-4 w-4" />
              <span>{copy.pacerTitle}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {copy.pacerSubtitle}
            </p>
          </div>

          <div className="relative z-10 my-5 flex flex-col items-center justify-center text-center sm:my-6">
            <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-emerald-400/40 bg-white/5 backdrop-blur sm:h-32 sm:w-32">
              <span className="font-mono text-2xl font-black text-white sm:text-3xl">
                {secondsLeft}s
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                {copy.secondsLeft}
              </span>
            </div>
            <div className="mt-3.5 text-sm font-black text-amber-300 sm:mt-4">
              {secondsLeft === 0 ? "✓ 100%" : phaseCue}
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) setSecondsLeft(60);
                setRunning((prev) => !prev);
              }}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-4 py-3 text-xs font-black text-slate-950 transition hover:bg-emerald-300 sm:text-sm"
            >
              {running ? (
                <>
                  <Pause className="h-4 w-4" />
                  <span>{copy.pauseBtn}</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  <span>{copy.startBtn}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(60);
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{copy.resetBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
