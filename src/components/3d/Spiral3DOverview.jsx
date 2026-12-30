import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  AlertTriangle,
  Fingerprint,
  Cpu,
  ShieldCheck,
  Scan,
  Sparkles,
  ArrowRight,
  Shield,
  Layers,
  ChevronLeft,
  ChevronRight,
  Compass,
} from "lucide-react";

const SPIRAL_CARDS = [
  {
    num: "01",
    tag: "THREAT_MATRIX // 01",
    title: "The Resume Inflation Crisis",
    headline: "Over 70% of candidate profiles contain unverified claims",
    desc: "In an ATS ecosystem flooded with AI-written resumes and keyword stuffing, hiring managers waste hundreds of engineering hours interviewing phantom talent. VeriProof replaces blind trust with mathematical verification.",
    icon: AlertTriangle,
    accentColor: "#ef4444",
    stat: "73%",
    statLabel: "Claim Distortion Rate",
    badge: "CRITICAL_FRICTION",
  },
  {
    num: "02",
    tag: "PROVENANCE // 02",
    title: "Cryptographic Commit Verification",
    headline: "Direct binding of Git tree SHA-256 signatures to candidate identity",
    desc: "We analyze multi-branch commit histories, contributor timelines, and repository authorship signatures. Cloned repos, sudden third-party code drops, and purchased portfolios are instantly unmasked.",
    icon: Fingerprint,
    accentColor: "#06b6d4",
    stat: "4.2M+",
    statLabel: "Commits Verified",
    badge: "SHA-256 ANCHOR",
  },
  {
    num: "03",
    tag: "AST_ENGINE // 03",
    title: "Neural Architecture Scanning",
    headline: "Abstract Syntax Tree & cyclomatic complexity depth analysis",
    desc: "Our neural parser evaluates code structure, cohesion, separation of concerns, and dependency graph health—benchmarking candidate technical competency against verified senior engineering benchmarks.",
    icon: Cpu,
    accentColor: "#3b82f6",
    stat: "99.4%",
    statLabel: "Cohesion Accuracy",
    badge: "AST COMPILATION",
  },
  {
    num: "04",
    tag: "PRIVACY_LEDGER // 04",
    title: "Zero-Knowledge Proof Ledger",
    headline: "Verify enterprise engineering mastery without exposing private IP",
    desc: "Developers prove authentic contribution to mission-critical systems without exposing proprietary company codebases, credentials, or trade secrets to prospective employers.",
    icon: ShieldCheck,
    accentColor: "#10b981",
    stat: "< 50ms",
    statLabel: "ZK Hash Latency",
    badge: "ZERO_KNOWLEDGE",
  },
  {
    num: "05",
    tag: "DECISION_MATRIX // 05",
    title: "Deterministic ATS Verdicts",
    headline: "Instant talent rank ordering derived from code execution",
    desc: "Recruiters and hiring managers receive automated, objective candidate scorecards based on verified proof rather than keyword-stuffed PDFs, reducing hiring cycle duration by 80%.",
    icon: Scan,
    accentColor: "#8b5cf6",
    stat: "80%",
    statLabel: "Hiring Cycle Saved",
    badge: "AUTOMATED_TRIAGE",
  },
  {
    num: "06",
    tag: "IMMUTABLE_PASSPORT // 06",
    title: "Universal Engineering Credential",
    headline: "Cryptographically anchored digital legacy ready for top engineering teams",
    desc: "Anchor your verified skills, projects, and codebase achievements to an immutable verification ledger that engineering managers and top recruiters can inspect with zero friction.",
    icon: Sparkles,
    accentColor: "#06b6d4",
    stat: "100%",
    statLabel: "Tamper-Proof Guarantee",
    badge: "UNIVERSAL_PASSPORT",
    action: {
      label: "INITIALIZE_SEQUENCE",
      to: "/register",
    },
  },
];

const CARD_COUNT = SPIRAL_CARDS.length;
const STEP_ANGLE = 360 / CARD_COUNT; // 60 degrees between arms

