import { ConditionGoal } from "@/lib/physics";
import { IS_CANADA } from "@/lib/region-config";

export interface ConditionPageData {
  slug: string;
  goalKey: ConditionGoal;
  shortTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  summary: string;
  recommendedAngle: string;
  dailyDuration: string;
  targetZone: string;
  recommendedProductSlug: string;
  heroImage: string;
  mechanisms: Array<{ title: string; detail: string }>;
  routineSteps: Array<{ phase: string; angle: string; action: string }>;
  safetyNote: string;
  faqs: Array<{ q: string; a: string }>;
}

export const CONDITIONS: ConditionPageData[] = [
  {
    slug: "herniated-disc-l4-l5",
    goalKey: "hernia",
    shortTitle: "Herniated & Bulging Discs (L4–L5 / L5–S1)",
    title: "Home Spinal Decompression for Herniated & Bulging Discs (L4–L5 & L5–S1)",
    metaTitle: "Spinal Decompression for Herniated & Bulging Disc (L4–L5 / L5–S1) | Evminov",
    metaDescription:
      "Controlled 10°–18° home spinal decompression and slip disc traction for L4–L5 & L5–S1 herniated or bulging discs on Carpathian pine — zero inversion.",
    eyebrow: "Lumbar Wellness Funnel • L4–S1 Focus",
    summary:
      "The lower lumbar discs (L4–L5 and L5–S1) absorb over 60% of upper-body axial load and are the most common sites of bulging, protruding, and herniated ('slip') discs. Controlled low-angle home spinal decompression removes gravitational compression while micro-movements activate deep stabilizing muscles—available in Standard 26 cm or Reinforced Wide 30 cm (up to 330 lbs).",
    recommendedAngle: "10° – 18° Low Incline",
    dailyDuration: "10–12 min, 1–2× daily",
    targetZone: "Lumbar L4–L5 & L5–S1",
    recommendedProductSlug: "3-piece-travel-board",
    heroImage: "/images/gallery/supine-spinal-elongation.jpg",
    mechanisms: [
      {
        title: "Fractional Bodyweight Unloading",
        detail: "Resting supine at 10°–18° lowers axial lumbar compression smoothly without jerky motorized pulls or upside-down blood rush.",
      },
      {
        title: "Flexing Carpathian Pine Cushioning",
        detail: "Unlike rigid steel benches, laminated pine yields microscopically with each breath, encouraging guarded paraspinal muscles to relax.",
      },
      {
        title: "Deep Multifidus Conditioning",
        detail: "Once acute tightness subsides, tiny pelvic tilts under traction train the deep stabilizers that support disc alignment upright.",
      },
    ],
    routineSteps: [
      { phase: "Week 1–2 (Gentle Unloading)", angle: "8° – 12°", action: "Supine relaxed traction + slow diaphragmatic breathing and ankle pumps (8 min)." },
      { phase: "Week 3–4 (Mobility)", angle: "12° – 18°", action: "Add gentle pelvic flattening and alternating knee-slide glides with zero pain." },
      { phase: "Month 2+ (Stabilization)", angle: "18° – 25°", action: "Progressive micro-amplitude core holds to maintain daily disc comfort." },
    ],
    safetyNote:
      "Always consult your physician before starting traction if you have an acute disc extrusion, progressive leg weakness, or numbness.",
    faqs: [
      {
        q: "What starting angle is best for sensitive L4–L5 discs?",
        a: "Start gently at 8° to 12° for 6–8 minutes so your lower back muscles relax completely without guarding. Only increase angle once low-angle sessions feel effortless.",
      },
      {
        q: "How do L4–L5 vs. L5–S1 traction angles work, and should I choose Standard 26 cm or Wide 30 cm?",
        a: "For acute L4–L5 or L5–S1 bulging and herniated discs, begin at 8°–15° with slightly bent knees before progressing to 15°–20°. Choose Standard 26 cm up to 100 kg (220 lbs) or Reinforced Wide 30 cm (>100 kg / up to 330 lbs) for wider shoulder support and extra panel stability.",
      },
      {
        q: "Should I mount the board or use the Free-Standing Stand?",
        a: "Both provide identical biomechanics. Choose the 16\" stud wall mount if you own your home, or add the Demountable Stand if you rent.",
      },
    ],
  },
  {
    slug: "sciatica-relief",
    goalKey: "sciatica",
    shortTitle: "Sciatica & Pinched Nerve",
    title: "Sciatica & Pinched Nerve Relief at Home — Safe Spine Decompression",
    metaTitle: "Sciatica Relief Equipment at Home | Evminov Inclined Spine Board",
    metaDescription:
      "Immediate lower-back nerve tension unloading at home for sciatica & pinched nerves. Non-inverted 10°–18° lumbar traction on pine with zero ankle clamps.",
    eyebrow: "Lower Back & Leg Tension • Sciatica Comfort",
    summary:
      "Radiating glute and leg discomfort from a lumbar pinched nerve is worsened by sitting and compressed L4–S1 discs. Non-inverted 10°–18° home lumbar traction paired with bent-knee relaxation delivers controlled nerve-root unloading while piriformis and lower-back muscles release smoothly.",
    recommendedAngle: "10° – 18° Incline",
    dailyDuration: "10–12 min daily",
    targetZone: "L4–S1 & Sciatic Pathway",
    recommendedProductSlug: "3-piece-travel-board",
    heroImage: "/images/gallery/lumbar-single-leg-lift.jpg",
    mechanisms: [
      {
        title: "Zero Ankle Torque",
        detail: "Inversion table ankle locks often twist the pelvis and irritate the sciatic nerve. Overhead carriage grips leave your legs and hips relaxed.",
      },
      {
        title: "Gentle Unilateral Leg Slides",
        detail: "Bending one knee gently along the smooth pine board eases hamstring pull while supporting lumbar decompression.",
      },
    ],
    routineSteps: [
      { phase: "Step 1 (Settle)", angle: "10° – 12°", action: "Lie supine with knees slightly bent; relax shoulders and breathe deeply for 4 minutes." },
      { phase: "Step 2 (Gentle Glide)", angle: "12° – 16°", action: "Perform slow alternating ankle flexions and pain-free single-leg slides." },
      { phase: "Step 3 (Rest & Exit)", angle: "10°", action: "Rest 2 minutes passively, then roll gently onto your side before standing." },
    ],
    safetyNote:
      "Stop immediately if any movement increases sharp radiating pain below the knee, and seek prompt medical evaluation for severe numbness or weakness.",
    faqs: [
      {
        q: "Why is an inclined board better than floor stretching for sciatic discomfort?",
        a: "Floor stretches can compress lumbar discs when bending forward. The Evminov board unloads axial gravity first, letting muscles lengthen while spinal pressure stays low.",
      },
      {
        q: "How does Evminov lumbar decompression compare to a TENS unit or ankle-clamped inversion table?",
        a: "A TENS unit only masks sciatic nerve pain signals electrically without relieving mechanical disc pressure, and ankle-clamped inversion tables can pull unevenly on hip flexors and raise cranial blood pressure. The Evminov Board gently lengthens L4–S1 at 10°–18° with your head elevated and legs relaxed.",
      },
    ],
  },
  {
    slug: "degenerative-disc-disease",
    goalKey: "hernia",
    shortTitle: "Degenerative Disc Hydration & Stiffness",
    title: "Daily Degenerative Disc Mobility & Hydration Routine at Home",
    metaTitle: "Degenerative Disc Stiffness & Daily Spine Hydration | Evminov",
    metaDescription:
      "Support daily degenerative disc hydration comfort and gentle spinal mobility with 10-minute low-angle Carpathian pine unloading.",
    eyebrow: "Active Longevity • Morning Stiffness Relief",
    summary:
      "Adult intervertebral discs lack direct blood vessels and depend on regular cycles of unloading and gentle motion to stay supple. Five to ten minutes of low-angle decompression restores effortless daily movement.",
    recommendedAngle: "8° – 15° Gentle Incline",
    dailyDuration: "8–10 min daily",
    targetZone: "Full Lumbar & Thoracic Spine",
    recommendedProductSlug: "2-piece-folding-board",
    heroImage: "/images/gallery/lordosis-passive-traction.jpg",
    mechanisms: [
      {
        title: "Ultra-Gentle Low-Angle Option",
        detail: "Safe 8°–12° inclines offer soothing axial unloading without cardiovascular strain, making the compact Carpathian pine models popular with adults 55+.",
      },
      {
        title: "Rhythmic Pumping Micro-Movements",
        detail: "Slow breathing and tiny foot flexions stimulate gentle spinal mobility without joint impact.",
      },
    ],
    routineSteps: [
      { phase: "Morning Reset", angle: "8° – 12°", action: "5 minutes of relaxed supine elongation to ease overnight stiffness." },
      { phase: "Evening Unwind", angle: "10° – 15°", action: "5 minutes of gentle pelvic tilts and calm rest before bed." },
    ],
    safetyNote:
      "Adults with advanced osteoporosis or spinal fractures should obtain physician clearance before using any traction apparatus.",
    faqs: [
      {
        q: "Which Evminov model is lightest and easiest for seniors to adjust?",
        a: "Every model uses multi-layer resonant Carpathian pine and allows effortless 5-second incline adjustments; the compact 2-Piece Folding model is especially light to store and handle.",
      },
    ],
  },
  {
    slug: "lower-back-pain",
    goalKey: "posture",
    shortTitle: "Everyday Lower Back Relief",
    title: "10-Minute Daily Home Routine for Chronic Lower Back Tightness",
    metaTitle: "Lower Back Relief Equipment for Home | Evminov Decompression Board",
    metaDescription:
      "Relieve daily lower back tightness from sitting, driving, or standing on hard floors with 10 minutes of controlled inclined spine decompression at home.",
    eyebrow: "Daily Spine Hygiene • Universal Home Solution",
    summary:
      "Whether you sit at a desk for 9 hours or stand on concrete floors all shift (nurses, retail, trades), gravity steadily compresses your lower back. Ten minutes on the Evminov board resets lumbar comfort every evening.",
    recommendedAngle: "12° – 20° Incline",
    dailyDuration: "10 min daily",
    targetZone: "Lower Back & Hips",
    recommendedProductSlug: "2-piece-folding-board",
    heroImage: "/images/authentic/hero-evminov-decompression.jpg",
    mechanisms: [
      {
        title: "Immediate End-of-Day Decompression",
        detail: "Lying supine reverses hours of upright or seated compression in minutes without leaving home.",
      },
      {
        title: "Psoas & Hip Flexor Release",
        detail: "Gentle prone and supine leg slides lengthen tight hip flexors that pull on the lower lumbar curve.",
      },
    ],
    routineSteps: [
      { phase: "Release", angle: "12° – 15°", action: "4 minutes supine traction gripping the carriage smoothly." },
      { phase: "Activate", angle: "15° – 20°", action: "4 minutes gentle glute bridges and alternating leg pedals on the board." },
      { phase: "Settle", angle: "12°", action: "2 minutes calm breathing before rising." },
    ],
    safetyNote: "Keep movements smooth and pain-free; never bounce or jump off the board after unloading.",
    faqs: [
      {
        q: "How quickly do people typically feel relief from daily lower back stiffness?",
        a: "Most users notice a lighter, looser lower back after their very first 10-minute session, with deeper postural stability building over 3–4 weeks of consistent daily use.",
      },
    ],
  },
  {
    slug: "scoliosis-posture",
    goalKey: "pediatric",
    shortTitle: "Youth & Family Posture",
    title: "Symmetrical Posture & Youth Alignment Station (Ages 6 to Adults)",
    metaTitle: "Family & Youth Posture Alignment Board | Evminov Spine Systems",
    metaDescription:
      "Counter heavy school backpacks and screen slouch with fun 5–8 minute symmetrical routines on the Evminov inclined board. One adjustable station for the entire family.",
    eyebrow: "Family & Youth Alignment • Ages 6–85+",
    summary:
      "Heavy school backpacks and hours of smartphone posture drive early slouching and uneven shoulders. On a flat, symmetrical pine reference plane at 8°–14°, children and teens retrain balanced posture in 5–8 playful minutes a day.",
    recommendedAngle: "8° – 14° Low Incline",
    dailyDuration: "5–8 min daily (supervised)",
    targetZone: "Full Spinal Symmetry",
    recommendedProductSlug: "2-piece-folding-board",
    heroImage: "/images/gallery/family-prone-extension.jpg",
    mechanisms: [
      {
        title: "Tactile Symmetry Feedback",
        detail: "Lying centered along the flat pine deck gives immediate proprioceptive feedback so uneven shoulders and hips realign.",
      },
      {
        title: "Grows With the Whole Family",
        detail: "The quick-lock carriage shifts in 5 seconds from 4'0\" to 6'4\" (6'9\" on Wide), serving children, parents, and grandparents.",
      },
    ],
    routineSteps: [
      { phase: "Fun Warm-Up", angle: "8° – 10°", action: "Play upbeat music; perform rhythmic symmetrical arm reaches and knee slides." },
      { phase: "Prone Posture Extension", angle: "10° – 14°", action: "Gentle face-down Superman holds (3–5 seconds) with zero spinal compression." },
    ],
    safetyNote:
      "Youth routines should always be supervised by a parent or guardian, and structural scoliosis should be monitored by a pediatric orthopedist.",
    faqs: [
      {
        q: "What age can children start supervised posture exercises on the Evminov board?",
        a: "Gentle playful acclimation under direct adult supervision starts around ages 5–6 at ultra-low 6°–10° angles, keeping every exercise symmetrical and fun.",
      },
    ],
  },
  {
    slug: "cervical-neck-traction",
    goalKey: "posture",
    shortTitle: "Neck & Glisson Loop Traction",
    title: "Gentle Cervical Neck Traction & Tech-Neck Relief With the Glisson Loop",
    metaTitle: "Cervical Neck Traction & Glisson Loop Guide | Evminov Board",
    metaDescription:
      "Relieve tech-neck, upper shoulder tension, and forward head posture using the included padded Glisson Loop at ultra-gentle 8°–12° angles.",
    eyebrow: "Cervical Spine & Tech-Neck • Glisson Loop Included",
    summary:
      "Tilting your head 45° over a laptop or phone multiplies effective head load on your neck vertebrae up to 49 lbs. Every Evminov board includes our padded Glisson Loop for gentle, calibrated cervical unloading.",
    recommendedAngle: "8° – 12° Ultra-Gentle Incline",
    dailyDuration: "5–8 min daily",
    targetZone: "Cervical C1–C7 & Upper Trapezius",
    recommendedProductSlug: "2-piece-folding-board",
    heroImage: "/images/gallery/glisson-cervical-neutral.jpg",
    mechanisms: [
      {
        title: "Padded Occiput & Chin Cradle",
        detail: "Cotton-lined ergonomic harness distributes light 6–12 lb gravitational pull evenly without jaw discomfort.",
      },
      {
        title: "Thoracic Counter-Opening",
        detail: "Pair neck unloading with overhead lat stretches to open rounded shoulders permanently.",
      },
    ],
    routineSteps: [
      { phase: "Fit Harness", angle: "8° – 10°", action: "Clip the padded Glisson Loop to the top anchor and settle chin/occiput comfortably." },
      { phase: "Gentle Elongation", angle: "8° – 12°", action: "Relax shoulder blades completely for 5 minutes with slow nasal breathing; avoid sudden neck turns." },
    ],
    safetyNote:
      "Never exceed low gentle angles (8°–12°) with the Glisson Loop, and avoid cervical traction if you have cervical instability, recent neck trauma, or vascular dizziness.",
    faqs: [
      {
        q: "Is the Glisson Loop included with every Evminov board or sold separately?",
        a: "It is included FREE with every Evminov board model (2-Piece Folding, 3-Piece Travel, 26 cm Standard, and 30 cm Wide Heavy-Duty).",
      },
    ],
  },
  {
    slug: "athlete-spine-recovery",
    goalKey: "athlete",
    shortTitle: "Athletes & Heavy Lifters",
    title: "Post-Deadlift & Squat Spine Decompression for Athletes and Home Gyms",
    metaTitle: "Spine Decompression for Athletes & Lifters | Evminov Wide Board",
    metaDescription:
      "Reverse barbell spinal compression after heavy deadlifts, squats, CrossFit, running, or BJJ. Rated up to 330 lbs — zero grip fatigue unlike pullup bar hangs.",
    eyebrow: "Strength & Performance • Up to 330 lbs Rated",
    summary:
      "Heavy squats, deadlifts, running miles, and BJJ grappling place thousands of pounds of axial compression on lumbar discs. Unlike hanging from a pullup bar — which fires your lats and keeps your back braced — the Evminov Wide Board lets your erectors relax completely.",
    recommendedAngle: "20° – 32° Athletic Incline",
    dailyDuration: "10–15 min post-workout",
    targetZone: "Full Posterior Chain & L4–S1",
    recommendedProductSlug: "3-piece-travel-board",
    heroImage: "/images/gallery/incline-glute-bridge.jpg",
    mechanisms: [
      {
        title: "Zero Grip & Lat Tension",
        detail: "Because your torso rests on the 30%-wider heavy-duty pine deck, your central nervous system drops protective lower-back guarding immediately.",
      },
      {
        title: "Zero-Compression Core Training",
        detail: "Perform inclined reverse crunches, leg pedals, and glute bridges to build bulletproof core stability without lumbar shear.",
      },
    ],
    routineSteps: [
      { phase: "Post-Lift Unload", angle: "20° – 25°", action: "4 minutes passive supine unloading immediately after squats or deadlifts." },
      { phase: "Hamstring & Hip Release", angle: "22° – 28°", action: "5 minutes prone hip extensions and supine hamstring traction." },
      { phase: "Core Lock-In", angle: "20° – 30°", action: "3 minutes controlled zero-compression core curls." },
    ],
    safetyNote:
      "Athletes over 210 lbs or 6'4\" should select the Wide Heavy-Duty Board (rated up to 330 lbs and 6'9\").",
    faqs: [
      {
        q: "Why is the Evminov board better than dead-hanging from a pullup bar?",
        a: "Dead-hanging forces your forearms and latissimus dorsi to contract strongly — and your lats attach directly into your lower-back thoracolumbar fascia, preventing full lumbar release.",
      },
    ],
  },
  {
    slug: "desk-worker-posture",
    goalKey: "posture",
    shortTitle: "Desk & Remote Workers",
    title: "7-Minute Desk Worker Spine Reset: Reverse 9 Hours of Sitting & Tech-Neck",
    metaTitle: "Desk Worker Back Pain & Posture Board | Evminov Home Office",
    metaDescription:
      "Counter 8–10 hours of sitting at a laptop with a 7-minute daily Evminov decompression break. Fits behind any home-office door or stands drill-free.",
    eyebrow: "Home Office Ergonomics • 7-Minute Daily Reset",
    summary:
      "Sitting hunched over screens spikes lumbar disc pressure up to 190% compared to standing and locks hip flexors tight. Keep an Evminov board behind your office door for a 7-minute lunch or post-work decompression reset.",
    recommendedAngle: "14° – 22° Incline",
    dailyDuration: "7–10 min daily",
    targetZone: "Neck, Upper Back & Lower Lumbar",
    recommendedProductSlug: "2-piece-folding-board",
    heroImage: "/images/gallery/thoracic-opening-stretch.jpg",
    mechanisms: [
      {
        title: "Thoracic Chest & Shoulder Opening",
        detail: "Overhead carriage reach undoes hours of rounded keyboard shoulders and restores full deep breathing.",
      },
      {
        title: "Apartment & Home-Office Friendly",
        detail: "Folds flat to 2.4\" on the wall, disassembles into 2 pieces for closets, or stands anywhere with the no-drill ladder stand.",
      },
    ],
    routineSteps: [
      { phase: "Min 1–3", angle: "15°", action: "Supine overhead thoracic opening stretch with 10 slow breaths." },
      { phase: "Min 4–5", angle: "10°", action: "Gentle Glisson Loop cervical decompression for screen-induced neck stiffness." },
      { phase: "Min 6–7", angle: "16°", action: "Single-leg slides to release tight seated hip flexors." },
    ],
    safetyNote:
      "Pairs naturally with standing desks and walking breaks — consistency (5–10 min daily) beats occasional long workouts.",
    faqs: [
      {
        q: "Can I store the Evminov board in a small home office or apartment?",
        a: "Yes. The 2-Piece Folding model separates into two 45\" halves that fit under a bed or in a closet, and the Free-Standing Stand requires under 3.5 sq ft with zero wall holes.",
      },
    ],
  },
  {
    slug: "cdl-truck-drivers-spine-decompression",
    goalKey: "sciatica",
    shortTitle: "CDL Truck Drivers & Long-Haul",
    title: "CDL Truck Driver Spine Decompression: Reverse 11-Hour Whole-Body Cab Vibration",
    metaTitle: "CDL Truck Driver Back Pain & Spine Decompression | Evminov 3-Piece",
    metaDescription:
      "Relieve highway lumbar compression and sciatic hip tightness for long-haul CDL operators. 3-Piece Evminov Board packs under 120 cm in two bags for sleeper berth or home use.",
    eyebrow: "Commercial Drivers & Fleet • Compact 3-Piece Travel Format",
    summary:
      "Long-haul CDL operators absorb 8–11 hours of sustained seated compression combined with 4–6 Hz highway road shock and repetitive clutch/pedal asymmetry. Our 3-Piece Demountable Evminov Board packs under 120 cm inside two carry bags and unloads L4–S1 discs calmly head-up in 12 minutes.",
    recommendedAngle: "12° – 20° Post-Route Incline",
    dailyDuration: "10–15 min after route",
    targetZone: "L4–S1, Hip Flexors & Sciatic Pathway",
    recommendedProductSlug: "3-piece-travel-board",
    heroImage: "/images/gallery/lumbar-axial-extension.jpg",
    mechanisms: [
      {
        title: "Packs Under 120 cm for Truck or Home",
        detail:
          "Unlike rigid full-length beams or bulky steel inversion frames, the 3-Piece model splits into sections under 120 cm in a tailored 2-Bag Carry Case Set.",
      },
      {
        title: "Zero Head Rush After Exhausting Shifts",
        detail:
          "Head-up inclined unloading at 12°–20° releases tight iliopsoas muscles and compressed lumbar segments without blood rush to the eyes or head.",
      },
    ],
    routineSteps: [
      {
        phase: "1. Post-Shift Decompress",
        angle: "12° – 15°",
        action: "Lie supine with knees gently bent and breathe diaphragmatically for 4 minutes to calm lumbar guarding.",
      },
      {
        phase: "2. Pedal-Hip Release",
        angle: "14° – 18°",
        action: "Perform slow alternating leg slides and gentle ankle pumps to unwind right-side clutch/throttle asymmetry.",
      },
      {
        phase: "3. Shoulder & Neck Reset",
        angle: "10° – 12°",
        action: "Add 3 minutes with the overhead carriage grip or Glisson Loop to release steering-wheel shoulder tension.",
      },
    ],
    safetyNote:
      "Drivers over 100 kg (220 lbs) should choose the Reinforced Wide 30 cm deck (rated up to 150 kg / 330 lbs). Consult a clinician if acute leg numbness develops.",
    faqs: [
      {
        q: "Can a CDL driver store the Evminov Board cleanly between runs?",
        a: "Yes. The 3-Piece Folding model breaks down under 120 cm inside our tailored 2-Bag Case Set, fitting easily in a garage closet, RV compartment, or sleeper storage.",
      },
      {
        q: "How does it help compared to stretching in a truck stop parking lot?",
        a: "Forward bending in a parking lot actually spikes lumbar disc pressure. The inclined board removes gravity load first so deep paraspinal muscles relax safely.",
      },
    ],
  },
  {
    slug: "software-engineers-it-neck-back-protocol",
    goalKey: "posture",
    shortTitle: "Software Engineers & IT Teams",
    title: "Software Engineer & Remote IT Spine Protocol: 8-Minute Deep-Work Neck & Lumbar Reset",
    metaTitle: "IT & Software Engineer Neck, Wrist-Shoulder & Back Protocol | Evminov",
    metaDescription:
      "Undo 9+ hours of multi-monitor coding posture and C5–C7 forward-head strain in 8 minutes between standups. Drill-free 4-Piece Ladder Stand ideal for rented apartments.",
    eyebrow: "Tech & Multi-Monitor Ergonomics • Renters & Remote Offices",
    summary:
      "Focused coding sprints lock the head forward over multiple monitors—placing up to 49 lbs of effective lever force on C5–C7—while keeping hip flexors and lower discs compressed for 9+ hours. Eight calibrated minutes with the included Glisson Loop and overhead carriage reach restores balanced alignment without drilling apartment walls.",
    recommendedAngle: "10° – 18° Office Reset",
    dailyDuration: "8 min between work blocks",
    targetZone: "Cervical C5–C7, Upper Back & Lumbar",
    recommendedProductSlug: "2-piece-folding-board",
    heroImage: "/images/gallery/latissimus-girdle-traction.jpg",
    mechanisms: [
      {
        title: "Glisson Cervical & Thoracic Counter-Pull",
        detail:
          "Combines gentle padded Glisson Loop unloading at 8°–12° with overhead carriage grips to open keyboard-rounded pectoral and shoulder posture.",
      },
      {
        title: "Zero-Drill Renter Ladder Stand Option",
        detail:
          `Pairs seamlessly with the freestanding 4-Piece Demountable Ladder Stand (+${IS_CANADA ? "$395 CAD" : "$275"}) for high-rise condos and leased home offices.`,
      },
    ],
    routineSteps: [
      {
        phase: "1. Glisson Neck Unwind",
        angle: "8° – 12°",
        action: "Rest 3 minutes with slow nasal breathing in the padded Glisson Loop to decompress C5–C7 desk stiffness.",
      },
      {
        phase: "2. Overhead Lat & Chest Opening",
        angle: "14° – 18°",
        action: "Grip the elevated carriage handles and elongate shoulders for 3 minutes of smooth thoracic extension.",
      },
      {
        phase: "3. Hip Flexor Micro-Pedals",
        angle: "14° – 16°",
        action: "Alternate gentle bent-knee slides for 2 minutes before returning to your standing or seated desk.",
      },
    ],
    safetyNote:
      "HSA/FSA pre-tax funds in the US or Canadian Health Spending Accounts may reimburse equipment (~25%–35% tax savings) with a provider Letter of Medical Necessity.",
    faqs: [
      {
        q: "Can I use the 2-Piece Folding Board in a rented apartment without wall bolts?",
        a: "Yes. Simply add the optional 4-Piece Demountable Ladder Stand (max 123 cm, under 3.5 sq ft floor footprint) with Mounting Hooks—zero holes in drywall.",
      },
      {
        q: "Why pair the Evminov Board with an ergonomic chair and standing desk?",
        a: "Even the best ergonomic chair keeps axial gravity on your discs. An 8-minute midday inclined break is the only part of the day your spine actively unloads.",
      },
    ],
  },
  {
    slug: "dentists-surgeons-loupe-neck-posture",
    goalKey: "posture",
    shortTitle: "Dentists, Surgeons & Hygienists",
    title: "Dentists & Surgeons Spine Longevity: Reverse Optical Loupe Flexion & Side-Bend Strain",
    metaTitle: "Dentist & Surgeon Loupe Neck Pain Decompression | Evminov Board",
    metaDescription:
      "Protect clinical career longevity against 30°–45° surgical loupe neck flexion and unilateral chairside rotation using calibrated 8°–14° Glisson cervical & thoracic unwinding.",
    eyebrow: "Clinical Longevity • Dentists, Endodontists & Surgeons",
    summary:
      "Dentists, hygienists, micro-surgeons, and sonographers spend 7–10 hours daily tilted 30°–45° over patients under optical loupes with sustained unilateral shoulder elevation. Ten evening minutes on a flat, symmetrical Carpathian pine plane counterbalances neck shear, mid-back fatigue, and rotational muscle asymmetry.",
    recommendedAngle: "8° – 14° Precision Cervical",
    dailyDuration: "8–10 min post-clinic",
    targetZone: "Cervical C4–C7, Traps & Asymmetric Rotators",
    recommendedProductSlug: "2-piece-folding-board",
    heroImage: "/images/gallery/cervical-traction-incline.jpg",
    mechanisms: [
      {
        title: "Calibrated Symmetrical Proprioception",
        detail:
          "Lying centered on flat laminated timber re-educates left-right shoulder balance after hours of operating strictly from one side of the chair.",
      },
      {
        title: "Low-Force Loupe Neck Counterbalance",
        detail:
          "The cotton-lined Glisson Loop delivers light 6–12 lb cervical unloading at 8°–12°, easing upper trapezius trigger tension safely.",
      },
    ],
    routineSteps: [
      {
        phase: "1. Loupe Neck Release",
        angle: "8° – 10°",
        action: "4 minutes calm supine Glisson cervical support with shoulder blades dropped evenly toward the board.",
      },
      {
        phase: "2. Symmetrical Reach & Open",
        angle: "12° – 14°",
        action: "3 minutes overhead carriage glides focusing on equal left/right ribcage expansion.",
      },
      {
        phase: "3. Deep Rotator Stabilization",
        angle: "12°",
        action: "2 minutes gentle micro-amplitude isometric presses to lock in upright thoracic endurance.",
      },
    ],
    safetyNote:
      "Practice owners equipping staff recovery bays or clinical rehab rooms can access 5%–15% multi-station partner pricing on our Clinics & Studios portal.",
    faqs: [
      {
        q: "Can a dental or surgical practice install one station in a staff wellness room?",
        a: "Yes. The 2-Piece or 3-Piece board mounts on one standard 16\" wood stud—closing flat to 2.4\" against the staff lounge wall or standing on a 4-Piece Ladder Stand.",
      },
      {
        q: "Is 8°–12° safe after neck stiffness from heavy magnification loupes?",
        a: "Yes, ultra-low 8°–12° head-up angles start with gentle ~10%–14% bodyweight unloading and never turn the practitioner upside down.",
      },
    ],
  },
  {
    slug: "veterans-first-responders-tactical-spine",
    goalKey: "athlete",
    shortTitle: "Veterans & First Responders",
    title: "Veterans, Firefighters & Law Enforcement: Heavy-Duty Spine Recovery (Up to 330 lbs)",
    metaTitle: "Veterans, Firefighters & Tactical Back Decompression | Evminov 30 cm Wide",
    metaDescription:
      "Designed for tactical operators, police, firefighters, and military veterans recovering from plate carriers, duty belts, and rucks. Reinforced Wide 30 cm board, zero ankle torque.",
    eyebrow: "Veterans & First Responders • Reinforced Wide 30 cm (330 lbs)",
    summary:
      "Years of carrying 30–65 lb plate carriers, duty belts, SCBA gear, helicopter/humvee vibration, and airborne impact compress L4–S1 discs while wearing down knees and ankles. Our Reinforced Wide 30 cm Evminov Board (rated to 330 lbs) delivers calm head-up decompression with zero ankle-clamp joint stress.",
    recommendedAngle: "14° – 24° Heavy-Duty Incline",
    dailyDuration: "10–15 min daily",
    targetZone: "L4–S1, Thoracic & Hip Flexors",
    recommendedProductSlug: "3-piece-travel-board",
    heroImage: "/images/authentic/exercise-reverse-traction.jpg",
    mechanisms: [
      {
        title: "Zero Ankle or Knee Clamp Pain",
        detail:
          "Unlike inversion tables that yank worn ankle joints, ACLs, and hips upside down, hands-on overhead grips keep ankles completely unloaded.",
      },
      {
        title: "30 cm Reinforced Heavy-Duty Deck",
        detail:
          "Built for broad shoulders and frames up to 330 lbs (6'9\" height), providing full lateral support for firehouse stations or home garages.",
      },
    ],
    routineSteps: [
      {
        phase: "1. Gear-Load Unloading",
        angle: "14° – 16°",
        action: "5 minutes relaxed supine unloading holding overhead handles after shifts or weighted rucks.",
      },
      {
        phase: "2. Hip & Posterior Chain De-Guard",
        angle: "18° – 22°",
        action: "5 minutes smooth bent-knee traction and gentle pelvic tilts to unwind duty-belt hip tightness.",
      },
      {
        phase: "3. Zero-Compression Core",
        angle: "20° – 24°",
        action: "4 minutes controlled core holds to stabilize lumbar segments for tactical readiness.",
      },
    ],
    safetyNote:
      "Veterans with prior spinal fusion, hardware, or radiculopathy should obtain physician clearance and begin conservatively at 8°–12°.",
    faqs: [
      {
        q: "Why do firefighters and veterans prefer the 30 cm Wide Evminov Board over inversion tables?",
        a: "Inversion clamps aggressively pull knees and ankles while spiking blood pressure in the head. The Evminov Wide 30 cm deck supports full broad-shouldered weight gently head-up.",
      },
      {
        q: "Are multi-station volume tiers available for firehouses or police department gyms?",
        a: "Yes. Departments and first-responder gyms qualify for 5%–15% partner volume tiers and itemized W-9 commercial invoices via our Clinics & Studios hub.",
      },
    ],
  },
];

export function getConditionBySlug(slug: string): ConditionPageData | undefined {
  return CONDITIONS.find((c) => c.slug === slug);
}

export function getAllConditionSlugs(): string[] {
  return CONDITIONS.map((c) => c.slug);
}
