/* =============================================================================
   PARAMHANS INSTITUTE OF NEUROLOGY - WEBSITE
   =============================================================================

   HOW TO EDIT THIS SITE (a plain-English guide)
   ---------------------------------------------
   This whole website lives in this one file (App.tsx). You do NOT need to be a
   programmer to change the words, phone numbers, doctors, tests, or colours.
   Look for comments that start with  "EDIT:"  - those mark the spots you are
   most likely to want to change. Change the text *between the quote marks* and
   leave the punctuation (quotes, commas, < > brackets) exactly as it is.

   WHERE TO FIND COMMON THINGS (search the file for these to jump to them):
     - Colours / theme ............ search:  const COLORS
     - Logo image ................. search:  const LOGO_URL
     - Top scrolling announcement . search:  function AnnouncementBar
     - Red "payments" warning ..... search:  function PaymentNotice
     - Red "no job fees" warning .. search:  function JobFeeNotice
     - Menu links / hospital name . search:  function NavBar
     - Home page hero video ....... search:  HERO VIDEO
     - "What We Offer" cards ....... search:  function WhatWeOffer
     - Stats (beds, patients) ..... search:  EDIT: HOME PAGE STATS
     - "Tests We Run" rotation .... search:  function TestsShowcase
     - "Book Appointment" + phones  search:  function AppointmentCTA
     - Doctors / Our Team ......... search:  const teamMembers
     - Diagnostic tests list ...... search:  const diagnosticTests
     - Patient reviews ............ search:  const reviews
     - Footer (address, email) .... search:  function Footer
     - Chatbot questions/answers .. search:  const chatbotFAQ
     - Careers page jobs .......... search:  const careerRoles
     - Interview dates / venue .... search:  const careerInfo

   IMPORTANT - CHANGING THE PHONE NUMBER:
     The main number (9304508599) and landline (06122666667) appear in several
     places (footer, chatbot, hero, appointment section). The safest way to
     change a number everywhere is your editor's "Find & Replace": search for
     9304508599 and replace every match with the new number. Do the same for
     06122666667 if the landline changes.

   AFTER EDITING:
     Save the file, then from a terminal run:  npm run deploy
     (test locally first with:  npm start)

   A FEW RULES SO NOTHING BREAKS:
     - Keep every opening quote " paired with a closing quote ".
     - Keep the commas between items in a list.
     - Don't delete the < > brackets or the words in CAPITALS like COLORS or SP.
     - If something looks like code (curly braces { }, arrows =>), leave it alone
       unless a comment tells you it's safe to change.
   ============================================================================= */

import { useState, useEffect, useRef } from "react";
import type { ReactNode, CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Phone,
  Mail,
  MapPin,
  Target,
  Eye,
  Calendar,
  Building2,
  Stethoscope,
  UserRound,
  CreditCard,
  FileText,
  Clock,
  MessageCircle,
  RotateCcw,
  Image as ImageIcon,
  Video,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Award,
  BedDouble,
  Siren,
  Users,
  Quote,
  Brain,
  Bone,
  Ambulance,
  Microscope,
  Activity,
  HeartPulse,
  Sparkles,
  ArrowRight,
} from "lucide-react";

// ====================== COLOURS / THEME ======================
// EDIT: These are the website's colours. Each value is a "hex code" (the # and
// six characters after it). To change a colour, replace the code between the
// quotes. You can get a new hex code from any colour picker (e.g. Google
// "color picker"). Changing one here updates that colour everywhere it's used.
const COLORS = {
  primary: "#0B3D5E",       // EDIT: main dark blue (headings, footer, nav)
  primaryLight: "#14567A",  // EDIT: lighter blue (gradients)
  accent: "#1A8A6E",        // EDIT: green (buttons, highlights, icons)
  accentLight: "#22B890",   // EDIT: lighter green (gradients)
  gold: "#C9A84C",          // EDIT: gold (announcement bar, accents, stats)
  bg: "#F7F9FB",            // EDIT: page background (very light grey)
  white: "#FFFFFF",         // white - usually leave as is
  text: "#1E2A3A",          // EDIT: main body text colour (near-black)
  textLight: "#5A6B7E",     // EDIT: lighter grey text (descriptions)
  border: "#E2E8F0",        // EDIT: thin border/line colour (light grey)
  danger: "#C0392B",        // EDIT: red (the "payments" warning bar)
  cardBg: "#FFFFFF",        // card background (white)
  heroBg: "linear-gradient(135deg, #0B3D5E 0%, #14567A 40%, #1A6B5A 100%)", // page-header gradient on inner pages
};

// 8px spacing scale. Use these everywhere instead of arbitrary pixel values.
const SP = {
  1: 8,
  2: 16,
  3: 24,
  4: 32,
  5: 40,
  6: 48,
  7: 56,
  8: 64,
  9: 72,
  10: 80,
  12: 96,
};

// EDIT: The logo shown in the top menu bar. To use a different logo, put your
// image file in the "public" folder and write its path here, e.g. "/my-logo.png".
const LOGO_URL = "/logo192.png";

// ====================== GLOBAL STYLES (ADVANCED) ======================
// This holds the animations, hover effects, glass-card look, and the rules that
// make the site fit phones/tablets/desktops. It is written in CSS. Most editors
// will NOT need to touch this - changing text, colours, doctors and tests is all
// done elsewhere. Only edit here if you know CSS.
function GlobalStyles() {
  return (
    <style>{`
      *, *::before, *::after { box-sizing: border-box; }
      html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
      body { overflow-x: clip; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
      img { max-width: 100%; }

      .nav-logo { height: 90px; flex-shrink: 0; }
      @media (max-width: 1024px) { .nav-logo { height: 76px; } }
      @media (max-width: 768px)  { .nav-logo { height: 64px; } }
      @media (max-width: 480px)  { .nav-logo { height: 54px; } }

      .glass-card {
        background: rgba(255, 255, 255, 0.72);
        backdrop-filter: blur(14px) saturate(140%);
        -webkit-backdrop-filter: blur(14px) saturate(140%);
        border: 1px solid rgba(255, 255, 255, 0.65);
        box-shadow: 0 8px 30px rgba(11, 61, 94, 0.08);
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                    box-shadow 0.35s ease, border-color 0.35s ease;
      }
      .glass-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 20px 46px rgba(11, 61, 94, 0.16);
        border-color: rgba(26, 138, 110, 0.45);
      }

      .lift {
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                    box-shadow 0.35s ease, border-color 0.35s ease;
      }
      .lift:hover {
        transform: translateY(-6px);
        box-shadow: 0 20px 46px rgba(11, 61, 94, 0.16);
        border-color: rgba(26, 138, 110, 0.45);
      }

      .nav-link { transition: color 0.2s ease, border-color 0.2s ease; }
      .nav-link:hover { color: ${COLORS.accent}; }

      .btn-press { transition: transform 0.15s ease, box-shadow 0.25s ease, filter 0.2s ease; }
      .btn-press:hover { transform: translateY(-2px); filter: brightness(1.04); }
      .btn-press:active { transform: translateY(0); }

      .footer-link { transition: opacity 0.2s ease, transform 0.2s ease; }
      .footer-link:hover { opacity: 1 !important; transform: translateX(2px); }

      .carousel-arrow { transition: transform 0.2s ease, background 0.2s ease; }
      .carousel-arrow:hover { transform: translateY(-50%) scale(1.08); background: #ffffff; }

      @keyframes announceScroll {
        0% { transform: translateX(50%); }
        100% { transform: translateX(-50%); }
      }
      @keyframes marquee {
        0% { transform: translateX(100%); }
        100% { transform: translateX(-100%); }
      }

      /* Animated hospital name beside the logo */
      @keyframes brandIn {
        from { opacity: 0; transform: translateY(8px); filter: blur(6px); }
        to   { opacity: 1; transform: translateY(0); filter: blur(0); }
      }
      @keyframes brandShimmer {
        to { background-position: 200% center; }
      }
      .brand-name {
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-weight: 800;
        font-size: clamp(15px, 4.2vw, 22px);
        line-height: 1.12;
        letter-spacing: -0.3px;
        max-width: 300px;
        background: linear-gradient(90deg,
          ${COLORS.primary} 0%, #14567A 20%, ${COLORS.accent} 38%,
          #F4DD92 50%, ${COLORS.accent} 62%, #14567A 80%, ${COLORS.primary} 100%);
        background-size: 200% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        color: transparent;
        animation: brandIn 0.8s cubic-bezier(0.22,1,0.36,1) both,
                   brandShimmer 4.5s linear infinite;
      }
      @media (max-width: 380px) {
        .brand-name { display: none; }
      }

      /* What we offer + tests + CTA dynamic sections */
      @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes callPulse {
        0% { box-shadow: 0 8px 22px rgba(0,0,0,0.25), 0 0 0 0 rgba(34,184,144,0.55); }
        70% { box-shadow: 0 8px 22px rgba(0,0,0,0.25), 0 0 0 16px rgba(34,184,144,0); }
        100% { box-shadow: 0 8px 22px rgba(0,0,0,0.25), 0 0 0 0 rgba(34,184,144,0); }
      }
      @keyframes spotIn {
        from { opacity: 0; transform: translateY(16px) scale(0.985); }
        to   { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes progressFill {
        from { width: 0%; }
        to   { width: 100%; }
      }
      @keyframes tickerScroll {
        from { transform: translateX(0); }
        to   { transform: translateX(-50%); }
      }
      .service-card {
        transition: transform 0.4s cubic-bezier(0.22,1,0.36,1),
                    box-shadow 0.4s ease, border-color 0.4s ease;
      }
      .service-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 26px 52px rgba(11,61,94,0.18);
        border-color: rgba(26,138,110,0.55);
      }
      .service-card .svc-icon {
        transition: transform 0.45s cubic-bezier(0.34,1.56,0.64,1),
                    background 0.4s ease, color 0.4s ease, box-shadow 0.4s ease;
      }
      .service-card:hover .svc-icon {
        transform: rotate(-8deg) scale(1.12);
        background: linear-gradient(160deg, ${COLORS.accent}, ${COLORS.accentLight});
        color: #fff;
        box-shadow: 0 12px 26px rgba(26,138,110,0.35);
      }
      .call-pulse { animation: callPulse 2.4s ease-out infinite; }
      .spot-in { animation: spotIn 0.6s cubic-bezier(0.22,1,0.36,1) both; }
      .test-dot { transition: width 0.3s ease, background 0.3s ease; }

      @media (max-width: 768px) {
        .desktop-nav { display: none !important; }
        .mobile-menu-btn { display: flex !important; }
        .section-pad { padding-top: 56px !important; padding-bottom: 56px !important; }
      }

      @media (max-width: 480px) {
        .section-pad { padding-left: 18px !important; padding-right: 18px !important; }
      }

      /* Home page hero slider: hide the job list and venue on phones */
      @media (max-width: 860px) {
        .hero-roles { display: none !important; }
      }
      @media (max-width: 600px) {
        .hero-hide-sm { display: none !important; }
      }
      .hero-show-sm { display: none; }

      /* Careers page opening screen: text centred on phones, text left and the
         Madhubani tree on the right on laptops */
      .careers-hero-layer { align-items: center; text-align: center; padding: 0 24px; }
      .careers-hero-actions { justify-content: center; }
      .careers-hero-tree {
        position: absolute; left: 50%; top: 50%;
        width: min(92vw, 88vh, 640px); height: min(92vw, 88vh, 640px);
        transform: translate(-50%, -50%); opacity: 0.22; pointer-events: none;
      }
      @media (min-width: 900px) {
        .careers-hero-layer { align-items: flex-start; text-align: left; padding: 0 46vw 0 max(5vw, calc((100vw - 1200px) / 2)); }
        .careers-hero-actions { justify-content: flex-start; }
        .careers-hero-tree {
          left: auto; right: max(3vw, calc((100vw - 1260px) / 2));
          width: min(44vw, 84vh, 620px); height: min(44vw, 84vh, 620px);
          transform: translateY(-50%); opacity: 0.75;
        }
      }
      @media (max-width: 860px) {
        .hero-show-sm { display: block; }
      }

      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        *, *::before, *::after {
          animation-duration: 0.001ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.001ms !important;
        }
      }
    `}</style>
  );
}

// ====================== SCROLL REVEAL ======================
// Fades + lifts content into view once, using IntersectionObserver.
// Respects prefers-reduced-motion by showing content immediately.
function Reveal({
  children,
  delay = 0,
  y = 24,
  style,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  style?: CSSProperties;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: "opacity, transform",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// Soft accent glow used behind card grids so the glass effect has something
// to refract. Subtle on purpose.
function AccentGlow({
  top,
  left,
  right,
  color = COLORS.accent,
  size = 460,
  opacity = 0.1,
}: {
  top?: string;
  left?: string;
  right?: string;
  color?: string;
  size?: number;
  opacity?: number;
}) {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        top,
        left,
        right,
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        opacity,
        pointerEvents: "none",
        filter: "blur(8px)",
      }}
    />
  );
}

// Animates the numeric part of a stat (e.g. "60+", "24/7", "1 Lakh+") from 0
// up to its value when it scrolls into view. Keeps any prefix/suffix intact.
function CountUpStat({ value, style }: { value: string; style?: CSSProperties }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/\d[\d,]*/);
  const target = match ? parseInt(match[0].replace(/,/g, ""), 10) : null;
  const prefix = match ? value.slice(0, match.index ?? 0) : value;
  const suffix = match ? value.slice((match.index ?? 0) + match[0].length) : "";
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [display, setDisplay] = useState(
    target === null || reduced ? value : prefix + "0" + suffix
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null || reduced) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          obs.unobserve(entry.target);
          const duration = 1500;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
            const current = Math.round(eased * target);
            setDisplay(prefix + current.toLocaleString("en-IN") + suffix);
            if (t < 1) requestAnimationFrame(tick);
            else setDisplay(value);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={ref} style={style}>
      {display}
    </span>
  );
}