export default function Spiral3DOverview() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [scrollPos, setScrollPos] = useState(0);
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== "undefined" ? window.innerWidth : 1440,
    height: typeof window !== "undefined" ? window.innerHeight : 900,
  }));

  // Responsive viewport tracking for 1920x1080, 1366x768, and narrow screens
  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isNarrow = viewport.width < 768;
  const isCompactHeight = viewport.height < 820;
  const radius = viewport.width < 1024 ? 320 : isCompactHeight ? 350 : 410;
  const pitchStep = isCompactHeight ? 40 : 56;
  const cardScale = isCompactHeight ? 0.88 : 1;

  // Track vertical scroll progress inside this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth out scroll with spring physics
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.7,
  });

  // Rotate cylinder through 300 degrees across scroll (cards 1 -> 6)
  const rotationY = useTransform(smoothProgress, [0, 1], [0, -(CARD_COUNT - 1) * STEP_ANGLE]);
  // Pitch helix vertically to keep current active card centered in the stage
  const translateY = useTransform(
    smoothProgress,
    [0, 1],
    [((CARD_COUNT - 1) * pitchStep) / 2, -(((CARD_COUNT - 1) * pitchStep) / 2)]
  );

  // Update active step indicator and smooth relative progress based on scroll
  useEffect(() => {
    return smoothProgress.on("change", (latest) => {
      const clamped = Math.min(1, Math.max(0, latest));
      setScrollPos(clamped * (CARD_COUNT - 1));
      const step = Math.min(
        CARD_COUNT - 1,
        Math.max(0, Math.round(clamped * (CARD_COUNT - 1)))
      );
      setActiveStep(step);
    });
  }, [smoothProgress]);

  // Jump to specific card by scrolling container (compatible with Lenis)
  const scrollToStep = (index) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const containerTop = rect.top + scrollTop;
    const totalScrollableHeight = rect.height - window.innerHeight;
    const targetScroll = containerTop + (index / (CARD_COUNT - 1)) * totalScrollableHeight;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetScroll);
    } else {
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  if (shouldReduceMotion || isNarrow) {
    // Accessible & mobile fallback: Clean vertical list of cards
    return (
      <section className="relative py-16 px-4 sm:px-6 border-t border-[var(--color-border)] bg-[var(--color-bg,#05070d)] text-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[var(--color-accent)] font-bold">
                SPIRAL_3D_INSPECTION // PROTOCOL_OVERVIEW
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white leading-tight">
              Six Pillars of <span className="text-[var(--color-accent)] not-italic">Cryptographic Truth.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {SPIRAL_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  className="relative rounded-2xl p-6 border border-slate-800/80 bg-slate-900/80 dark:bg-slate-950/90 overflow-hidden space-y-3"
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${card.accentColor}, transparent)`,
                    }}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center border"
                        style={{
                          borderColor: `${card.accentColor}55`,
                          backgroundColor: `${card.accentColor}15`,
                          color: card.accentColor,
                        }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-400 font-semibold">
                        {card.tag}
                      </span>
                    </div>
                    <span
                      className="font-mono text-[9px] px-2 py-0.5 rounded tracking-widest uppercase font-bold border shrink-0"
                      style={{
                        borderColor: `${card.accentColor}40`,
                        color: card.accentColor,
                      }}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-tight text-white leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-300/90 leading-snug">
                    {card.headline}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">{card.desc}</p>
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <div>
                      <div
                        className="text-lg font-black font-mono leading-none"
                        style={{ color: card.accentColor }}
                      >
                        {card.stat}
                      </div>
                      <div className="text-[9px] font-mono uppercase tracking-widest text-slate-500 mt-1">
                        {card.statLabel}
                      </div>
                    </div>
                    {card.action ? (
                      <Link
                        to={card.action.to}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-accent)] text-slate-950 font-mono text-[10px] font-black uppercase tracking-wider"
                      >
                        <span>{card.action.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                        STAGE_{card.num} →
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[450vh] bg-[var(--color-bg,#05070d)] select-none"
    >
      {/* ── Sticky Viewport (100vh) ── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-6 px-4 sm:px-8">
        {/* Subtle atmospheric gradient auras */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(6,182,212,0.08),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.05),transparent_60%)]" />

        {/* ── Top HUD Header (Isolated above 3D stage) ── */}
        <div className="relative z-30 shrink-0 max-w-7xl mx-auto w-full flex items-center justify-between pointer-events-auto pb-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-ping" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[var(--color-accent)] font-bold">
                SPIRAL_3D_INSPECTION // PROTOCOL_OVERVIEW
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white leading-tight">
              Six Pillars of <span className="text-[var(--color-accent)] not-italic">Cryptographic Truth.</span>
            </h2>
          </div>

          {/* Quick Step Indicator Badge */}
          <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-lg bg-slate-900/80 border border-slate-800 backdrop-blur-md">
            <Compass className="w-4 h-4 text-[var(--color-accent)] animate-spin-slow" />
            <span className="font-mono text-xs uppercase tracking-widest text-slate-300">
              PILLAR <strong className="text-white font-bold">{activeStep + 1}</strong> / {CARD_COUNT}
            </span>
          </div>
        </div>

        {/* ── Central 3D Perspective Stage (strictly contained below header) ── */}
        <div
          className="relative z-10 flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden pointer-events-none"
          style={{
            perspective: "1200px",
            perspectiveOrigin: "50% 50%",
          }}
        >
          {/* Central Rotating Spiral Core (Preserve-3D) */}
          <motion.div
            className="relative w-0 h-0 flex items-center justify-center pointer-events-auto"
            style={{
              transformStyle: "preserve-3d",
              rotateY: rotationY,
              y: translateY,
            }}
          >
            {SPIRAL_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const angle = idx * STEP_ANGLE; // 0, 60, 120, 180, 240, 300
              const verticalPitch = (idx - (CARD_COUNT - 1) / 2) * pitchStep;
              const dist = Math.abs(idx - scrollPos);
              const isBackFacing = dist * STEP_ANGLE >= 88;
              const cardOpacity = isBackFacing
                ? 0
                : Math.max(0.18, 1 - dist * 0.65);

              return (
                <div
                  key={idx}
                  className="absolute flex items-center justify-center pointer-events-auto cursor-pointer"
                  style={{
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: `rotateY(${angle}deg) translateZ(${radius}px) translateY(${verticalPitch}px) scale(${cardScale})`,
                    width: "clamp(290px, 28vw, 410px)",
                    marginLeft: "calc(clamp(290px, 28vw, 410px) / -2)",
                    opacity: cardOpacity,
                    pointerEvents: isBackFacing ? "none" : "auto",
                    transition: "opacity 0.2s ease-out",
                  }}
                  onClick={() => scrollToStep(idx)}
                >
                  {/* Card Container with 3D Depth Styling */}
                  <motion.div
                    className={`group relative w-full rounded-2xl p-5 sm:p-6 border backdrop-blur-xl transition-all duration-300 overflow-hidden ${
                      activeStep === idx
                        ? "border-[var(--color-accent)] shadow-[0_0_40px_rgba(6,182,212,0.25)] bg-slate-900/95 dark:bg-slate-950/95"
                        : "border-slate-800/80 bg-slate-900/75 dark:bg-slate-950/80 hover:border-slate-600/80"
                    }`}
                    whileHover={activeStep === idx ? { scale: 1.02 } : undefined}
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    {/* Glowing Accent Top Bar */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px]"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${card.accentColor}, transparent)`,
                      }}
                    />

                    {/* Card Top Meta */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center border transition-colors"
                          style={{
                            borderColor: `${card.accentColor}55`,
                            backgroundColor: `${card.accentColor}15`,
                            color: card.accentColor,
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-400 font-semibold">
                          {card.tag}
                        </span>
                      </div>
                      <span
                        className="font-mono text-[9px] px-2 py-0.5 rounded tracking-widest uppercase font-bold border"
                        style={{
                          borderColor: `${card.accentColor}40`,
                          color: card.accentColor,
                        }}
                      >
                        {card.badge}
                      </span>
                    </div>

                    {/* Card Title & Headline */}
                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white mb-2 leading-tight group-hover:text-[var(--color-accent)] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs font-semibold text-cyan-300/90 mb-3 leading-snug">
                      {card.headline}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed font-sans mb-5 font-normal line-clamp-4">
                      {card.desc}
                    </p>

                    {/* Footer Stat / Interactive Trigger */}
                    <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                      <div>
                        <div
                          className="text-lg sm:text-xl font-black font-mono leading-none"
                          style={{ color: card.accentColor }}
                        >
                          {card.stat}
                        </div>
                        <div className="text-[9px] font-mono uppercase tracking-widest text-slate-500 mt-1">
                          {card.statLabel}
                        </div>
                      </div>

                      {card.action ? (
                        <Link
                          to={card.action.to}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-accent)] text-slate-950 font-mono text-[10px] font-black uppercase tracking-wider hover:opacity-90 transition-opacity"
                        >
                          <span>{card.action.label}</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      ) : (
                        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 group-hover:text-cyan-400 transition-colors">
                          STAGE_{card.num} →
                        </span>
                      )}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* ── Bottom HUD: Interactive Navigation Pills & Controls ── */}
        <div className="relative z-20 max-w-4xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-auto">
          {/* Step Selector Pills */}
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-900/85 border border-slate-800/80 backdrop-blur-md">
            {SPIRAL_CARDS.map((card, i) => (
              <button
                key={i}
                onClick={() => scrollToStep(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  activeStep === i
                    ? "bg-[var(--color-accent)] text-slate-950 shadow-md scale-105"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <span>{card.num}</span>
                <span className="hidden md:inline text-[10px] uppercase font-medium opacity-80">
                  {card.title.split(" ")[0]}
                </span>
              </button>
            ))}
          </div>

          {/* Scroll / Navigation Instructions */}
          <div className="flex items-center gap-3 text-xs font-mono text-slate-400">
            <button
              onClick={() => scrollToStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
              className="p-2 rounded-lg border border-slate-800 hover:border-slate-700 disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-slate-300"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="tracking-widest uppercase text-[10px]">
              SCROLL TO REVOLVE SPIRAL
            </span>
            <button
              onClick={() => scrollToStep(Math.min(CARD_COUNT - 1, activeStep + 1))}
              disabled={activeStep === CARD_COUNT - 1}
              className="p-2 rounded-lg border border-slate-800 hover:border-slate-700 disabled:opacity-30 disabled:pointer-events-none cursor-pointer text-slate-300"
              aria-label="Next card"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

