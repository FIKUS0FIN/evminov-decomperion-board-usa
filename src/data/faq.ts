import { IS_CANADA } from "@/lib/region-config";

export interface FaqItem {
  question: string;
  answer: string;
}

export const GLOBAL_FAQS: FaqItem[] = [
  {
    question: "How is the Evminov board mounted to standard US walls (drywall & 16\" wood studs)?",
    answer:
      `Standard US & North American walls have wooden studs spaced 16 inches apart behind drywall. Every Evminov board includes a heavy-duty steel mounting bracket rated for 400+ lbs and lag screws. Locate one solid stud with a stud finder, secure the single upper bracket in ~15 minutes, and fold the board flat against the wall (just 2.4 inches deep) when not in use. Renters can add the Demountable Free-Standing Ladder Stand (${IS_CANADA ? "$395 CAD" : "$275"}) for zero wall drilling.`,
  },
  {
    question: "Can I use HSA or FSA pre-tax funds in the United States?",
    answer:
      "Many US customers receive pre-tax HSA or FSA reimbursement when their physician, chiropractor, or physical therapist provides a Letter of Medical Necessity (LMN) recommending home spine traction equipment. Immediately after purchase, we email an itemized wellness equipment receipt plus an LMN reference sheet inside your Patient Portal.",
  },
  {
    question: "Why is the Evminov board safer than a traditional Teeter inversion table?",
    answer:
      "Traditional inversion tables force you to hang upside down at 60°–90°, which spikes cranial blood flow and eye pressure while clamping your ankles. The Evminov board uses gentle, controlled 8°–35° angles while your head stays upright and your spine rests on flexing Carpathian pine — zero blood rush, zero ankle pain, plus active core strengthening.",
  },
  {
    question: "How much time and money does home spinal decompression save compared to recurring clinic visits?",
    answer:
      `Attending 2 massage, chiropractic, or physical therapy sessions per week at $80–$120 per visit can total $3,500–$6,000+ annually plus 200+ hours of commuting and waiting rooms. A one-time ${IS_CANADA ? "$620–$735 CAD" : "$455–$510"} Direct Evminov board backed by a 1-year structural frame warranty pays for itself in roughly 4 to 6 typical sessions and gives the whole household unlimited 10-minute home sessions.`,
  },
  {
    question: "How does the Evminov board help desk and remote workers who sit 8+ hours a day?",
    answer:
      "Prolonged sitting places up to 40% more compressive load on lower lumbar discs than standing, shortening hip flexors (psoas) and pulling shoulders and neck forward. A calm 10-minute evening session at 12°–16° gently elongates tight anterior muscles, unloads lower lumbar pressure, and activates deep core stabilizers without joint impact.",
  },
  {
    question: "How does inclined decompression help nurses, teachers, and standing shift workers?",
    answer:
      "Standing 10–12 hours on hard floors subjects lumbar facet joints and legs to relentless downward gravity. Transitioning into a gentle zero-axial-load supine position at 10°–15° with slow ankle glides and breathing helps ease end-of-shift lower-back tightness and leg fatigue without flipping upside down.",
  },
  {
    question: "Can children and teenagers use the Evminov board for posture habits?",
    answer:
      "Yes! Under adult supervision, school-age children and teenagers (ages 4–15) can practice short 5–8 minute symmetrical posture sessions on a very mild 6°–12° incline — often paired with rhythmic music ('Lying-Down Dancing') to counter backpack slump and screen slouch. Always consult a pediatrician for diagnosed structural scoliosis curves.",
  },
  {
    question: "Why is daily Evminov care called the 'Spine Toothbrush' method?",
    answer:
      `People brush 32 teeth for two minutes every day to prevent future problems, yet rarely give their 32–34 vertebrae 5–10 minutes of daily unloaded care. Spread across a family of three over 20 years, a ${IS_CANADA ? "$620 CAD" : "$455"} Evminov board costs roughly ${IS_CANADA ? "$10.30 CAD" : "$7.60"} per person per year (about 2–3 cents a day) and adjusts in 5 seconds for ages 4 to 85+.`,
  },
  {
    question: "What is your 60-Day Home Trial and 1-Year Warranty?",
    answer:
      "Test your Evminov board at home for 60 days from delivery. If you are not satisfied, contact our Glendale, CA team at support@evminovusa.com or +1 (747) 306-0140 for return authorization and a full product refund. Every board frame is backed by a 1-Year Structural Craftsmanship Warranty.",
  },
  {
    question: "How fast is shipping across all 50 US states, Canada, Europe, and 40+ countries?",
    answer:
      "California Warehouse Express orders dispatch from Glendale, CA via insured UPS/FedEx: 1–2 business days to West Coast states, 2–3 business days to Midwest/Mountain/South states, and 3–4 business days to the East Coast (4–5 days to Alaska & Hawaii). Direct Workshop Delivery ships across the US, Canada, UK, EU, Ukraine, and 40+ countries worldwide in 10–16 business days at our lowest direct price.",
  },
  {
    question: "Which Evminov model should I pick if I am taller than 6'4\" or weigh over 210 lbs?",
    answer:
      `Choose the Reinforced Wide 30 cm Heavy-Duty Board (${IS_CANADA ? "$705–$735 CAD direct / $830–$835 CAD Express" : "$495–$510 direct / $595–$630 Express"}). It features a wider 30 cm multi-layer Carpathian timber deck and reinforced dual-pin alloy carriage rated for users over 100 kg (up to 330 lbs) and up to 6'9" — ideal for strength athletes, lifters, and broad shoulders.`,
  },
  {
    question: "What is the difference between Carpathian Pine and Select Ukrainian Alder Wood?",
    answer:
      `Every folding board is offered in Light (Warm Amber finish) or Dark (Dark Walnut finish) at the same price per size and width (${IS_CANADA ? "$620–$735 CAD Direct / $770–$835 CAD Express" : "$455–$510 Direct / $565–$630 Express"}). Both finishes use multi-layer laminated resonant timber engineered for smooth micro-amortization and identical structural rating.`,
  },
  {
    question: "Is the patented Glisson Loop for neck traction included?",
    answer:
      "Yes! A cotton-padded Glisson cervical traction loop is included FREE with every Evminov board model for gentle 8°–12° neck and tech-neck decompression.",
  },
  {
    question: "Can I pay in 4 installments or reserve my board today?",
    answer:
      "Yes. While our new US LLC Stripe / Apple Pay / Klarna 4× bi-weekly checkout finishes activation, you can reserve your exact configuration today with $0 upfront — our Glendale, CA team confirms stock and sends your secure payment link and itemized invoice within 1 business day.",
  },
  {
    question: "Are there contraindications or safety precautions I should know?",
    answer:
      "Yes. Evminov boards are general wellness & spine conditioning equipment (HTS 9506.91.0030). Do not use traction equipment if you have acute unhealed spinal fractures, fever/acute infection, spinal tumors, severe cardiovascular crisis, recent surgery without surgeon clearance, or acute cauda equina symptoms. Always consult a licensed physician if you have serious spinal pathology.",
  },
];