// ====================== DOCTORS / OUR TEAM ======================
// EDIT: This is the list of doctors shown on the "Our Team" page.
// Each doctor is one block between { and }. To:
//   - CHANGE a doctor: edit the text between the quotes.
//   - ADD a doctor: copy one whole block (from { to },) and paste it, then edit.
//   - REMOVE a doctor: delete that doctor's whole block (the { ... }, lines).
// Fields:
//   name  = doctor's name
//   title = role shown under the name (leave as "" for none)
//   img   = photo path. Put the photo in  public/Image/team/  and write the
//           path here, e.g. "/Image/team/new-doctor.jpg".
//   quals = qualifications shown on the back of the card. Separate items with |
// Keep the commas, quotes and { } exactly as shown.
const teamMembers = [
  {
    name: "Dr. Sanjay Kumar",
    title: "Founder and Director",
    img: "/Image/team/dr-sanjay-kumar.jpg",
    quals: "Head of Department of Neurology, PMCH | MD (Medicine) | DM (Neurology) | MRCP (UK) | Fellowship of the Royal College of Physicians of London",
  },
  {
    name: "Dr. Ajay Kumar",
    title: "",
    img: "/Image/team/ajay.png",
    quals: "MBBS | MD (Microbiology)",
  },
  {
    name: "Dr. Anshuman Kumar",
    title: "",
    img: "/Image/team/anshu.png",
    quals: "Director & Chief Cancer Surgeon | MBBS (Hons.) Gold Medalist – PMCH Patna | MS (Surgery) – AMU Aligarh | MRCS (Edinburgh) U.K. | M.Ch (Oncosurgery) Gold Medalist – GCRI Ahmedabad | MBA (Hospital Administration) | Post Graduation in Quality Management & AHO | LLB (Law) – CCSU Meerut | CCYP (Yoga) – BHU Varanasi",
  },
  {
    name: "Dr. Deepak Kr. Mishra",
    title: "Visiting Doctor",
    img: "/Image/team/Deepak.png",
    quals: "MBBS (JIPMER) | MS Ortho (JIPMER) | MRCSEd (UK) | M.Ch Ortho (UK) | FICS Ortho (USA) | Hip & Knee Replacement Surgeon",
  },
  {
    name: "Dr. Manish Kumar Dhiraj",
    title: "",
    img: "/Image/team/manish.png",
    quals: "MBBS (Gold Medallist) | MS (Surgery) | M.Ch Neurosurgery (IPGMER Kolkata) | NSSA Fellowship in Endoscopic Spinal Surgery | Minimally Invasive Brain & Spine Surgery Fellowship | Senior Residency in Neurosurgery (GTB Hospital, Delhi) | Associate Professor of Neurosurgery (Adjunct Faculty), ESIC Medical College, Faridabad",
  },
  {
    name: "Dr. Monika Jha",
    title: "Chief of Emergency Medicine",
    img: "/Image/team/monika.png",
    quals: "Faculty of Emergency Medicine, PMCH | MBBS | MD (Medicine)",
  },
  {
    name: "Dr. Rashmi Soni",
    title: "",
    img: "/Image/team/Rashmi.png",
    quals: "Associate Professor, PMCH Patna | MD (Microbiology)",
  },
  {
    name: "Dr. Setubandhu Tiwary",
    title: "Head of Trauma Surgery",
    img: "/Image/team/tiwari.png",
    quals: "Assistant Professor and Unit Head, Department of Plastic Surgery, PMCH Patna | Fellowship in Arthroscopic Surgery New Delhi | MBBS and D. Ortho from PMCH | FIMS from New Delhi | F.MAS | MS in General Surgery from PMCH Patna | M.Ch in Plastic Surgery from PMCH Patna | Ex. Senior Resident Trauma Centre at AIIMS, New Delhi | Ex. Senior Resident at PGIMER AND DR. R.M.L HOSPITAL, NEW DELHI",
  },
];

// ====================== DIAGNOSTIC TESTS ======================
// EDIT: This is the master list of tests. It is used in TWO places automatically:
//   1) the full "All Tests" page, and
//   2) the rotating "Tests We Run" section on the home page.
// Change it here once and both update. Each test is one block between { and }.
//   - ADD a test:    copy a whole block (from { to },) and edit it.
//   - REMOVE a test: delete that block.
// Fields:
//   name = test name
//   img  = picture path. Put the image in  public/Image/tests/  and write the
//          path here, e.g. "/Image/tests/new-test.png".
//   desc = the description paragraph.
const diagnosticTests = [
  {
    name: "Polysomnography (Sleep Study)",
    img: "/Image/tests/polysomnography.png",
    desc: "A special overnight test where we monitor your body while you sleep. It helps detect sleep problems like loud snoring, breathing stops during sleep (sleep apnea), restless or poor sleep, and daytime tiredness. We use sensors to record brain waves, breathing, heart rate, and body movement while you sleep. It's painless and done in a quiet, comfortable room.",
  },
  {
    name: "Urodynamics",
    img: "/Image/tests/urodynamics.png",
    desc: "This test checks how well your bladder and urinary system are working. It's useful if you have trouble passing urine, urinate too often or too little, leak urine (incontinence), or have nerve-related bladder issues. We use small tubes and machines to measure how your bladder fills and empties.",
  },
  {
    name: "Musculoskeletal Ultrasound (MSK USG)",
    img: "/Image/tests/msk-usg.png",
    desc: "A safe and painless scan that uses sound waves to see muscles, joints, ligaments, and nerves. Used for muscle pain or swelling, sports injuries, joint problems like arthritis, and nerve entrapment such as carpal tunnel.",
  },
  {
    name: "Echocardiography (Echo)",
    img: "/Image/tests/echo.png",
    desc: "An ultrasound of your heart that shows how well your heart is pumping blood and how your valves are working. Useful for chest pain, high blood pressure, heart murmurs, and shortness of breath. Completely safe, painless, and takes about 20-30 minutes.",
  },
  {
    name: "Ultrasonography (USG)",
    img: "/Image/tests/usg.png",
    desc: "A general ultrasound test for viewing internal organs like liver, kidney, gallbladder, abdomen, uterus or prostate. It helps find stones, tumours, infections, or other internal problems. No radiation is used, so it's very safe.",
  },
  {
    name: "CT Scan (Brain and Body)",
    img: "/Image/tests/ct-scan.png",
    desc: "A fast, advanced scan that gives detailed pictures of your brain or other body parts. Used for stroke or head injury, tumors, brain swelling or bleeding, and abdominal pain or trauma. Provides quicker results than many other imaging tests.",
  },
  {
    name: "Nerve Conduction Study (NCS)",
    img: "/Image/tests/ncs.png",
    desc: "This test checks how fast and how strong signals are traveling in your nerves. Helpful for numbness or tingling, nerve pain, muscle weakness, and diabetic neuropathy. Small electrodes are placed on your skin, and a mild electrical signal is passed through your nerves. It's safe and tolerable.",
  },
  {
    name: "EEG / Video EEG",
    img: "/Image/tests/eeg.png",
    desc: "EEG (electroencephalogram) records brain activity through small wires placed on your scalp. Video EEG includes a camera to record your movements during the test. Used to detect seizures or epilepsy, unexplained blackouts or fainting, and brain infections or tumors. It's non-invasive and pain-free.",
  },
  {
    name: "Holter Monitoring",
    img: "/Image/tests/holter.png",
    desc: "A small device (like a portable ECG) is attached to your chest and worn for 24-48 hours. It records your heart's activity while you go about your daily routine. Used for irregular heartbeat, palpitations, fainting spells, and monitoring pacemaker function.",
  },
  {
    name: "Vertigo & Balance Testing Panel",
    img: "/Image/tests/vertigo.png",
    desc: "A group of tests that help find the cause of dizziness, vertigo (feeling like the room is spinning), and balance problems or frequent falls. Includes VNG, Audiometry, BERA, Tilt Table Test, and vHIT.",
  },
  {
    name: "Autonomic Function Test",
    img: "/Image/tests/autonomic.png",
    desc: "These tests check how your body controls automatic actions like blood pressure, heart rate, sweating, and body temperature. Useful in patients who have fainting, dizziness, or nervous system problems like diabetes-related nerve damage.",
  },
  {
    name: "Fully Automated Biochemistry Lab",
    img: "/Image/tests/lab.png",
    desc: "Our lab offers blood tests (sugar, liver, kidney, cholesterol, etc.), urine tests, and hormone and thyroid tests. All tests are done on advanced machines for fast, accurate results. 100% automation for quality you can trust.",
  },
];

// ====================== TOP ANNOUNCEMENT BAR ======================
// The gold strip that scrolls across the very top of every page.
function AnnouncementBar() {
  const message = (
    <span style={{ display: "inline-flex", alignItems: "center", gap: SP[1] }}>
      <Award size={15} strokeWidth={2.4} />
      {/* EDIT: change the announcement text below (keep it on one line). */}
      Dr Sanjay Kumar is now FRCP (London). One of the highest honours a physician can receive, awarded for his dedication to world-class neurological care.
    </span>
  );
  return (
    <div
      style={{
        background: `linear-gradient(90deg, ${COLORS.gold} 0%, #D9BC6A 50%, ${COLORS.gold} 100%)`,
        color: COLORS.primary,
        padding: "9px 16px",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: "13px",
        fontWeight: 600,
        letterSpacing: "0.3px",
        overflow: "hidden",
      }}
    >
      {/* The message is repeated so the bar is never empty, even on wide screens */}
      <div style={{ animation: "tickerScroll 50s linear infinite", whiteSpace: "nowrap", display: "inline-flex" }}>
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} aria-hidden={i > 0} style={{ display: "inline-flex", paddingRight: SP[6] }}>
            {message}
          </span>
        ))}
      </div>
    </div>
  );
}

// ====================== TOP MENU BAR (NAVIGATION) ======================
// The bar with the logo, hospital name, and menu links. It stays pinned at the
// top together with the gold announcement bar (see "site-header" in App below).
function NavBar({ currentPage, setPage }: { currentPage: string; setPage: (page: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) setAboutOpen(false);
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const navLink = (label: string, page: string) => (
    <span
      className="nav-link"
      onClick={() => {
        setPage(page);
        setMenuOpen(false);
        setAboutOpen(false);
      }}
      style={{
        cursor: "pointer",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: "15px",
        fontWeight: currentPage === page ? 700 : 500,
        color: currentPage === page ? COLORS.accent : COLORS.text,
        padding: "8px 0",
        borderBottom: currentPage === page ? `2px solid ${COLORS.accent}` : "2px solid transparent",
      }}
    >
      {label}
    </span>
  );

  return (
    <nav
      style={{
        background: "rgba(255, 255, 255, 0.82)",
        backdropFilter: "blur(12px) saturate(140%)",
        WebkitBackdropFilter: "blur(12px) saturate(140%)",
        borderBottom: `1px solid ${COLORS.border}`,
        position: "sticky",
        top: 0,
        zIndex: 100,
        boxShadow: "0 1px 8px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          onClick={() => setPage("home")}
          style={{ display: "flex", alignItems: "center", gap: SP[2], cursor: "pointer", minWidth: 0 }}
        >
          <img src={LOGO_URL} alt="" className="nav-logo" />
          {/* EDIT: the hospital name shown next to the logo (it has the gold
              shimmer animation). Change the text between the > and < below. */}
          <span className="brand-name">Paramhans Institute of Neurology</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: SP[4] }} className="desktop-nav">
          {navLink("Home", "home")}
          <div ref={aboutRef} style={{ position: "relative" }}>
            <span
              onClick={() => setAboutOpen(!aboutOpen)}
              className="nav-link"
              style={{
                cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "15px",
                fontWeight: ["doctor", "mission", "team"].indexOf(currentPage) !== -1 ? 700 : 500,
                color: ["doctor", "mission", "team"].indexOf(currentPage) !== -1 ? COLORS.accent : COLORS.text,
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              About Us
              <ChevronDown
                size={15}
                style={{ transform: aboutOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "0.2s" }}
              />
            </span>
            {aboutOpen && (
              <div
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  background: COLORS.white,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: "12px",
                  boxShadow: "0 12px 32px rgba(11,61,94,0.14)",
                  padding: "8px 0",
                  minWidth: "210px",
                  marginTop: "10px",
                  overflow: "hidden",
                }}
              >
                {/* EDIT: the items in the "About Us" drop-down menu. The first
                    text in each line is what's shown; leave the second word
                    (the page id like "doctor") unchanged. */}
                {[
                  ["Dr. Sanjay Kumar", "doctor"],
                  ["Mission & Vision", "mission"],
                  ["Our Team", "team"],
                ].map(([label, pg]) => (
                  <div
                    key={pg}
                    onClick={() => {
                      setPage(pg);
                      setAboutOpen(false);
                    }}
                    style={{
                      padding: "10px 20px",
                      cursor: "pointer",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: "14px",
                      fontWeight: currentPage === pg ? 600 : 400,
                      color: currentPage === pg ? COLORS.accent : COLORS.text,
                      background: currentPage === pg ? "#f0faf7" : "transparent",
                      transition: "0.15s",
                    }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.background = "#f0faf7")}
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.background = currentPage === pg ? "#f0faf7" : "transparent")
                    }
                  >
                    {label}
                  </div>
                ))}
              </div>
            )}
          </div>
          {navLink("All Tests", "tests")}
          {navLink("Careers", "careers")}
        </div>

        <div
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ cursor: "pointer", padding: "8px", display: "none", alignItems: "center" }}
          className="mobile-menu-btn"
        >
          {menuOpen ? <X size={26} color={COLORS.text} /> : <Menu size={26} color={COLORS.text} />}
        </div>
      </div>

      {menuOpen && (
        <div
          style={{
            background: COLORS.white,
            borderTop: `1px solid ${COLORS.border}`,
            padding: "16px 24px",
          }}
          className="mobile-menu"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: SP[2] }}>
            {navLink("Home", "home")}
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                color: COLORS.textLight,
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginTop: "8px",
              }}
            >
              About Us
            </div>
            <div style={{ paddingLeft: "12px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {navLink("Dr. Sanjay Kumar", "doctor")}
              {navLink("Mission & Vision", "mission")}
              {navLink("Our Team", "team")}
            </div>
            {navLink("All Tests", "tests")}
          {navLink("Careers", "careers")}
          </div>
        </div>
      )}
    </nav>
  );
}

// ====================== RED "PAYMENTS" WARNING BAR ======================
// The red scrolling warning shown on the home page.
function PaymentNotice() {
  return (
    <div
      style={{
        background: COLORS.danger,
        color: COLORS.white,
        padding: "12px 24px",
        textAlign: "center",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: "14px",
        fontWeight: 600,
        overflow: "hidden",
      }}
    >
      <div style={{ animation: "marquee 20s linear infinite", whiteSpace: "nowrap" }}>
        {/* EDIT: the warning text. It is written twice so it scrolls without a
            gap - if you change it, change BOTH copies to the same wording. */}
        Please make all payments at the hospital counter with a receipt; No phone or web payments accepted. &nbsp;&nbsp;&nbsp;
        Please make all payments at the hospital counter with a receipt; No phone or web payments accepted.
      </div>
    </div>
  );
}

