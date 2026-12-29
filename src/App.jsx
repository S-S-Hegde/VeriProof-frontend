import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import React, { useState, Suspense, lazy, useEffect, useCallback } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { getStoredUser } from "./utils/authStorage";
import { ThemeProvider } from "./context/ThemeContext";
import { SkillTreeProvider } from "./context/SkillTreeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import IntroScreen from "./components/IntroScreen";
import OutroScreen from "./components/OutroScreen";
import ArchiveBackground from "./components/ArchiveBackground";
import CursorTracker from "./components/CursorTracker";
import PageTransition from "./components/PageTransition";
import ScrollToTop from "./components/ScrollToTop";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import ErrorBoundary from "./components/common/ErrorBoundary";
import lazyRetry from "./utils/lazyRetry";

gsap.registerPlugin(ScrollTrigger);

// Lazy load heavy page components with error recovery retry wrapper
const UserAuthentication = lazyRetry(() => import("./pages/UserAuthentication"));
const InitializeProfile = lazyRetry(() => import("./pages/InitializeProfile"));
const AuthCallback = lazyRetry(() => import("./pages/AuthCallback"));
const PasswordRecovery = lazyRetry(() => import("./pages/PasswordRecovery"));
const PassphraseReset = lazyRetry(() => import("./pages/ResetPassword"));
const RoleBasedRouter = lazyRetry(() => import("./pages/RoleBasedRouter"));
const CandidateEvidenceSubmit = lazyRetry(
  () => import("./pages/CandidateEvidenceSubmit"),
);
const ArtifactInspector = lazyRetry(() => import("./pages/ArtifactInspector"));
const InvestigatorSearchHub = lazyRetry(
  () => import("./pages/InvestigatorSearchHub"),
);
const CandidateSkillAnalytics = lazyRetry(
  () => import("./pages/CandidateSkillAnalytics"),
);
const SystemConfiguration = lazyRetry(() => import("./pages/Settings"));
const RecruiterSettings = lazyRetry(() => import("./pages/RecruiterSettings"));
const HomePage = lazyRetry(() => import("./pages/HomePage"));
const LandingPage = lazyRetry(() => import("./pages/LandingPage"));
const BulkScreening = lazyRetry(() => import("./pages/BulkScreening"));
const JobRolesManager = lazyRetry(() => import("./pages/JobRolesManager"));
const JobLeaderboard = lazyRetry(() => import("./pages/JobLeaderboard"));

const TermsPage = lazyRetry(() => import("./pages/TermsPage"));
const SupportPage = lazyRetry(() => import("./pages/SupportPage"));
const RoadmapPage = lazyRetry(() => import("./pages/RoadmapPage"));
const AboutPage = lazyRetry(() => import("./pages/AboutPage"));
const ContactPage = lazyRetry(() => import("./pages/ContactPage"));

const CandidateHub = lazyRetry(() => import("./pages/StudentDashboard"));
const InvestigatorHub = lazyRetry(() => import("./pages/InvestigatorHub"));
const Exams = lazyRetry(() => import("./pages/Exams"));
const SkillTreePage = lazyRetry(() => import("./pages/SkillTreePage"));
const ResumeUploadPage = lazyRetry(() => import("./pages/ResumeUploadPage"));
const ProjectArchivePage = lazyRetry(() => import("./pages/ProjectArchivePage"));
const CertificationsPage = lazyRetry(() => import("./pages/CertificationsPage"));

const CandidateVerificationRequests = lazyRetry(
  () => import("./pages/VerificationRequests"),
);
const VerdictsPage = lazyRetry(() => import("./pages/VerdictsPage"));
const VerificationPanelPage = lazyRetry(() => import("./pages/VerificationPanel"));

// Smart router for /settings based on role
const SettingsRouter = () => {
  const { user } = useAuth();
  return user?.role === "recruiter" ? (
    <RecruiterSettings />
  ) : (
    <SystemConfiguration />
  );
};