// ====================== RED "NO JOB FEES" WARNING BAR ======================
// The red scrolling warning at the top of the Careers page, so applicants are
// not fooled by fake recruiters asking for money. It stays pinned under the menu
// while the visitor scrolls (`top` is how far down the screen it sticks).
function JobFeeNotice({ top }: { top?: number }) {
  // EDIT: the warning text, in English and Hindi. Change the words between the
  // quotes; the bar repeats it automatically so it scrolls without a gap.
  const message =
    "Paramhans Institute never charges any fee for jobs or interviews. Beware of fake calls or messages asking for money.";
  const messageHindi = "नौकरी या इंटरव्यू के लिए कोई शुल्क नहीं लिया जाता। पैसे माँगने वाले फ़र्ज़ी कॉल या मैसेज से सावधान रहें।";
  const item = (
    <span style={{ display: "inline-flex", alignItems: "center", gap: SP[2], paddingRight: SP[6] }}>
      <span>{message}</span>
      <span style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: "15.5px", fontWeight: 400 }}>{messageHindi}</span>
    </span>
  );
  return (
    <div
      id="job-fee-notice"
      role="note"
      aria-label={`${message} ${messageHindi}`}
      style={{
        ...(top !== undefined ? { position: "sticky" as const, top, zIndex: 90 } : {}),
        background: COLORS.danger,
        color: COLORS.white,
        padding: "12px 0",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: "14px",
        fontWeight: 600,
        overflow: "hidden",
        whiteSpace: "nowrap",
      }}
    >
      <div aria-hidden style={{ display: "inline-flex", animation: "tickerScroll 45s linear infinite" }}>
        {item}
        {item}
      </div>
    </div>
  );
}

// ====================== FOOTER ======================
// EDIT: The bottom of every page. Inside here you can change the hospital name,
// the street address, the phone numbers, and the email. The address and reviews
// links point to Google Maps - leave those long links alone unless you know the
// new Google Maps link.
function Footer({ setPage }: { setPage: (page: string) => void }) {
  const contactStyle: CSSProperties = {
    color: "rgba(255,255,255,0.85)",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
  };
  return (
    <footer style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ background: "#0E4A6F", padding: `${SP[6]}px 24px ${SP[4]}px` }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: SP[5] }}>
            <div style={{ flex: "1 1 300px" }}>
              <div
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: "22px",
                  marginBottom: SP[2],
                  color: COLORS.gold,
                }}
              >
                Paramhans Institute of Neurology
              </div>
              <a
                href="https://www.google.com/maps/place/?q=place_id:ChIJjTGCTABZ7TkRkKrPlJJXHvQ"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
                style={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.85)",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                }}
              >
                <MapPin size={18} style={{ marginTop: "2px", flexShrink: 0 }} />
                {/* EDIT: the hospital street address shown in the footer. */}
                <span style={{ borderBottom: "1px dashed rgba(255,255,255,0.4)" }}>
                  B 18, Besides State Bank of India (Personalised Branch), Near Kendriya Vidyalaya, Kankarbagh, Patna, BR 800020
                </span>
              </a>
            </div>

            <div style={{ flex: "1 1 200px" }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "14px",
                  marginBottom: SP[2],
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  color: COLORS.gold,
                }}
              >
                Contact
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                <a href="tel:+919304508599" className="footer-link" style={contactStyle}>
                  <Phone size={15} /> +91 9304508599
                </a>
                <a href="tel:+919693212995" className="footer-link" style={contactStyle}>
                  <Phone size={15} /> +91 9693212995
                </a>
                <a href="mailto:info@pinpat.in" className="footer-link" style={contactStyle}>
                  <Mail size={15} /> info@pinpat.in
                </a>
              </div>
            </div>

            <div style={{ flex: "1 1 200px" }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "14px",
                  marginBottom: SP[2],
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  color: COLORS.gold,
                }}
              >
                Quick Links
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                <span className="footer-link" onClick={() => { setPage("home"); window.scrollTo(0, 0); }} style={{ cursor: "pointer", opacity: 0.85 }}>Home</span>
                <span className="footer-link" onClick={() => { setPage("team"); window.scrollTo(0, 0); }} style={{ cursor: "pointer", opacity: 0.85 }}>Our Team</span>
                <span className="footer-link" onClick={() => { setPage("tests"); window.scrollTo(0, 0); }} style={{ cursor: "pointer", opacity: 0.85 }}>All Tests</span>
                <span className="footer-link" onClick={() => { setPage("careers"); window.scrollTo(0, 0); }} style={{ cursor: "pointer", opacity: 0.85 }}>Careers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#071E2E",
          padding: "16px 24px",
          textAlign: "center",
          fontSize: "13px",
          color: "rgba(255,255,255,0.5)",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <div>Copyright © 2026 Paramhans Institute of Neurology - All Rights Reserved.</div>
        <div style={{ fontSize: "12px" }}>Built & Maintained by Abhishek Anand</div>
      </div>
    </footer>
  );
}

// ====================== PATIENT REVIEWS ======================
// EDIT: Reviews shown in the "Hear from Our Happy Patients" section.
// NOTE: only reviews with a rating of 4 or 5 are displayed on the site; 1-3 star
// entries are kept here but hidden. Each review is one block between { and }.
//   name   = reviewer name
//   rating = 1 to 5 (only 4 and 5 are shown)
//   date   = any text date
//   text   = the review words
//   avatar = the initials shown in the coloured circle (e.g. "RK")
const reviews = [
  {
    name: "Saurav Kumar",
    rating: 1,
    date: "20/4/2026",
    text: "The doctor does not respect patients' time at all. They deliberately make patients wait for hours even after giving appointment times.",
    avatar: "SK",
  },
  {
    name: "Mujammil Hussain",
    rating: 1,
    date: "20/4/2026",
    text: "Extremely bad service during the follow-up appointment. The staff was unresponsive and the waiting time was unreasonable.",
    avatar: "MH",
  },
  {
    name: "Rajesh Kumar",
    rating: 5,
    date: "March 2026",
    text: "Dr. Sanjay Kumar is an outstanding neurologist. My father suffered a stroke and was treated here. The team responded immediately, the ICU care was exceptional. My father recovered fully. Forever grateful.",
    avatar: "RK",
  },
  {
    name: "Sunita Devi",
    rating: 5,
    date: "February 2026",
    text: "Best neurology hospital in Patna. I came from Muzaffarpur for epilepsy treatment. Dr. Kumar explained everything very clearly. The staff is very caring and hospital is very clean. Highly recommended.",
    avatar: "SD",
  },
  {
    name: "Amit Sharma",
    rating: 5,
    date: "January 2026",
    text: "I had severe vertigo for months. After coming here, the diagnosis was done properly using advanced tests. Within 3 weeks of treatment I was completely fine. Excellent doctors and facilities.",
    avatar: "AS",
  },
  {
    name: "Priya Singh",
    rating: 5,
    date: "December 2025",
    text: "My mother was diagnosed with neuropathy. The care she received at Paramhans Institute was world class. Dr. Kumar personally monitored her progress. The nursing staff is very attentive and kind.",
    avatar: "PS",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= count ? COLORS.gold : "#E2E8F0"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function ReviewsSection() {
  const visibleReviews = reviews.filter((r) => r.rating >= 4);
  return (
    <section
      className="section-pad"
      style={{
        padding: `${SP[10]}px 24px`,
        background: "linear-gradient(180deg, #F7F9FB 0%, #EAF2F7 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <AccentGlow top="10%" right="-6%" color={COLORS.accent} opacity={0.08} />
      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: SP[6] }}>
            <h2
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "clamp(28px, 4.4vw, 40px)",
                color: COLORS.primary,
                marginBottom: SP[3],
                letterSpacing: "-0.5px",
              }}
            >
              Hear from Our Happy Patients
            </h2>
            <div
              className="glass-card"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: SP[2],
                borderRadius: "16px",
                padding: "16px 28px",
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <div>
                <div
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "13px",
                    color: COLORS.textLight,
                    marginBottom: "4px",
                  }}
                >
                  Paramhans Institute of Neurology
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "28px", color: COLORS.text, lineHeight: 1 }}>4.4</span>
                  <StarRating count={4} />
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: COLORS.textLight }}>88 Reviews</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: SP[3],
            alignItems: "start",
          }}
        >
          {visibleReviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <div
                className="glass-card"
                style={{
                  borderRadius: "20px",
                  padding: SP[4],
                  display: "flex",
                  flexDirection: "column",
                  gap: SP[2],
                  position: "relative",
                }}
              >
                <Quote size={28} color={COLORS.accent} style={{ opacity: 0.18, position: "absolute", top: 20, right: 20 }} />
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: "15px",
                      color: COLORS.white,
                      flexShrink: 0,
                    }}
                  >
                    {r.avatar}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px", color: COLORS.text }}>{r.name}</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: COLORS.textLight }}>{r.date}</div>
                  </div>
                </div>
                <StarRating count={r.rating} />
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", lineHeight: 1.7, color: COLORS.textLight, fontStyle: "italic" }}>
                  "{r.text}"
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div style={{ textAlign: "center", marginTop: SP[5] }}>
            <a
              href="https://www.google.com/maps/place/?q=place_id:ChIJjTGCTABZ7TkRkKrPlJJXHvQ"
              target="_blank"
              rel="noreferrer"
              className="btn-press"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: COLORS.white,
                border: `2px solid ${COLORS.border}`,
                padding: "13px 28px",
                borderRadius: "10px",
                textDecoration: "none",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "15px",
                color: COLORS.primary,
                boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              }}
            >
              <MapPin size={20} color={COLORS.accent} />
              View All Google Reviews
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ====================== MEDIA CAROUSEL ======================

function MediaCarousel({ setPage }: { setPage?: (page: string) => void }) {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  // EDIT: The photos and videos in the slideshow on the home page (About area).
  // - For a PHOTO: put the image in public/Image/ and add a line like the first one.
  // - For a YOUTUBE VIDEO: use the video's id. In a link like
  //   https://www.youtube.com/watch?v=X6-H1NMgC5A  the id is the part after "v="
  //   (here: X6-H1NMgC5A). The "title" is the caption shown over the slide.
  // Remove the // in front of the example lines below to turn them on, then edit.
  // - To make a PHOTO open another page when tapped, add  page: "careers"  (or
  //   "team", "tests" ...) to the end of its line, before the closing }.
  const media: Array<{ type: "image" | "video"; src?: string; id?: string; title: string; page?: string }> = [
    { type: "image", src: "/Image/hospital-1.png", title: "Paramhans Institute of Neurology" },
    { type: "video", id: "X6-H1NMgC5A", title: "Dr Sanjay Kumar awarded FRCP (London)" },
    // Add more items here:
    // { type: "image", src: "/Image/hospital-2.png", title: "Our Facilities" },
    // { type: "video", id: "YOUTUBE_ID", title: "Video Title" },
  ];

  useEffect(() => {
    if (media.length <= 1) return;
    const timer = setInterval(() => {
      if (media[current].type === "video") return;
      setIsAnimating(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % media.length);
        setIsAnimating(true);
      }, 300);
    }, 5000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, media.length]);

  const goTo = (index: number) => {
    setIsAnimating(false);
    setTimeout(() => {
      setCurrent(index);
      setIsAnimating(true);
    }, 300);
  };

  const item = media[current];

  return (
    <div style={{ width: "100%", flex: "1 1 400px", maxWidth: "540px", margin: "0" }}>
      <div
        style={{
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 16px 48px rgba(11,61,94,0.18)",
          position: "relative",
          background: "#0B1A2A",
        }}
      >
        <div
          style={{
            opacity: isAnimating ? 1 : 0,
            transform: isAnimating ? "scale(1)" : "scale(0.95)",
            transition: "opacity 0.4s ease, transform 0.4s ease",
          }}
        >
          {item.type === "image" ? (
            item.page && setPage ? (
              <button
                type="button"
                onClick={() => setPage(item.page as string)}
                aria-label={item.title}
                style={{ display: "block", width: "100%", padding: 0, border: "none", background: "none", cursor: "pointer" }}
              >
                <img src={item.src} alt={item.title} style={{ width: "100%", height: "380px", objectFit: "cover", display: "block" }} />
              </button>
            ) : (
              <img src={item.src} alt={item.title} style={{ width: "100%", height: "380px", objectFit: "cover", display: "block" }} />
            )
          ) : (
            <iframe
              src={`https://www.youtube.com/embed/${item.id}?rel=0&modestbranding=1`}
              title={item.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ width: "100%", height: "380px", border: "none", display: "block" }}
            />
          )}
        </div>

        {/* Title overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "40px 16px 12px",
            background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
            pointerEvents: "none",
            opacity: isAnimating ? 1 : 0,
            transform: isAnimating ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s",
          }}
        >
          <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "white", textAlign: "center" }}>
            {item.title}
          </div>
        </div>

        {/* Arrows */}
        {media.length > 1 && (
          <>
            <div
              className="carousel-arrow"
              onClick={() => goTo((current - 1 + media.length) % media.length)}
              style={{
                position: "absolute",
                top: "50%",
                left: "8px",
                transform: "translateY(-50%)",
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: COLORS.primary,
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              }}
            >
              <ChevronLeft size={22} />
            </div>
            <div
              className="carousel-arrow"
              onClick={() => goTo((current + 1) % media.length)}
              style={{
                position: "absolute",
                top: "50%",
                right: "8px",
                transform: "translateY(-50%)",
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: COLORS.primary,
                boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              }}
            >
              <ChevronRight size={22} />
            </div>
          </>
        )}
      </div>

      {/* Dots */}
      {media.length > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "14px" }}>
          {media.map((m, i) => (
            <div
              key={i}
              onClick={() => goTo(i)}
              style={{
                width: current === i ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: current === i ? COLORS.gold : COLORS.border,
                cursor: "pointer",
                transition: "all 0.3s",
              }}
            />
          ))}
        </div>
      )}

      {/* Media type indicators */}
      {media.length > 1 && (
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "8px" }}>
          {media.map((m, i) => (
            <div
              key={i}
              onClick={() => goTo(i)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "11px",
                color: current === i ? COLORS.primary : COLORS.textLight,
                cursor: "pointer",
                fontWeight: current === i ? 700 : 400,
                transition: "all 0.3s",
              }}
            >
              {m.type === "video" ? <Video size={13} /> : <ImageIcon size={13} />}
              {m.title.slice(0, 20)}
              {m.title.length > 20 ? "..." : ""}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ====================== PAGES ======================

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Shared eyebrow + heading block. `light` flips colours for dark backgrounds.
function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto" }}>
      <Reveal>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "12.5px",
            fontWeight: 700,
            letterSpacing: "1.6px",
            textTransform: "uppercase",
            color: light ? COLORS.gold : COLORS.accent,
            marginBottom: SP[2],
          }}
        >
          <Sparkles size={15} /> {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={80}>
        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(28px, 4.4vw, 42px)",
            color: light ? COLORS.white : COLORS.primary,
            letterSpacing: "-0.5px",
            lineHeight: 1.15,
            margin: 0,
          }}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={140}>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "16px",
              lineHeight: 1.7,
              color: light ? "rgba(255,255,255,0.82)" : COLORS.textLight,
              marginTop: SP[2],
            }}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

// ====================== WHAT WE OFFER ======================
// ====================== "WHAT WE OFFER" CARDS ======================
// The grid of speciality cards on the home page.
function WhatWeOffer() {
  // EDIT: each line is one card: an Icon, a title, and a short description.
  //  - title and desc: change the text between the quotes.
  //  - Icon: the little picture. It must be one of the names imported at the very
  //    top of this file (e.g. Brain, Activity, Bone, Ambulance, Microscope,
  //    HeartPulse, Stethoscope, Siren). To use a new icon, add its name to the
  //    import list at the top first.
  //  - To add/remove a card, copy or delete a whole { ... } line.
  const services: Array<{ Icon: LucideIcon; title: string; desc: string }> = [
    { Icon: Brain, title: "Neurology", desc: "Expert care for stroke, epilepsy, neuropathy and other neurological conditions." },
    { Icon: Activity, title: "Trauma Surgery", desc: "A round-the-clock trauma unit for acute injuries, with prompt surgical care." },
    { Icon: Bone, title: "Joint Replacement", desc: "Total and partial knee and hip replacements using modern techniques." },
    { Icon: Ambulance, title: "Emergency Care", desc: "24/7 emergency services backed by ICU support and a rapid-response team." },
    { Icon: Microscope, title: "Diagnostics", desc: "On-site testing and imaging for fast, accurate diagnosis and planning." },
    { Icon: HeartPulse, title: "Rehabilitation", desc: "Personalised recovery and physiotherapy focused on long-term wellness." },
  ];
  return (
    <section className="section-pad" style={{ padding: `${SP[10]}px 24px`, background: COLORS.bg }}>
      <div style={{ maxWidth: "1140px", margin: "0 auto" }}>
        <SectionHeading
          eyebrow="What We Offer"
          title="Our Specialities"
          subtitle="Comprehensive, affordable care across neurology, surgery and emergency medicine, all under one roof."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: SP[3],
            marginTop: SP[7],
          }}
        >
          {services.map((s, i) => {
            const { Icon } = s;
            return (
              <Reveal key={s.title} delay={i * 90} y={28} style={{ display: "flex", flexDirection: "column" }}>
                <div
                  className="service-card"
                  style={{
                    background: COLORS.white,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: "18px",
                    padding: SP[4],
                    flex: 1,
                    boxShadow: "0 6px 24px rgba(11,61,94,0.06)",
                  }}
                >
                  <div
                    className="svc-icon"
                    style={{
                      width: "58px",
                      height: "58px",
                      borderRadius: "16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "linear-gradient(160deg, rgba(26,138,110,0.14), rgba(34,184,144,0.06))",
                      color: COLORS.accent,
                      marginBottom: SP[3],
                    }}
                  >
                    <Icon size={28} strokeWidth={2} />
                  </div>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", color: COLORS.primary, margin: `0 0 ${SP[1]}px` }}>
                    {s.title}
                  </h3>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14.5px", lineHeight: 1.65, color: COLORS.textLight, margin: 0 }}>
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ====================== TESTS SHOWCASE ======================
// Auto-rotates through every diagnostic test one by one. Pauses on hover,
// pauses when off-screen, and stops auto-advancing under reduced motion.
// ====================== "TESTS WE RUN" (AUTO-ROTATING) ======================
// Shows the diagnostic tests one at a time and changes automatically.
// You do NOT edit the tests here - it uses the "diagnosticTests" list above, so
// edit that list to change what appears. To change how fast it switches, change
// the number 3800 below (it's in milliseconds, so 3800 = 3.8 seconds).
function TestsShowcase({ setPage }: { setPage: (page: string) => void }) {
  const total = diagnosticTests.length;
  const reduced = prefersReducedMotion();
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => setVisible(e.isIntersecting)),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible || paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 3800);
    return () => clearInterval(t);
  }, [reduced, visible, paused, total]);

  const test = diagnosticTests[idx];

  return (
    <section
      ref={ref}
      className="section-pad"
      style={{
        padding: `${SP[10]}px 24px`,
        background: "linear-gradient(180deg, #EDF4F8 0%, #F7F9FB 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <AccentGlow top="8%" right="-6%" color={COLORS.accent} opacity={0.07} />
      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
        <SectionHeading
          eyebrow="Diagnostics"
          title="Tests We Run"
          subtitle="A live look at our in-house diagnostic services, on rotation. Hover to pause."
        />

        {/* Continuous ticker of every test name */}
        <div
          style={{
            marginTop: SP[5],
            overflow: "hidden",
            WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
            maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          }}
        >
          <div style={{ display: "inline-flex", gap: SP[3], whiteSpace: "nowrap", animation: "tickerScroll 36s linear infinite" }}>
            {[...diagnosticTests, ...diagnosticTests].map((t, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  color: COLORS.textLight,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                }}
              >
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: COLORS.accent, display: "inline-block", flexShrink: 0 }} />
                {t.name}
              </span>
            ))}
          </div>
        </div>

        {/* Spotlight card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{
            marginTop: SP[6],
            background: COLORS.white,
            border: `1px solid ${COLORS.border}`,
            borderRadius: "22px",
            overflow: "hidden",
            boxShadow: "0 16px 48px rgba(11,61,94,0.12)",
          }}
        >
          <div key={idx} className="spot-in" style={{ display: "flex", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 320px", minHeight: "240px", background: `linear-gradient(135deg, ${COLORS.bg}, #dce6f0)` }}>
              <img
                src={test.img}
                alt={test.name}
                loading="lazy"
                style={{ width: "100%", height: "100%", maxHeight: "330px", objectFit: "cover", display: "block" }}
              />
            </div>
            <div style={{ flex: "1 1 340px", padding: SP[5], display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "12.5px",
                  fontWeight: 700,
                  letterSpacing: "1.2px",
                  textTransform: "uppercase",
                  color: COLORS.accent,
                  marginBottom: SP[1],
                }}
              >
                Test {idx + 1} of {total}
              </div>
              <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(22px, 3vw, 30px)", color: COLORS.primary, margin: `0 0 ${SP[2]}px`, lineHeight: 1.2 }}>
                {test.name}
              </h3>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", lineHeight: 1.7, color: COLORS.textLight, margin: 0 }}>
                {test.desc}
              </p>
            </div>
          </div>
          {/* Progress bar to next test */}
          <div style={{ height: "4px", background: COLORS.border }}>
            <div
              key={`p-${idx}`}
              style={{
                height: "100%",
                background: `linear-gradient(90deg, ${COLORS.accent}, ${COLORS.gold})`,
                width: reduced ? "100%" : "0%",
                animation: reduced ? "none" : "progressFill 3.8s linear forwards",
                animationPlayState: paused ? "paused" : "running",
              }}
            />
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "8px", marginTop: SP[4] }}>
          {diagnosticTests.map((_, i) => (
            <button
              key={i}
              aria-label={`Show test ${i + 1}`}
              onClick={() => setIdx(i)}
              className="test-dot btn-press"
              style={{
                width: i === idx ? "26px" : "9px",
                height: "9px",
                borderRadius: "5px",
                border: "none",
                padding: 0,
                cursor: "pointer",
                background: i === idx ? COLORS.accent : COLORS.border,
              }}
            />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: SP[5] }}>
          <button
            onClick={() => {
              setPage("tests");
              window.scrollTo(0, 0);
            }}
            className="btn-press"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: COLORS.white,
              border: `2px solid ${COLORS.border}`,
              padding: "13px 28px",
              borderRadius: "10px",
              cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: "15px",
              color: COLORS.primary,
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            View All Tests <ArrowRight size={18} color={COLORS.accent} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ====================== APPOINTMENT CTA ======================
// ====================== "BOOK YOUR APPOINTMENT" SECTION ======================
// The green/blue call-to-action near the bottom of the home page. The two phone
// numbers shown here are inside this function - search for tel: to find them.
// (Remember: the number also appears elsewhere; use Find & Replace to change it
// everywhere - see the guide at the top of this file.)
function AppointmentCTA({ setPage }: { setPage: (page: string) => void }) {
  return (
    <section
      className="section-pad"
      style={{
        padding: `${SP[10]}px 24px`,
        background:
          "radial-gradient(800px 400px at 18% 12%, rgba(34,184,144,0.34), transparent 60%)," +
          `linear-gradient(135deg, ${COLORS.primary} 0%, #0E4A6F 55%, #11645A 100%)`,
        backgroundSize: "200% 200%, 200% 200%",
        animation: "gradientShift 16s ease infinite",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      <AccentGlow top="-20%" right="-6%" color={COLORS.gold} opacity={0.16} size={420} />
      <div style={{ position: "relative", maxWidth: "760px", margin: "0 auto" }}>
        <Reveal>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(30px, 5vw, 46px)", color: COLORS.white, letterSpacing: "-0.5px", margin: 0, lineHeight: 1.15 }}>
            Book Your Appointment
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "16px", lineHeight: 1.7, color: "rgba(255,255,255,0.85)", marginTop: SP[2] }}>
            Speak with our team and we will help you find the right specialist and a time that works for you.
          </p>
        </Reveal>
        <Reveal delay={140}>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", color: COLORS.gold, margin: `${SP[4]}px 0 ${SP[2]}px` }}>
            Call us on either number
          </p>
        </Reveal>
        <Reveal delay={200}>
          <div style={{ display: "flex", gap: SP[2], justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="tel:+919304508599"
              className="btn-press call-pulse"
              style={{
                background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentLight})`,
                color: COLORS.white,
                padding: "15px 30px",
                borderRadius: "12px",
                textDecoration: "none",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "15.5px",
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
              }}
            >
              <Phone size={18} /> +91 9304508599
            </a>
            <a
              href="tel:06122666667"
              className="btn-press"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: COLORS.white,
                padding: "15px 30px",
                borderRadius: "12px",
                textDecoration: "none",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "15.5px",
                border: "1px solid rgba(255,255,255,0.35)",
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
              }}
            >
              <Phone size={18} /> 0612-2666667
            </a>
          </div>
        </Reveal>
        <Reveal delay={260}>
          <div style={{ marginTop: SP[3] }}>
            <button
              onClick={() => {
                setPage("team");
                window.scrollTo(0, 0);
              }}
              className="btn-press"
              style={{
                background: "transparent",
                color: "rgba(255,255,255,0.9)",
                padding: "11px 22px",
                borderRadius: "10px",
                cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "14.5px",
                border: "1px solid rgba(255,255,255,0.25)",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Users size={18} /> Meet Our Team
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Madhubani-style border (Bihar folk art): a line-drawn fish and flower that
// repeat along the bottom of the home page hiring slide and the top of the
// walk-in pass. Drawn in code, so there is no image file to add.
function madhubaniBand(color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="56" viewBox="0 0 140 56" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M0 4H140M0 52H140"/>
<path d="M4 4l4 5 4-5M20 4l4 5 4-5M36 4l4 5 4-5M52 4l4 5 4-5M68 4l4 5 4-5M84 4l4 5 4-5M100 4l4 5 4-5M116 4l4 5 4-5M132 4l4 5 4-5"/>
<path d="M18 30C32 15 60 15 76 30C60 45 32 45 18 30Z"/>
<path d="M76 30L91 19L88 30L91 41Z"/>
<circle cx="28" cy="28" r="3"/>
<path d="M40 22Q45 30 40 38M50 20Q55 30 50 40M60 21Q65 30 60 39M70 24Q73 30 70 36"/>
<path d="M44 17l-3-5M54 16l-1-5M64 17l2-5M46 43l-3 5M58 44l2 5"/>
<circle cx="115" cy="30" r="4"/>
<path d="M115 19v5M115 36v5M104 30h5M121 30h5M107 22l4 4M123 22l-4 4M107 38l4-4M123 38l-4-4"/>
</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
const MADHUBANI_BAND = madhubaniBand("#C9A84C");
const MADHUBANI_BAND_DARK = madhubaniBand("#9A7420");

// ====================== HOME PAGE ======================
// This builds the whole home page by stacking the sections in order. The order
// they appear below is the order they appear on the page. You can move a section
// up or down by moving its line (e.g. <WhatWeOffer />) - keep each line whole.
function HomePage({ setPage }: { setPage: (page: string) => void }) {
  // EDIT: HOME PAGE STATS - the three big numbers band.
  //   icon  = the small picture (must be an imported icon name, e.g. BedDouble,
  //           Siren, Users)
  //   num   = the number/text shown big (the digits count up on screen)
  //   label = the words under the number
  const stats: Array<{ icon: LucideIcon; num: string; label: string }> = [
    { icon: BedDouble, num: "60+", label: "Air-Conditioned Beds" },
    { icon: Siren, num: "24/7", label: "Emergency Services" },
    { icon: Users, num: "1,00,000+", label: "Patients Worldwide" },
  ];

  // EDIT: the top of the home page is a slider: slide 1 is the hospital video,
  // slide 2 is the "We're hiring" slide. To take the hiring slide down (for
  // example after the interviews), change true to false below. The hiring
  // slide's words come from careerInfo and careerRoles (search for them).
  // HERO_SECONDS is how long each slide stays before moving on.
  const SHOW_HIRING_SLIDE = true;
  const HERO_SECONDS = 7;
  const heroCount = SHOW_HIRING_SLIDE ? 2 : 1;
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const heroTouchX = useRef<number | null>(null);

  useEffect(() => {
    if (heroCount < 2 || heroPaused || prefersReducedMotion()) return;
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % heroCount), HERO_SECONDS * 1000);
    return () => clearInterval(t);
  }, [heroCount, heroPaused, heroIdx]);

  const heroLayer = (i: number): CSSProperties => ({
    position: "absolute",
    inset: 0,
    opacity: heroIdx === i ? 1 : 0,
    transition: "opacity 0.8s ease",
    pointerEvents: heroIdx === i ? "auto" : "none",
  });
  const hiringDates = careerInfo.dates.map((d) => `${d.day.slice(0, 3)} ${d.date}`).join(" & ");

  return (
    <div>
      {/* ===== HERO VIDEO ===== */}
      {/* EDIT: the big background video at the top of the home page. To use a
          different YouTube video, replace BOTH copies of the video id
          YU5nKw_qc8M in the web link below with your video's id (the part after
          "v=" in a YouTube link). Keep everything else in the link the same. */}
      <div
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
        onTouchStart={(e) => {
          heroTouchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (heroTouchX.current === null || heroCount < 2) return;
          const dx = e.changedTouches[0].clientX - heroTouchX.current;
          if (Math.abs(dx) > 50) setHeroIdx((i) => (i + (dx < 0 ? 1 : heroCount - 1)) % heroCount);
          heroTouchX.current = null;
        }}
        style={{ position: "relative", width: "100%", height: "clamp(380px, 55vw, 600px)", overflow: "hidden", background: "#0B1A2A" }}
      >
        <iframe
          src="https://www.youtube.com/embed/YU5nKw_qc8M?autoplay=1&mute=1&loop=1&playlist=YU5nKw_qc8M&controls=0&showinfo=0&modestbranding=1&playsinline=1&rel=0"
          allow="autoplay"
          title="Paramhans Institute"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%) scale(1.3)",
            width: "100vw",
            height: "100vh",
            border: "none",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.30) 0%, rgba(11,26,42,0.45) 100%)" }} />

        {/* Slide 1 extras: the round badge and the Call Now button */}
        <div style={heroLayer(0)}>
        {/* Circle overlay - bottom right */}
        <div
          style={{
            position: "absolute",
            bottom: "-17px",
            right: "clamp(0px, 6vw, 80px)",
            width: "clamp(180px, 22vw, 260px)",
            height: "clamp(180px, 22vw, 260px)",
            borderRadius: "50%",
            background: "rgba(60,60,60,0.82)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            textAlign: "center",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(11px, 1.5vw, 15px)",
              color: COLORS.white,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              lineHeight: 1.5,
            }}
          >
            {/* EDIT: the text inside the round badge over the video. Each <br />
                just starts a new line - keep them or remove them as you like. */}
            Paramhans Institute
            <br />
            Bringing World-Class
            <br />
            Neurological Care to
            <br />
            Patna
          </div>
        </div>

        {/* Call button bottom left */}
        <div style={{ position: "absolute", bottom: "32px", left: "clamp(16px, 5vw, 60px)" }}>
          <a
            href="tel:+919304508599"
            className="btn-press"
            style={{
              background: COLORS.accent,
              color: COLORS.white,
              padding: "13px 28px",
              borderRadius: "10px",
              textDecoration: "none",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: "15px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
            }}
          >
            <Phone size={18} /> Call Now
          </a>
        </div>
        </div>

        {/* ===== HERO SLIDE 2: WE'RE HIRING (Madhubani walk-in pass) ===== */}
        {/* EDIT: the Hindi and English words on this slide are written below.
            Dates, time, venue and phone come from careerInfo; the job names come
            from careerRoles (search for them). */}
        {SHOW_HIRING_SLIDE && (
          <div
            aria-hidden={heroIdx !== 1}
            style={{
              ...heroLayer(1),
              background: `radial-gradient(700px 420px at 12% 18%, rgba(201,168,76,0.16), transparent 60%), linear-gradient(140deg, #0E3350 0%, #0A2236 55%, #071824 100%)`,
              display: "flex",
              alignItems: "center",
            }}
          >
            {/* Madhubani fish-and-flower border along the bottom */}
            <div aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "56px", backgroundImage: MADHUBANI_BAND, backgroundRepeat: "repeat-x", backgroundSize: "140px 56px", opacity: 0.6 }} />

            <div style={{ width: "100%", maxWidth: "1200px", margin: "0 auto", padding: "60px clamp(20px, 5vw, 60px) 64px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: SP[6], boxSizing: "border-box" }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: COLORS.danger, color: COLORS.white, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", padding: "6px 14px", borderRadius: "8px" }}>
                  <span style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: "15px", letterSpacing: 0, textTransform: "none" }}>तत्काल आवश्यकता</span>
                  <span style={{ opacity: 0.6 }}>|</span> Urgently required
                </div>
                <h2 style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontWeight: 400, fontSize: "clamp(38px, 5.6vw, 72px)", lineHeight: 1.25, color: COLORS.gold, margin: `${SP[2]}px 0 0` }}>
                  हमारी टीम से जुड़ें
                </h2>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(26px, 3.4vw, 44px)", lineHeight: 1.1, color: COLORS.white, marginTop: "4px" }}>
                  We're hiring in Patna.
                </div>
                <p className="hero-hide-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(14px, 1.4vw, 16px)", fontWeight: 500, lineHeight: 1.55, color: "rgba(255,255,255,0.8)", margin: `${SP[2]}px 0 0`, maxWidth: "520px" }}>
                  Experienced candidates only. Salary negotiable.
                </p>
                <div className="hero-roles" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: SP[2], maxWidth: "560px" }}>
                  {careerRoles.map((r) => (
                    <span key={r.title} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: COLORS.white, border: "1px solid rgba(201,168,76,0.55)", background: "rgba(201,168,76,0.08)", padding: "6px 12px", borderRadius: "999px", whiteSpace: "nowrap" }}>
                      {r.title}
                      {r.openings ? <span style={{ color: COLORS.gold }}> · {r.openings}</span> : null}
                    </span>
                  ))}
                </div>
                {/* On phones the pass is hidden, so the dates show here instead */}
                <p className="hero-show-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", fontWeight: 600, lineHeight: 1.5, color: "rgba(255,255,255,0.92)", margin: `${SP[2]}px 0 0` }}>
                  Walk-in: {hiringDates}, {careerInfo.time}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: SP[3] }}>
                  <button
                    type="button"
                    onClick={() => setPage("careers")}
                    className="btn-press"
                    style={{ background: COLORS.accent, color: COLORS.white, border: "none", padding: "12px 22px", borderRadius: "10px", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px", display: "inline-flex", alignItems: "center", gap: "8px", boxShadow: "0 4px 16px rgba(0,0,0,0.3)" }}
                  >
                    See open roles <ArrowRight size={17} />
                  </button>
                  <a
                    href={`tel:${careerInfo.phoneDial}`}
                    className="btn-press hero-hide-sm"
                    style={{ color: COLORS.white, border: "1px solid rgba(255,255,255,0.4)", padding: "11px 20px", borderRadius: "10px", textDecoration: "none", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "15px", display: "inline-flex", alignItems: "center", gap: "8px" }}
                  >
                    <Phone size={17} /> {careerInfo.phoneShown}
                  </a>
                </div>
              </div>

              {/* The walk-in pass (laptops and tablets) */}
              <div className="hero-roles" style={{ flexShrink: 0, width: "340px", transform: "rotate(-2.5deg)", filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.45))" }}>
                <div style={{ background: "#FBF4E2", borderRadius: "18px", border: "2px solid #C9A84C", position: "relative", overflow: "hidden", fontFamily: "'Plus Jakarta Sans', sans-serif", color: COLORS.primary }}>
                  <div aria-hidden style={{ height: "28px", backgroundImage: MADHUBANI_BAND_DARK, backgroundRepeat: "repeat-x", backgroundSize: "70px 28px", borderBottom: "1px solid rgba(122,94,20,0.3)" }} />
                  <div style={{ padding: "16px 22px 14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                      <span style={{ fontSize: "11.5px", fontWeight: 800, letterSpacing: "2px", textTransform: "uppercase", color: "#7A5E14" }}>Walk-in pass</span>
                      <span style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: "15px", color: "#7A5E14" }}>वॉक-इन इंटरव्यू</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px", marginTop: "12px" }}>
                      {careerInfo.dates.map((d) => (
                        <div key={d.date} style={{ background: COLORS.white, border: "1px solid #E5CF8F", borderRadius: "12px", padding: "10px 12px" }}>
                          <div style={{ fontSize: "12px", fontWeight: 700, color: COLORS.textLight }}>
                            {d.day} · <span style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: "13.5px" }}>रविवार</span>
                          </div>
                          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "34px", lineHeight: 1.05, color: COLORS.primary }}>{d.date}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "8px", fontSize: "15px", fontWeight: 800 }}>
                      <Clock size={16} color={COLORS.accent} /> {careerInfo.time}
                      <span style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: "14px", fontWeight: 400, color: COLORS.textLight }}>दोपहर 12 से शाम 5 बजे</span>
                    </div>
                    <div style={{ marginTop: "8px", display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "13px", fontWeight: 600, lineHeight: 1.45, color: COLORS.text }}>
                      <MapPin size={16} color={COLORS.accent} style={{ flexShrink: 0, marginTop: "1px" }} /> {careerInfo.venue}
                    </div>
                  </div>
                  {/* perforation */}
                  <div aria-hidden style={{ position: "relative", height: "0", borderTop: "2px dashed rgba(122,94,20,0.45)", margin: "0 18px" }} />
                  <div aria-hidden style={{ position: "absolute", left: "-12px", bottom: "46px", width: "24px", height: "24px", borderRadius: "50%", background: "#0A2236", border: "2px solid #C9A84C" }} />
                  <div aria-hidden style={{ position: "absolute", right: "-12px", bottom: "46px", width: "24px", height: "24px", borderRadius: "50%", background: "#0A2236", border: "2px solid #C9A84C" }} />
                  <div style={{ padding: "12px 22px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#7A5E14" }}>Bring your resume</span>
                    <span style={{ fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: "14px", color: "#7A5E14" }}>बायोडाटा साथ लाएँ</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Slide switcher (top centre) */}
        {heroCount > 1 && (
          <div style={{ position: "absolute", top: "14px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "6px", background: "rgba(0,0,0,0.35)", padding: "5px", borderRadius: "999px", backdropFilter: "blur(6px)", zIndex: 2 }}>
            {["Our hospital", "We're hiring"].map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setHeroIdx(i)}
                aria-pressed={heroIdx === i}
                style={{ border: "none", cursor: "pointer", padding: "6px 14px", borderRadius: "999px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12.5px", fontWeight: 700, whiteSpace: "nowrap", background: heroIdx === i ? COLORS.white : "transparent", color: heroIdx === i ? COLORS.primary : "rgba(255,255,255,0.85)", transition: "background 0.25s ease, color 0.25s ease" }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <PaymentNotice />

      {/* About Section */}
      <section className="section-pad" style={{ padding: `${SP[10]}px 24px`, background: "linear-gradient(180deg, #EDF4F8 0%, #F7F9FB 100%)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <Reveal>
            <h2
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "clamp(28px, 4.4vw, 40px)",
                color: COLORS.primary,
                textAlign: "center",
                marginBottom: SP[6],
                letterSpacing: "-0.5px",
              }}
            >
              About Paramhans Institute
            </h2>
          </Reveal>
          <div style={{ display: "flex", gap: SP[6], alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
            <Reveal y={32} style={{ flex: "1 1 400px", maxWidth: "540px" }}>
              <MediaCarousel setPage={setPage} />
            </Reveal>
            <Reveal delay={120} style={{ flex: "1 1 400px" }}>
              {/* EDIT: the "About" paragraph shown next to the slideshow. */}
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "16.5px", lineHeight: 1.85, color: COLORS.textLight }}>
                Paramhans Institute of Neurology offers specialised care in neurology, trauma, and joint replacement surgery at affordable prices. We treat
                stroke, epilepsy, neuropathy, and other neurological conditions with advanced diagnostics and expert care. Our trauma unit provides 24/7
                emergency services for acute injuries. The orthopaedic team performs total and partial knee and hip replacements using modern techniques.
                With 62 centrally air-conditioned beds, including ICU, emergency, OPD, general ward, and deluxe rooms, we ensure comfort and care. Led by
                experienced doctors, we are committed to compassionate, personalised treatment focused on recovery and long-term wellness.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== HOME PAGE SECTION ORDER =====
          Below this point the home page is built from these sections, in order:
            <WhatWeOffer />    - the speciality cards
            (Stats)            - the three big numbers
            <TestsShowcase />  - the auto-rotating tests
            <AppointmentCTA /> - the "Book Your Appointment" band
            <ReviewsSection /> - patient reviews
          To reorder, move a whole line up or down (keep the line in one piece).
          To remove a section, delete its whole line. */}
      <WhatWeOffer />

      {/* Stats */}
      <section
        className="section-pad"
        style={{
          padding: `${SP[8]}px 24px`,
          background: `linear-gradient(135deg, ${COLORS.primary} 0%, #0E4A6F 55%, #14567A 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <AccentGlow top="-30%" left="-5%" color={COLORS.accentLight} opacity={0.18} size={420} />
        <AccentGlow top="20%" right="-8%" color={COLORS.gold} opacity={0.14} size={380} />
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: SP[5],
            position: "relative",
          }}
        >
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.label} delay={i * 120} style={{ flex: "1 1 200px" }}>
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "16px",
                      margin: "0 auto 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "linear-gradient(160deg, rgba(201,168,76,0.20), rgba(255,255,255,0.04))",
                      border: "1px solid rgba(201,168,76,0.38)",
                      boxShadow: "0 6px 18px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.12)",
                    }}
                  >
                    <Icon size={28} color={COLORS.gold} strokeWidth={2} />
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Serif Display', serif",
                      fontSize: "48px",
                      lineHeight: 1,
                      backgroundImage: "linear-gradient(135deg, #F4DD92 0%, #C9A84C 55%, #AD8A38 100%)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      color: "transparent",
                      filter: "drop-shadow(0 2px 12px rgba(201,168,76,0.35))",
                    }}
                  >
                    <CountUpStat value={s.num} />
                  </div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.9)", marginTop: "10px", letterSpacing: "0.4px" }}>
                    {s.label}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <TestsShowcase setPage={setPage} />

      <AppointmentCTA setPage={setPage} />

      {/* Reviews Section */}
      <ReviewsSection />
    </div>
  );
}

// Small reusable coloured banner with a title used at the top of the inner
// pages (Doctor, Mission, Team, Tests). The title text is passed in each time.
function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ background: COLORS.heroBg, padding: `${SP[9]}px 24px`, textAlign: "center", position: "relative", overflow: "hidden" }}>
      <AccentGlow top="-40%" right="-5%" color={COLORS.accentLight} opacity={0.16} size={420} />
      <div style={{ position: "relative", maxWidth: "900px", margin: "0 auto" }}>
        <Reveal y={18}>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(26px, 4.6vw, 42px)", color: COLORS.white, marginBottom: subtitle ? "10px" : 0, letterSpacing: "-0.5px", lineHeight: 1.15 }}>
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal y={18} delay={80}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "rgba(255,255,255,0.82)", fontSize: "16px", fontWeight: 700 }}>{subtitle}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

// ====================== "DR. SANJAY KUMAR" PAGE ======================
// EDIT: the text on this page is written directly below. Change the wording
// between the tags. The doctor's photo path is in the <img ... src="..."> line.
function DoctorPage() {
  return (
    <div>
      <PageHero title="Redefining Neurological Care for a Healthier Tomorrow" subtitle="@PIN" />

      <section className="section-pad" style={{ padding: `${SP[8]}px 24px`, maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ display: "flex", gap: SP[6], alignItems: "flex-start", flexWrap: "wrap", justifyContent: "center" }}>
          <Reveal y={32}>
            <img
              src="/Image/drkumar.jpg"
              alt="Dr.Sanjay Kumar"
              style={{
                width: "360px",
                maxWidth: "100%",
                height: "360px",
                borderRadius: "20px",
                objectFit: "cover",
                objectPosition: "top",
                boxShadow: "0 16px 44px rgba(11,61,94,0.18)",
              }}
            />
          </Reveal>
          <Reveal delay={120} style={{ flex: "1 1 400px" }}>
            <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "22px", color: COLORS.accent, marginBottom: SP[2] }}>
              The Pulse of Compassion, The Mind of Medicine
            </h3>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15.5px", lineHeight: 1.85, color: COLORS.textLight, display: "flex", flexDirection: "column", gap: SP[2] }}>
              <p>
                At the foundation of our hospital is a vision of healing with humanity – a vision shaped by the remarkable journey of{" "}
                <strong>Dr. Sanjay Kumar</strong>, a pioneer in the field of neurology, a mentor to many, and above all, a compassionate physician.
              </p>
              <p>
                <strong>Dr. Sanjay Kumar, MBBS, MD (Medicine), DM (Neurology), MRCP (UK)</strong>, Fellowship of the Royal College of Physicians of London,
                currently serves as the <strong>Head of Neurology at PMCH</strong>, one of the most prestigious medical institutions in India. Over the years,
                he has emerged as a globally respected neurologist, having attended and spoken at numerous international medical conferences and forums. His
                expertise has reached across borders, and he has had the honour of consulting over one lakh patients worldwide.
              </p>
              <p>
                Despite such an accomplished career, what sets Dr. Kumar apart is not just his vast knowledge, but his deep empathy. For him, each patient is
                not a case; they are a life, a family, a story that deserves to be heard and respected.
              </p>
              <p>
                This hospital was born from his vision: not just to treat illness, but to heal with dignity, compassion, and cutting-edge care. Under his
                leadership, it stands as a place where science and soul go hand in hand.
              </p>
              <p>
                Dr. Sanjay Kumar's contributions to healthcare have been widely recognized, earning him appreciation and honors from many distinguished
                leaders, including a special recognition by the Honorable Chief Minister of Bihar, Shri Nitish Kumar, for his extraordinary service to the
                people of the state.
              </p>
              <p>
                Today, our hospital carries his legacy forward, offering 24/7 care, world-class facilities, and above all, a culture of empathy that Dr Kumar
                lives and breathes every day.
              </p>
              <p style={{ fontStyle: "italic", color: COLORS.primary, fontWeight: 600, marginTop: "8px", fontSize: "16px" }}>
                "Healing begins not with medicine, but with understanding."
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

// ====================== "MISSION & VISION" PAGE ======================
function MissionPage() {
  // EDIT: the two cards on the Mission & Vision page.
  //   icon  = imported icon name (Target, Eye, ...)
  //   title = the card heading
  //   body  = the paragraph
  const cards: Array<{ icon: LucideIcon; title: string; body: string }> = [
    {
      icon: Target,
      title: "Our Mission",
      body: "To deliver world-class neurological care in a compassionate and ethical environment using advanced diagnostics, technology, and evidence-based treatments, making high-quality healthcare accessible to every individual in Bihar and beyond.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      body: "To be the leading centre for neurological care in Eastern India, known for clinical excellence, innovation, and empathy, where every patient feels understood, valued, and well cared for.",
    },
  ];

  return (
    <div>
      <PageHero title="Welcome to Paramhans Institute of Neurology Hospital!" />

      <section
        className="section-pad"
        style={{
          padding: `${SP[8]}px 24px`,
          maxWidth: "960px",
          margin: "0 auto",
          display: "flex",
          gap: SP[6],
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <Reveal y={32}>
          <img
            src="/Image/hospital-building.jpg"
            alt="Paramhans Institute of Neurology building"
            style={{ width: "320px", maxWidth: "100%", borderRadius: "20px", boxShadow: "0 16px 44px rgba(11,61,94,0.14)", objectFit: "cover" }}
          />
        </Reveal>
        <div style={{ flex: "1 1 400px", display: "flex", flexDirection: "column", gap: SP[5] }}>
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={i * 120}>
                <div className="glass-card" style={{ borderRadius: "20px", padding: SP[4] }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: SP[2] }}>
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={24} color={COLORS.white} strokeWidth={2} />
                    </div>
                    <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "24px", color: COLORS.primary }}>{c.title}</div>
                  </div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15.5px", lineHeight: 1.8, color: COLORS.textLight }}>{c.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function TeamCard({ doc, delay }: { doc: (typeof teamMembers)[number]; delay: number }) {
  const [flipped, setFlipped] = useState(false);

  const faceBase: CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: "20px",
    overflow: "hidden",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    display: "flex",
    flexDirection: "column",
    background: COLORS.white,
    border: `1px solid ${COLORS.border}`,
    boxShadow: "0 8px 30px rgba(11, 61, 94, 0.10)",
  };

  const flipHint: CSSProperties = {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: "11px",
    fontWeight: 600,
    color: COLORS.textLight,
    letterSpacing: "0.3px",
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
  };

  return (
    <Reveal delay={delay}>
      <div
        onClick={() => setFlipped((f) => !f)}
        style={{ perspective: "1400px", height: "380px", cursor: "pointer" }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* FRONT: circular photo + name, centered */}
          <div style={{ ...faceBase, alignItems: "center", justifyContent: "center", textAlign: "center", padding: "28px 22px" }}>
            <div
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                overflow: "hidden",
                margin: "0 auto 18px",
                border: `3px solid ${COLORS.white}`,
                boxShadow: "0 8px 24px rgba(11,61,94,0.14)",
                background: COLORS.bg,
                flexShrink: 0,
              }}
            >
              {doc.img ? (
                <img
                  src={doc.img}
                  alt={doc.name}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", display: "block" }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: "48px",
                    color: COLORS.white,
                  }}
                >
                  {doc.name.charAt(0)}
                </div>
              )}
            </div>
            <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", color: COLORS.primary, marginBottom: doc.title ? "2px" : "8px" }}>
              {doc.name}
            </h3>
            {doc.title && (
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: COLORS.accent, marginBottom: "8px" }}>
                {doc.title}
              </div>
            )}
            <div style={{ ...flipHint, justifyContent: "center" }}>
              <RotateCcw size={12} /> Tap for details
            </div>
          </div>

          {/* BACK: full credentials, scrolls if long so nothing is cut */}
          <div
            style={{
              ...faceBase,
              transform: "rotateY(180deg)",
              background: "linear-gradient(160deg, #ffffff 0%, #eef5f9 100%)",
              padding: "22px 20px 18px",
            }}
          >
            <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "17px", color: COLORS.primary, marginBottom: doc.title ? "2px" : "10px", flexShrink: 0 }}>
              {doc.name}
            </h3>
            {doc.title && (
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", fontWeight: 600, color: COLORS.accent, marginBottom: "10px", flexShrink: 0 }}>
                {doc.title}
              </div>
            )}
            <div style={{ flex: 1, overflowY: "auto", paddingRight: "4px" }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", lineHeight: 1.65, color: COLORS.text, margin: 0 }}>
                {doc.quals}
              </p>
            </div>
            <div style={{ ...flipHint, marginTop: "12px", flexShrink: 0 }}>
              <RotateCcw size={12} /> Tap to flip back
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

// ====================== "OUR TEAM" PAGE ======================
// Shows every doctor as a flip card. To change who appears, edit the
// "teamMembers" list near the top of this file (not here).
function TeamPage() {
  return (
    <div>
      <PageHero title="The Team That Treats You Like Family" />

      <section className="section-pad" style={{ padding: `${SP[8]}px 24px`, maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
        <AccentGlow top="6%" left="-6%" color={COLORS.accent} opacity={0.06} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: SP[3], position: "relative" }}>
          {teamMembers.map((doc, i) => (
            <TeamCard key={i} doc={doc} delay={(i % 3) * 90} />
          ))}
        </div>
      </section>
    </div>
  );
}

// ====================== "ALL TESTS" PAGE ======================
// Shows every test as a card. To change the tests, edit the "diagnosticTests"
// list near the top of this file (not here).
function TestsPage() {
  return (
    <div>
      <PageHero title="Diagnostic Tests at Paramhans Institute" />

      <section className="section-pad" style={{ padding: `${SP[8]}px 24px`, maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
        <AccentGlow top="4%" right="-6%" color={COLORS.accent} opacity={0.06} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: SP[3], position: "relative" }}>
          {diagnosticTests.map((test, i) => (
            <Reveal key={i} delay={(i % 3) * 90}>
              <div
                className="glass-card"
                style={{ borderRadius: "20px", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}
              >
                {test.img && (
                  <div style={{ height: "180px", overflow: "hidden", background: `linear-gradient(135deg, ${COLORS.bg}, #dce6f0)` }}>
                    <img
                      src={test.img}
                      alt={test.name}
                      loading="lazy"
                      onLoad={(e) => ((e.target as HTMLImageElement).style.opacity = "1")}
                      style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0, transition: "opacity 0.4s ease" }}
                    />
                  </div>
                )}
                {!test.img && (
                  <div style={{ height: "180px", background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Stethoscope size={44} color="rgba(255,255,255,0.5)" />
                  </div>
                )}
                <div style={{ padding: SP[3] }}>
                  <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", color: COLORS.primary, marginBottom: "12px" }}>{test.name}</h3>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", lineHeight: 1.7, color: COLORS.textLight }}>{test.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

// ====================== "CAREERS" PAGE ======================
// EDIT: the jobs shown on the Careers page. Each job is one block between { and }.
//   team     = the small coloured label above the job title
//   title    = the job title
//   line     = one short sentence about the job
//   openings = how many posts, e.g. "6 openings". Leave as "" to hide it.
// To add a job, copy a whole block (from { to },) and edit it. To remove one,
// delete its block. The "Apply" link on each card opens an email with the job
// title already in the subject line.
const careerRoles = [
  { team: "Administration", title: "Hospital Manager", line: "Lead the hospital's day-to-day running.", openings: "" },
  { team: "Operation Theatre", title: "OT Incharge", line: "Run the operation theatre and its team.", openings: "" },
  { team: "Nursing", title: "Nursing Superintendent", line: "Lead nursing across the wards and ICU.", openings: "" },
  { team: "Nursing · ICU", title: "ICU Nursing Staff", line: "Brother and Sister. Round-the-clock ICU care.", openings: "6 openings" },
  { team: "Pharmacy", title: "Pharmacy Billing / Sales", line: "Handle pharmacy billing and sales.", openings: "" },
];

// EDIT: the walk-in interview details and where to send resumes.
const careerInfo = {
  dates: [
    { day: "Sunday", date: "6 Dec", year: "2026" },
    { day: "Sunday", date: "13 Dec", year: "2026" },
  ],
  time: "12–5 PM",
  timeNote: "Noon to 5 in the evening",
  heroLine: "Walk-in interviews: Sunday 6 and Sunday 13 December, 12\u00a0to\u00a05\u00a0PM.",
  venue: "B-18, Patrakar Nagar, near SBI Personalised Branch, Kankarbagh, Patna",
  email: "paramhansinstituteofneurology@gmail.com",
  phoneShown: "96932 12995",
  phoneDial: "+919693212995",
  mapsLink: "https://www.google.com/maps/place/?q=place_id:ChIJjTGCTABZ7TkRkKrPlJJXHvQ",
};

// Madhubani-style "tree of life" whose canopy is a brain, echoing the hospital
// seal. Used behind the Careers page opening screen, where it draws itself line
// by line as the visitor scrolls. `draw` goes from 0 (nothing) to 1 (finished).
function MadhubaniBrainTree({ draw, color }: { draw: number; color: string }) {
  const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const rays = (cx: number, cy: number, r1: number, r2: number) =>
    Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return `M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)}L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)}`;
    }).join("");
  const hatch = Array.from({ length: 8 }, (_, i) => {
    const y = 385 + i * 14;
    const w = 9 + i * 2.6;
    return `M${(300 - w).toFixed(1)} ${y}H${(300 + w).toFixed(1)}`;
  }).join("");
  const ground = Array.from({ length: 16 }, (_, i) => `M${150 + i * 20} 545l-7 10`).join("");
  const paths = [
    // brain canopy
    "M300 120C220 100 150 140 140 210C100 230 100 300 150 320C160 360 220 380 260 360C280 380 320 380 340 360C380 380 440 360 450 320C500 300 500 230 460 210C450 140 380 100 300 120Z",
    "M300 124C290 180 312 240 300 360",
    "M175 205C195 185 225 190 230 215C235 240 205 250 200 270",
    "M425 205C405 185 375 190 370 215C365 240 395 250 400 270",
    "M215 150C240 140 262 158 255 180C248 200 270 215 285 205",
    "M385 150C360 140 338 158 345 180C352 200 330 215 315 205",
    "M160 265C180 250 205 262 200 285C195 305 220 318 240 305",
    "M440 265C420 250 395 262 400 285C405 305 380 318 360 305",
    "M245 245C265 230 288 245 280 268C272 290 290 305 285 330",
    "M355 245C335 230 312 245 320 268C328 290 310 305 315 330",
    "M190 322C210 307 235 322 250 342",
    "M410 322C390 307 365 322 350 342",
    // trunk, branches, roots
    "M300 362C282 340 262 326 240 318",
    "M300 362C318 340 338 326 360 318",
    "M288 362C293 420 283 470 262 505",
    "M312 362C307 420 317 470 338 505",
    hatch,
    "M262 505C240 518 215 524 188 528",
    "M338 505C360 518 385 524 412 528",
    "M300 470C300 495 298 515 300 535",
    "M140 545H460",
    ground,
    // fish (Madhubani good-luck motif)
    "M78 510C92 495 120 495 136 510C120 525 92 525 78 510Z",
    "M136 510L151 499L148 510L151 521Z",
    circle(89, 508, 3),
    "M100 502Q105 510 100 518M110 500Q115 510 110 520M120 501Q125 510 120 519",
    "M522 510C508 495 480 495 464 510C480 525 508 525 522 510Z",
    "M464 510L449 499L452 510L449 521Z",
    circle(511, 508, 3),
    "M500 502Q495 510 500 518M490 500Q485 510 490 520M480 501Q475 510 480 519",
    // sun and birds
    circle(478, 96, 20),
    rays(478, 96, 27, 40),
    "M96 132q12-12 24 0q12-12 24 0",
    "M128 98q9-9 18 0q9-9 18 0",
  ];
  const n = paths.length;
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths.map((d, i) => {
        const local = Math.min(1, Math.max(0, (draw - (i / n) * 0.55) / 0.45));
        return <path key={i} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - local} />;
      })}
    </svg>
  );
}