// Premium Forensic Loading Screen with Glowing Halo Effect
const LoadingScreen = () => {
  return (
    <div className="flex min-h-[65vh] w-full items-center justify-center bg-[var(--color-bg,#0a0e1a)] select-none">
      <div className="flex flex-col items-center gap-7">
        <div className="relative w-16 h-16 flex items-center justify-center">
          {/* Glowing Halo Aura */}
          <div className="halo-aura" />
          {/* Outer Orbit Ring */}
          <div className="halo-ring-outer" />
          {/* Inner Spinning Ring */}
          <div className="halo-ring-inner" />
          {/* Central Core Pulse */}
          <div className="w-3 h-3 rounded-full bg-[var(--color-accent,#6b8aff)] shadow-[0_0_12px_var(--color-accent,#6b8aff)] animate-ping opacity-75" />
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <p className="vp-label-accent tracking-[0.25em] font-mono text-xs uppercase animate-pulse">
            Initializing_Protocol...
          </p>
          <span className="text-[10px] font-mono tracking-widest text-[var(--color-muted)] opacity-60 uppercase">
            VeriProof OS // Node Synchronization
          </span>
        </div>
      </div>
    </div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence
      mode="popLayout"
      onExitComplete={() => {
        if (window.__lenis) {
          window.__lenis.scrollTo(0, { immediate: true });
          window.__lenis.resize();
        } else {
          window.scrollTo(0, 0);
        }
      }}
    >
      <Routes location={location} key={location.pathname}>
        {/* Public Access Domain */}
        <Route
          path="/"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <LandingPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/home"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <HomePage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <AboutPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/contact"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <ContactPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/support"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <SupportPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/terms"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <TermsPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/status"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <RoadmapPage />
              </PageTransition>
            </Suspense>
          }
        />

        {/* Authentication Domain */}
        <Route
          path="/login"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <UserAuthentication />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/register"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <InitializeProfile />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/auth-callback"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <AuthCallback />
            </Suspense>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <PasswordRecovery />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/reset-password"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <PassphraseReset />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/reset-password/:resettoken"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <PassphraseReset />
              </PageTransition>
            </Suspense>
          }
        />

        {/* Core Router */}
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <RoleBasedRouter />
              </PageTransition>
            </Suspense>
          }
        />

        {/* Candidate Domain */}
        <Route
          path="/student-dashboard"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <RoleBasedRouter allowedRoles={["student"]}>
                <PageTransition>
                  <CandidateHub />
                </PageTransition>
              </RoleBasedRouter>
            </Suspense>
          }
        />
        <Route
          path="/resume-upload"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <RoleBasedRouter allowedRoles={["student"]}>
                <PageTransition>
                  <ResumeUploadPage />
                </PageTransition>
              </RoleBasedRouter>
            </Suspense>
          }
        />
        <Route
          path="/add-project"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <CandidateEvidenceSubmit />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/analytics"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <CandidateSkillAnalytics />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/skill-tree"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <SkillTreePage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/project-archive"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <RoleBasedRouter allowedRoles={["student"]}>
                <PageTransition>
                  <ProjectArchivePage />
                </PageTransition>
              </RoleBasedRouter>
            </Suspense>
          }
        />
        <Route
          path="/certifications"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <RoleBasedRouter allowedRoles={["student", "recruiter"]}>
                <PageTransition>
                  <CertificationsPage />
                </PageTransition>
              </RoleBasedRouter>
            </Suspense>
          }
        />
        <Route
          path="/exams"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <Exams />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/verification-requests"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <CandidateVerificationRequests />
              </PageTransition>
            </Suspense>
          }
        />

        {/* Investigator Domain */}
        <Route
          path="/recruiter-dashboard"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <InvestigatorHub />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/discover"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <InvestigatorSearchHub />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/bulk-screening"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <BulkScreening />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/recruiter-jobs"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <JobRolesManager />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/leaderboard/:jobId"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <JobLeaderboard />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/verdicts"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <VerdictsPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/verification-panel/:candidateId"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <VerificationPanelPage />
              </PageTransition>
            </Suspense>
          }
        />

        {/* Core Shared Domain */}
        <Route
          path="/project/:id"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <ArtifactInspector />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/settings"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <SettingsRouter />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/recruiter-settings"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <RecruiterSettings />
              </PageTransition>
            </Suspense>
          }
        />

        {/* Informational & Resource Pages */}
        <Route
          path="/about"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <AboutPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/support"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <SupportPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/terms"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <TermsPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/contact"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <ContactPage />
              </PageTransition>
            </Suspense>
          }
        />
        <Route
          path="/roadmap"
          element={
            <Suspense fallback={<LoadingScreen />}>
              <PageTransition>
                <RoadmapPage />
              </PageTransition>
            </Suspense>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

// Isolated Scroll Progress Bar (prevents root component re-rendering on scroll)
const ScrollProgressBar = React.memo(() => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 35,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[9999] origin-left pointer-events-none"
      style={{
        scaleX,
        willChange: "transform",
        background:
          "linear-gradient(90deg, var(--color-accent), color-mix(in srgb, var(--color-accent) 60%, white))",
        boxShadow: "0 0 12px var(--vp-glow)",
      }}
    />
  );
});