// The Careers page itself. The first screen is a "scroll story": it stays in
// place while you scroll and swaps between three big lines, then the page
// carries on normally. You don't need to edit anything below this line; change
// the jobs and interview details in the two lists above.
function CareersPage() {
  const DARK = "#071E2E";
  const BTN = "#157A61"; // a slightly deeper green so white button text stays readable
  const FONT = "'Plus Jakarta Sans', sans-serif";
  const trackRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [navH, setNavH] = useState(144); // menu + red banner height
  const [menuH, setMenuH] = useState(100); // menu height only
  const reduced = prefersReducedMotion();

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const nav = document.getElementById("site-header") || document.querySelector("nav");
      const fee = document.getElementById("job-fee-notice");
      const menuHeight = nav ? nav.getBoundingClientRect().height : 0;
      const feeHeight = fee ? fee.getBoundingClientRect().height : 0;
      setMenuH(menuHeight);
      setNavH(menuHeight + feeHeight);
      const headerBottom = Math.max(0, (fee || nav)?.getBoundingClientRect().bottom ?? 0);
      const r = el.getBoundingClientRect();
      const stage = window.innerHeight - (menuHeight + feeHeight);
      const total = r.height - stage;
      setP(total > 0 ? Math.min(1, Math.max(0, (headerBottom - r.top) / total)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Works out how visible each line is for the current scroll position.
  const c = (x: number) => Math.min(1, Math.max(0, x));
  const seg = (a: number, b: number, cIn: number, d: number) => {
    const fadeIn = b <= a ? 1 : c((p - a) / (b - a));
    const fadeOut = d <= cIn ? 0 : c((p - cIn) / (d - cIn));
    return Math.min(fadeIn, 1 - fadeOut);
  };
  const m = reduced ? 0 : 1;
  const o3 = seg(0.64, 0.8, 1, 1);
  const layer: CSSProperties = {
    position: "absolute",
    inset: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  };
  const phrase1: CSSProperties = { ...layer, opacity: seg(0, 0, 0.2, 0.32), transform: `translateY(${-60 * c((p - 0.2) / 0.12) * m}px) scale(${1 - 0.08 * c(p / 0.32) * m})` };
  const phrase2: CSSProperties = { ...layer, opacity: seg(0.3, 0.42, 0.58, 0.68), transform: `translateY(${(40 * (1 - c((p - 0.3) / 0.12)) - 40 * c((p - 0.58) / 0.1)) * m}px)` };
  const phrase3: CSSProperties = { ...layer, opacity: o3, transform: `translateY(${40 * (1 - c((p - 0.64) / 0.16)) * m}px)`, pointerEvents: o3 > 0.5 ? "auto" : "none" };

  const bigHead: CSSProperties = { fontFamily: FONT, fontSize: "clamp(52px, 9vw, 128px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1.02, color: COLORS.white, margin: 0 };
  const heroSub: CSSProperties = { fontFamily: FONT, fontSize: "clamp(18px, 2vw, 23px)", lineHeight: 1.45, fontWeight: 500, color: "rgba(255,255,255,0.72)", maxWidth: "720px", margin: `${SP[3]}px 0 0` };
  const hindiLine: CSSProperties = { fontFamily: "'Tiro Devanagari Hindi', serif", fontSize: "clamp(22px, 2.8vw, 36px)", lineHeight: 1.4, color: COLORS.gold, margin: `${SP[2]}px 0 0` };
  const band = <div aria-hidden style={{ height: "56px", background: DARK, backgroundImage: MADHUBANI_BAND, backgroundRepeat: "repeat-x", backgroundSize: "140px 56px", backgroundPosition: "center" }} />;
  const treeDraw = reduced ? 1 : c(p / 0.6);
  const eyebrow = (color: string): CSSProperties => ({ fontFamily: FONT, fontSize: "18px", fontWeight: 700, color });
  const sectionHead: CSSProperties = { fontFamily: FONT, fontSize: "clamp(36px, 5.5vw, 62px)", fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.05, color: COLORS.primary, margin: `${SP[1]}px 0 0` };
  const pill = (bg: string): CSSProperties => ({ background: bg, color: COLORS.white, textDecoration: "none", fontFamily: FONT, fontSize: "16px", fontWeight: 700, padding: "14px 28px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "8px" });
  const grid = (min: number): CSSProperties => ({ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))`, gap: "20px", marginTop: SP[7] });
  // Scrolls to a section of this page without changing the web address.
  const jumpTo = (id: string) => (e: { preventDefault: () => void }) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };
  const mailFor = (subject: string) => `mailto:${careerInfo.email}?subject=${encodeURIComponent(subject)}`;
  const teamColors = [COLORS.primary, COLORS.danger, COLORS.accent, COLORS.accent, "#7A5E14"];

  return (
    <div style={{ fontFamily: FONT }}>
      <JobFeeNotice top={menuH} />

      {/* ===== SCROLL STORY (first screen) ===== */}
      <section ref={trackRef} style={{ position: "relative", height: "320vh", background: DARK }}>
        <div style={{ position: "sticky", top: navH, height: `calc(100vh - ${navH}px)`, minHeight: "480px", overflow: "hidden" }}>
          <div aria-hidden className="careers-hero-tree">
            <MadhubaniBrainTree draw={treeDraw} color={COLORS.gold} />
          </div>
          <div className="careers-hero-layer" style={phrase1}>
            <div style={eyebrow(COLORS.gold)}>Careers at Paramhans Institute of Neurology</div>
            <h1 style={{ ...bigHead, marginTop: SP[2] }}>
              Care is
              <br />a calling.
            </h1>
            <div style={hindiLine}>सेवा ही हमारा संकल्प</div>
          </div>

          <div className="careers-hero-layer" style={phrase2}>
            <h2 style={bigHead}>
              Answer it
              <br />
              in Patna.
            </h2>
            <div style={hindiLine}>पटना में, अपनों के लिए</div>
            <p style={heroSub}>Join the team behind round-the-clock neurology, trauma and emergency care in Kankarbagh.</p>
          </div>

          <div className="careers-hero-layer" style={phrase3}>
            <div style={{ background: COLORS.danger, color: COLORS.white, fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "8px 16px", borderRadius: "999px" }}>
              Urgently required
            </div>
            <h2 style={{ ...bigHead, marginTop: SP[3] }}>We're hiring.</h2>
            <div style={hindiLine}>हमारी टीम से जुड़ें</div>
            <p style={heroSub}>{careerInfo.heroLine}</p>
            <div className="careers-hero-actions" style={{ marginTop: SP[4], display: "flex", flexWrap: "wrap", gap: "16px 28px", alignItems: "center" }}>
              <a href="/careers" onClick={jumpTo("careers-roles")} className="btn-press" style={pill(BTN)}>
                See open roles
              </a>
              <a href="/careers" onClick={jumpTo("careers-walkin")} style={{ color: COLORS.gold, textDecoration: "none", fontSize: "16px", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "6px" }}>
                Interview details <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: SP[4], display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", color: "rgba(255,255,255,0.55)", fontSize: "13px", fontWeight: 600, opacity: 1 - c(p / 0.1) }}>
            Scroll
            <ChevronDown size={20} />
          </div>
        </div>
      </section>

      {band}

      {/* ===== OPEN ROLES ===== */}
      <section id="careers-roles" className="section-pad" style={{ background: COLORS.bg, padding: `${SP[12]}px 24px`, scrollMarginTop: navH }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <Reveal>
            <div style={eyebrow(COLORS.accent)}>Open roles</div>
            <h2 style={sectionHead}>Five roles. One team.</h2>
            <p style={{ fontSize: "20px", lineHeight: 1.5, color: COLORS.textLight, margin: `${SP[2]}px 0 0`, maxWidth: "640px" }}>Only experienced candidates. Salary is negotiable.</p>
          </Reveal>
          <div style={grid(300)}>
            {careerRoles.map((role, i) => (
              <Reveal key={role.title} delay={(i % 3) * 90} style={{ display: "flex", flexDirection: "column" }}>
                <article className="lift" style={{ flex: 1, background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: "28px", padding: "36px 32px 30px", display: "flex", flexDirection: "column", gap: "12px", minHeight: "280px" }}>
                  <div style={{ fontSize: "12.5px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: teamColors[i % teamColors.length] }}>{role.team}</div>
                  <h3 style={{ margin: 0, fontSize: "27px", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.15, color: COLORS.text }}>{role.title}</h3>
                  <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.55, color: COLORS.textLight }}>{role.line}</p>
                  <div style={{ flexGrow: 1 }} />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "12.5px", fontWeight: 700, color: COLORS.text, background: COLORS.bg, padding: "6px 12px", borderRadius: "999px" }}>Experienced</span>
                      {role.openings && (
                        <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#7A5E14", background: "#FBF4E2", padding: "6px 12px", borderRadius: "999px" }}>{role.openings}</span>
                      )}
                    </div>
                    <a href={mailFor(`Application: ${role.title}`)} style={{ color: BTN, textDecoration: "none", fontSize: "16px", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      Apply <ArrowRight size={16} />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY WORK HERE ===== */}
      <section className="section-pad" style={{ background: COLORS.white, padding: `${SP[12]}px 24px` }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <Reveal>
            <div style={eyebrow(COLORS.accent)}>Why Paramhans</div>
            <h2 style={sectionHead}>Work where it matters most.</h2>
          </Reveal>
          {/* EDIT: the four "Why Paramhans" tiles. big = the large number or word,
              title = the bold line, body = the short description. */}
          <div style={grid(440)}>
            {[
              { big: "6", title: "Specialities under one roof.", body: "Neurology, trauma surgery, joint replacement, emergency care, diagnostics and rehabilitation, side by side in one hospital." },
              { big: String(diagnosticTests.length), title: "Diagnostic services in-house.", body: "EEG, nerve conduction studies, CT scan, sleep studies, echo and a fully automated lab, so patients get answers fast." },
              { big: "24/7", title: "A hospital that never closes.", body: "Emergency and ICU care round the clock, every day of the year." },
              { big: "62", title: "Beds, and room to grow.", body: "Centrally air-conditioned beds across ICU, emergency, OPD, general wards and deluxe rooms." },
            ].map((t, i) => (
              <Reveal key={t.title} delay={(i % 2) * 100}>
                <div style={{ background: COLORS.bg, borderRadius: "28px", padding: "40px 36px", height: "100%", boxSizing: "border-box" }}>
                  <div style={{ fontSize: "62px", fontWeight: 700, letterSpacing: "-0.045em", lineHeight: 1, color: COLORS.primary }}>{t.big}</div>
                  <h3 style={{ margin: `${SP[3]}px 0 ${SP[1]}px`, fontSize: "23px", fontWeight: 700, letterSpacing: "-0.015em", color: COLORS.text }}>{t.title}</h3>
                  <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.6, color: COLORS.textLight }}>{t.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {band}

      {/* ===== WALK-IN INTERVIEW ===== */}
      <section id="careers-walkin" className="section-pad" style={{ background: DARK, color: COLORS.white, padding: `${SP[12] + SP[3]}px 24px`, scrollMarginTop: navH }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <Reveal>
            <div style={eyebrow(COLORS.gold)}>Walk-in interview</div>
            <h2 style={{ ...sectionHead, color: COLORS.white, fontSize: "clamp(44px, 7vw, 92px)", letterSpacing: "-0.04em" }}>
              Walk in.
              <br />
              We'll be ready.
            </h2>
          </Reveal>
          <div style={grid(240)}>
            {[
              ...careerInfo.dates.map((d) => ({ top: d.day, big: d.date, bottom: d.year })),
              { top: "Both days", big: careerInfo.time, bottom: careerInfo.timeNote },
            ].map((t, i) => (
              <Reveal key={t.big} delay={i * 100}>
                <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "28px", padding: "34px 30px" }}>
                  <div style={{ fontSize: "16px", fontWeight: 600, color: "rgba(255,255,255,0.62)" }}>{t.top}</div>
                  <div style={{ marginTop: SP[1], fontSize: "clamp(48px, 6vw, 62px)", fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1, color: COLORS.white }}>{t.big}</div>
                  <div style={{ marginTop: "10px", fontSize: "16px", color: "rgba(255,255,255,0.62)" }}>{t.bottom}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div style={{ marginTop: SP[5], paddingTop: SP[4], borderTop: "1px solid rgba(255,255,255,0.14)", display: "flex", flexWrap: "wrap", gap: SP[3], alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", maxWidth: "680px" }}>
                <MapPin size={26} color={COLORS.gold} style={{ flexShrink: 0, marginTop: "2px" }} />
                <div style={{ fontSize: "20px", fontWeight: 500, lineHeight: 1.45 }}>{careerInfo.venue}</div>
              </div>
              <a href={careerInfo.mapsLink} target="_blank" rel="noreferrer" className="btn-press" style={{ color: COLORS.white, textDecoration: "none", fontSize: "16px", fontWeight: 700, padding: "13px 26px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.4)", display: "inline-flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap" }}>
                Get directions <ArrowRight size={17} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {band}

      {/* ===== HOW TO APPLY ===== */}
      <section className="section-pad" style={{ background: COLORS.bg, padding: `${SP[12]}px 24px` }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <Reveal>
            <div style={{ textAlign: "center" }}>
              <h2 style={sectionHead}>Two ways to apply.</h2>
              <p style={{ fontSize: "20px", lineHeight: 1.5, color: COLORS.textLight, margin: `${SP[2]}px auto 0`, maxWidth: "600px" }}>Send your resume today, or come straight to the walk-in interview.</p>
            </div>
          </Reveal>
          <div style={grid(320)}>
            {[
              { Icon: Mail, title: "Email your resume", detail: careerInfo.email, href: mailFor("Job application"), cta: "Send resume" },
              { Icon: Phone, title: "Call us", detail: careerInfo.phoneShown, href: `tel:${careerInfo.phoneDial}`, cta: "Call now" },
            ].map((w, i) => {
              const { Icon } = w;
              return (
                <Reveal key={w.title} delay={i * 100}>
                  <div style={{ background: COLORS.white, border: `1px solid ${COLORS.border}`, borderRadius: "28px", padding: "44px 40px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px", height: "100%", boxSizing: "border-box" }}>
                    <div style={{ width: "56px", height: "56px", borderRadius: "16px", background: "rgba(26,138,110,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={27} color={COLORS.accent} />
                    </div>
                    <h3 style={{ margin: `${SP[1]}px 0 0`, fontSize: "27px", fontWeight: 700, letterSpacing: "-0.02em", color: COLORS.text }}>{w.title}</h3>
                    <p style={{ margin: 0, fontSize: "17px", lineHeight: 1.5, color: COLORS.textLight, wordBreak: "break-all" }}>{w.detail}</p>
                    <a href={w.href} className="btn-press" style={{ ...pill(BTN), marginTop: SP[1] }}>
                      {w.cta}
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

// ====================== CHATBOT QUESTIONS & ANSWERS ======================
// EDIT: This is everything the pop-up chat assistant says. It comes in two
// languages: English ("en") and Hindi ("hi"). Each question the visitor can tap
// is one block with:
//   icon     = the small picture (an imported icon name, e.g. Calendar, MapPin)
//   question = the button text the visitor sees
//   answer   = the reply. Use \n to start a new line inside an answer.
// To change wording, edit the text between the quotes. If you add a question to
// English, add the matching one to Hindi too so both languages stay in step.
// Phone numbers and the address appear inside some answers here as well.

type FAQOption = { icon: LucideIcon; question: string; answer: string };
type FAQLang = { greeting: string; language: string; options: FAQOption[] };

const chatbotFAQ: { en: FAQLang; hi: FAQLang } = {
  // ----- ENGLISH -----
  en: {
    greeting: "Hello! How can I help you today?",
    language: "English",
    options: [
      {
        icon: Calendar,
        question: "Book an Appointment",
        answer: "To book an appointment, please call us directly:\n+91 9304508599\n0612-2666667\n\nOur team will help you schedule your visit.",
      },
      {
        icon: MapPin,
        question: "Hospital Location",
        answer: "We are located at:\nB 18, Besides State Bank of India (Personalised Branch), Near Kendriya Vidyalaya, Kankarbagh, Patna, BR 800020\n\nOpen 24/7",
      },
      {
        icon: Stethoscope,
        question: "What tests are available?",
        answer: "We offer: EEG, NCS, CT Scan, Echocardiography, Polysomnography, Urodynamics, MSK Ultrasound, Holter Monitoring, Vertigo Testing, Autonomic Function Test, and a Fully Automated Biochemistry Lab.\n\nCall us for test pricing: +91 9304508599",
      },
      {
        icon: UserRound,
        question: "About Dr. Sanjay Kumar",
        answer: "Dr. Sanjay Kumar is the Founder & Director.\nQualifications: MBBS, MD (Medicine), DM (Neurology), MRCP (UK), FRCP London.\nHe is the Head of Neurology at PMCH and has consulted over 1 Lakh patients worldwide.",
      },
      {
        icon: CreditCard,
        question: "Payment Information",
        answer: "Important: Please make all payments ONLY at the hospital counter with a receipt.\n\nNo phone or web payments are accepted. Do not pay through any online link or phone call.",
      },
      {
        icon: FileText,
        question: "File a Complaint",
        answer: "We're sorry to hear about your experience. Please send your complaint to:\n\ninfo@pinpat.in\n\nOur team will respond within 24-48 hours.",
      },
      {
        icon: Clock,
        question: "OPD Timings",
        answer: "Our hospital is open 24/7 for emergencies.\n\nFor OPD appointments, please call:\n+91 9304508599\n0612-2666667",
      },
    ],
  },
  // ----- HINDI (हिंदी) -----
  hi: {
    greeting: "नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?",
    language: "हिंदी",
    options: [
      {
        icon: Calendar,
        question: "अपॉइंटमेंट बुक करें",
        answer: "अपॉइंटमेंट बुक करने के लिए, कृपया हमें सीधे कॉल करें:\n+91 9304508599\n0612-2666667\n\nहमारी टीम आपकी विजिट शेड्यूल करने में मदद करेगी।",
      },
      {
        icon: MapPin,
        question: "अस्पताल का पता",
        answer: "हमारा पता:\nB 18, भारतीय स्टेट बैंक (पर्सनलाइज्ड ब्रांच) के बगल में, केंद्रीय विद्यालय के पास, कंकड़बाग, पटना, बिहार 800020\n\n24/7 खुला है",
      },
      {
        icon: Stethoscope,
        question: "कौन-कौन से टेस्ट उपलब्ध हैं?",
        answer: "हम ये टेस्ट करते हैं: EEG, NCS, CT Scan, इकोकार्डियोग्राफी, पॉलीसोम्नोग्राफी, यूरोडायनामिक्स, MSK अल्ट्रासाउंड, होल्टर मॉनिटरिंग, वर्टिगो टेस्टिंग, ऑटोनोमिक फंक्शन टेस्ट, और बायोकेमिस्ट्री लैब।\n\nटेस्ट की कीमत के लिए कॉल करें: +91 9304508599",
      },
      {
        icon: UserRound,
        question: "डॉ. संजय कुमार के बारे में",
        answer: "डॉ. संजय कुमार संस्थापक और निदेशक हैं।\nयोग्यता: MBBS, MD (मेडिसिन), DM (न्यूरोलॉजी), MRCP (UK), FRCP लंदन।\nवे PMCH में न्यूरोलॉजी विभाग के प्रमुख हैं और दुनिया भर में 1 लाख से अधिक मरीजों को परामर्श दे चुके हैं।",
      },
      {
        icon: CreditCard,
        question: "भुगतान जानकारी",
        answer: "महत्वपूर्ण: कृपया सभी भुगतान केवल अस्पताल काउंटर पर रसीद के साथ करें।\n\nकोई फोन या वेब भुगतान स्वीकार नहीं किया जाता। किसी भी ऑनलाइन लिंक या फोन कॉल से भुगतान न करें।",
      },
      {
        icon: FileText,
        question: "शिकायत दर्ज करें",
        answer: "आपकी समस्या के लिए हमें खेद है। कृपया अपनी शिकायत भेजें:\n\ninfo@pinpat.in\n\nहमारी टीम 24-48 घंटे में जवाब देगी।",
      },
      {
        icon: Clock,
        question: "OPD समय",
        answer: "हमारा अस्पताल इमरजेंसी के लिए 24/7 खुला है।\n\nOPD अपॉइंटमेंट के लिए कॉल करें:\n+91 9304508599\n0612-2666667",
      },
    ],
  },
};

// The floating chat button (bottom-right) and its pop-up window. The words it
// shows come from "chatbotFAQ" above - edit them there, not here.
function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [messages, setMessages] = useState<Array<{ from: string; text: string }>>([]);
  const [started, setStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const faq = chatbotFAQ[lang];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const startChat = (selectedLang: "en" | "hi") => {
    setLang(selectedLang);
    setStarted(true);
    setMessages([{ from: "bot", text: chatbotFAQ[selectedLang].greeting }]);
  };

  const handleOption = (option: FAQOption) => {
    setMessages((prev) => [...prev, { from: "user", text: option.question }, { from: "bot", text: option.answer }]);
  };

  const resetChat = () => {
    setStarted(false);
    setMessages([]);
  };

  return (
    <>
      {/* Floating Button */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 8px 24px rgba(11,61,94,0.35)",
          zIndex: 1000,
          transition: "transform 0.2s",
          transform: isOpen ? "scale(0.9)" : "scale(1)",
        }}
      >
        {isOpen ? <X size={26} color="white" /> : <MessageCircle size={28} color="white" />}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "96px",
            right: "24px",
            width: "clamp(300px, 90vw, 380px)",
            height: "500px",
            borderRadius: "18px",
            overflow: "hidden",
            boxShadow: "0 16px 50px rgba(11,61,94,0.28)",
            zIndex: 1000,
            display: "flex",
            flexDirection: "column",
            background: COLORS.white,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          {/* Header */}
          <div
            style={{
              background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
              padding: "16px 20px",
              color: COLORS.white,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "16px" }}>Paramhans Institute</div>
              <div style={{ fontSize: "12px", opacity: 0.8, marginTop: "2px" }}>
                {started ? (lang === "en" ? "We typically reply instantly" : "हम तुरंत जवाब देते हैं") : "Choose your language"}
              </div>
            </div>
            {started && (
              <div
                onClick={resetChat}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "11px",
                  background: "rgba(255,255,255,0.2)",
                  padding: "5px 11px",
                  borderRadius: "12px",
                  cursor: "pointer",
                }}
              >
                <RotateCcw size={12} /> {lang === "en" ? "Restart" : "पुनः शुरू"}
              </div>
            )}
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", background: "#f8f9fb" }}>
            {!started ? (
              <div style={{ textAlign: "center", marginTop: "40px" }}>
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "18px",
                    margin: "0 auto 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
                  }}
                >
                  <Building2 size={32} color={COLORS.white} />
                </div>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "18px", color: COLORS.primary, marginBottom: "8px" }}>Welcome / स्वागत है</div>
                <div style={{ fontSize: "13px", color: COLORS.textLight, marginBottom: "24px" }}>Please choose your language / अपनी भाषा चुनें</div>
                <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                  <button
                    onClick={() => startChat("en")}
                    className="btn-press"
                    style={{
                      padding: "12px 28px",
                      borderRadius: "10px",
                      border: `2px solid ${COLORS.primary}`,
                      background: COLORS.white,
                      color: COLORS.primary,
                      fontWeight: 700,
                      fontSize: "15px",
                      cursor: "pointer",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    English
                  </button>
                  <button
                    onClick={() => startChat("hi")}
                    className="btn-press"
                    style={{
                      padding: "12px 28px",
                      borderRadius: "10px",
                      border: `2px solid ${COLORS.accent}`,
                      background: COLORS.white,
                      color: COLORS.accent,
                      fontWeight: 700,
                      fontSize: "15px",
                      cursor: "pointer",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}
                  >
                    हिंदी
                  </button>
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg, i) => (
                  <div key={i} style={{ alignSelf: msg.from === "user" ? "flex-end" : "flex-start", maxWidth: "85%" }}>
                    <div
                      style={{
                        background: msg.from === "user" ? `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryLight})` : COLORS.white,
                        color: msg.from === "user" ? COLORS.white : COLORS.text,
                        padding: "12px 16px",
                        borderRadius: msg.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                        fontSize: "13px",
                        lineHeight: 1.6,
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        whiteSpace: "pre-line",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {messages.length <= 1 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" }}>
                    {faq.options.map((opt, i) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={i}
                          onClick={() => handleOption(opt)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            background: COLORS.white,
                            border: `1px solid ${COLORS.border}`,
                            borderRadius: "12px",
                            padding: "11px 14px",
                            fontSize: "13px",
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            color: COLORS.primary,
                            cursor: "pointer",
                            textAlign: "left",
                            fontWeight: 500,
                            transition: "all 0.15s",
                            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = COLORS.accent;
                            e.currentTarget.style.background = "#f0faf7";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = COLORS.border;
                            e.currentTarget.style.background = COLORS.white;
                          }}
                        >
                          <Icon size={17} color={COLORS.accent} style={{ flexShrink: 0 }} />
                          {opt.question}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <button
                    onClick={() => setMessages([{ from: "bot", text: faq.greeting }])}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      background: COLORS.white,
                      border: `2px solid ${COLORS.accent}`,
                      borderRadius: "12px",
                      padding: "12px 16px",
                      fontSize: "13px",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      color: COLORS.accent,
                      cursor: "pointer",
                      textAlign: "center",
                      fontWeight: 700,
                      marginTop: "4px",
                    }}
                  >
                    <MessageCircle size={16} /> {lang === "en" ? "More Questions?" : "और सवाल पूछें?"}
                  </button>
                )}

                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Footer */}
          <div style={{ padding: "12px 16px", borderTop: `1px solid ${COLORS.border}`, background: COLORS.white, display: "flex", gap: "8px", justifyContent: "center" }}>
            <a
              href="tel:+919304508599"
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                padding: "10px",
                borderRadius: "10px",
                background: COLORS.accent,
                color: COLORS.white,
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              <Phone size={15} /> {lang === "en" ? "Call Now" : "कॉल करें"}
            </a>
            <a
              href="mailto:info@pinpat.in"
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                padding: "10px",
                borderRadius: "10px",
                background: COLORS.primary,
                color: COLORS.white,
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              <Mail size={15} /> {lang === "en" ? "Email Us" : "ईमेल करें"}
            </a>
          </div>
        </div>
      )}
    </>
  );
}

// ====================== MAIN APP ======================

// ====================== MAIN APP (puts everything together) ======================
// This is the "control room". It remembers which page is showing and assembles
// the bars, the current page, the footer and the chatbot. Most edits do NOT
// happen here - change content in the sections above instead.
export default function App() {
  // Which page is currently shown ("home", "doctor", "mission", "team", "tests", "careers").
  // Each page has its own web address, e.g. pinpat.in/careers or pinpat.in/team,
  // so links can be shared and the browser's Back button works. (This needs the
  // small public/404.html file and the script at the top of public/index.html.)
  // Older links like pinpat.in/#team still work and are tidied to pinpat.in/team.
  const PAGES = ["home", "doctor", "mission", "team", "tests", "careers"];
  const pageFromAddress = () => {
    const path = window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
    if (PAGES.includes(path)) return path;
    const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
    if (PAGES.includes(hash)) return hash;
    return "home";
  };
  const [page, setPage] = useState(pageFromAddress);
  const firstAddressUpdate = useRef(true);

  // Keep the address bar in step with the page. Leave as is.
  useEffect(() => {
    const target = page === "home" ? "/" : `/${page}`;
    const current = window.location.pathname + window.location.hash;
    if (current !== target) {
      if (firstAddressUpdate.current) window.history.replaceState(null, "", target);
      else window.history.pushState(null, "", target);
    }
    firstAddressUpdate.current = false;
  }, [page]);

  // When someone presses Back/Forward or edits the address, show that page.
  useEffect(() => {
    const onNav = () => setPage(pageFromAddress());
    window.addEventListener("popstate", onNav);
    window.addEventListener("hashchange", onNav);
    return () => {
      window.removeEventListener("popstate", onNav);
      window.removeEventListener("hashchange", onNav);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Loads the website fonts. Leave as is.
  useEffect(() => {
    const fontLink = document.createElement("link");
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Tiro+Devanagari+Hindi&display=swap";
    fontLink.rel = "stylesheet";
    document.head.appendChild(fontLink);
  }, []);

  // Jump back to the top whenever the page changes. Leave as is.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  // Picks which page to show. The word in quotes ("home", "team", ...) is the
  // page id used by the menu links above.
  const renderPage = () => {
    switch (page) {
      case "home":
        return <HomePage setPage={setPage} />;
      case "doctor":
        return <DoctorPage />;
      case "mission":
        return <MissionPage />;
      case "team":
        return <TeamPage />;
      case "tests":
        return <TestsPage />;
      case "careers":
        return <CareersPage />;
      default:
        return <HomePage setPage={setPage} />;
    }
  };

  // The overall page layout, top to bottom. To remove a bar (for example the
  // gold announcement), delete its line here.
  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <GlobalStyles />
      {/* The gold announcement bar and the menu stay pinned at the top of every page */}
      <div id="site-header" style={{ position: "sticky", top: 0, zIndex: 100 }}>
        <AnnouncementBar />
        <NavBar currentPage={page} setPage={setPage} />
      </div>
      <main>{renderPage()}</main>
      <Footer setPage={setPage} />
      <ChatBot />
    </div>
  );
}