// ─── Cinematic Intro Session Guard ──────────────────────────────────────────
// Strictly enforce intro to play at most ONCE per browser session across all routes.
const SESSION_INTRO_KEY = "vp-session-intro-seen";
let sessionIntroAlreadyRan = false;

const isIntroAlreadySeen = () => {
  if (sessionIntroAlreadyRan) return true;
  try {
    return sessionStorage.getItem(SESSION_INTRO_KEY) === "true";
  } catch {
    return false;
  }
};

const markIntroAsSeen = () => {
  sessionIntroAlreadyRan = true;
  try {
    sessionStorage.setItem(SESSION_INTRO_KEY, "true");
  } catch {}
};

const AppContent = () => {
  const { user, isExiting, setIsExiting, logout } = useAuth();

  // Show cinematic intro strictly once per session, only on the initial landing root ('/').
  // If the user lands on any other route or has already seen it, intro is permanently suppressed for the session.
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === "undefined") return false;
    if (isIntroAlreadySeen()) return false;

    const path = window.location.pathname;

    const isAuthRoute =
      path === "/login" ||
      path === "/register" ||
      path.startsWith("/auth") ||
      path === "/forgot-password" ||
      path.startsWith("/reset-password");

    if (isAuthRoute || path !== "/") {
      markIntroAsSeen();
      return false;
    }

    // First visit to root in this session: mark seen immediately to prevent any re-trigger
    markIntroAsSeen();
    return true;
  });

  const [isAppVisible, setIsAppVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    if (isIntroAlreadySeen()) return true;
    const path = window.location.pathname;
    return path !== "/";
  });

  const handleIntroComplete = () => {
    markIntroAsSeen();
    setShowIntro(false);
    setIsAppVisible(true);
  };

  const handleOutroComplete = useCallback(() => {
    logout();
    setIsExiting(false);
    window.location.href = "/login";
  }, [logout, setIsExiting]);

  useEffect(() => {
    window.history.scrollRestoration = "manual";

    // Enforce Lenis smooth scrolling across the entire website
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
      infinite: false,
      autoResize: true,
    });

    window.__lenis = lenis;

    // Synchronize Lenis scroll position with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Handle dynamic DOM resize events to keep Lenis boundaries in sync
    const resizeObserver = new ResizeObserver(() => {
      lenis.resize();
    });
    if (document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      resizeObserver.disconnect();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <CursorTracker />
      <ScrollProgressBar />

      <AnimatePresence>
        {showIntro && (
          <IntroScreen key="cinematic-intro" onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isExiting && (
          <OutroScreen key="system-outro" onComplete={handleOutroComplete} />
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-gradient-to-br from-slate-100 via-white to-cyan-50 text-slate-900 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
        <ArchiveBackground />

        <div
          className={`relative z-10 flex flex-col flex-grow min-h-screen font-sans transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isAppVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <Navbar />
          <main className="flex-grow flex flex-col w-full mx-auto pb-6 px-2 sm:px-4 lg:px-6 relative z-10">
            <ErrorBoundary>
              {isAppVisible && <AnimatedRoutes />}
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
};

const App = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <SkillTreeProvider>
            <AppContent />
          </SkillTreeProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
