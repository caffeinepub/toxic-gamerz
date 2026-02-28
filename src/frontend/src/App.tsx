import { Toaster } from "@/components/ui/sonner";
import {
  CheckCircle2,
  ChevronRight,
  Circle,
  Flame,
  Instagram,
  Menu,
  MessageSquare,
  Target,
  Trophy,
  Twitter,
  Volume2,
  VolumeX,
  X,
  Youtube,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useGetStats, useSubmitContact } from "./hooks/useQueries";

// ──────────────────────────────────────────────
// PARTICLE SYSTEM
// ──────────────────────────────────────────────
interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 8,
    size: 1 + Math.random() * 3,
  }));
}

const PARTICLES = generateParticles(30);

// ──────────────────────────────────────────────
// LOADING SCREEN
// ──────────────────────────────────────────────
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"loading" | "fading">("loading");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("fading"), 2600);
    const t2 = setTimeout(() => onComplete(), 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background: "#000",
        transition: "opacity 0.6s ease",
        opacity: phase === "fading" ? 0 : 1,
        pointerEvents: phase === "fading" ? "none" : "auto",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(57,255,20,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Center content */}
      <div className="relative flex flex-col items-center gap-8 px-8">
        {/* Skull icon placeholder */}
        <div className="relative">
          <div
            style={{
              width: 80,
              height: 80,
              border: "2px solid #39ff14",
              clipPath:
                "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 20px #39ff14, 0 0 40px #00cc10",
              background: "rgba(57,255,20,0.05)",
            }}
          >
            <Zap
              size={32}
              color="#39ff14"
              style={{ filter: "drop-shadow(0 0 8px #39ff14)" }}
            />
          </div>
        </div>

        <div className="text-center">
          <p
            className="font-display text-xs tracking-[0.4em] mb-3"
            style={{ color: "rgba(57,255,20,0.6)" }}
          >
            INITIALIZING
          </p>
          <h1
            className="font-display text-3xl md:text-5xl mb-2"
            style={{
              color: "#39ff14",
              textShadow: "0 0 10px #39ff14, 0 0 30px #00cc10",
              letterSpacing: "0.15em",
            }}
          >
            TOXIC GAMERZ
          </h1>
          <p
            className="font-display text-sm tracking-[0.3em]"
            style={{ color: "#39ff14" }}
          >
            ENTERING TOXIC ZONE
            <span className="loading-cursor" />
          </p>
        </div>

        {/* Progress bar */}
        <div
          className="relative w-64 md:w-96"
          style={{
            height: 3,
            background: "rgba(57,255,20,0.1)",
            border: "1px solid rgba(57,255,20,0.2)",
          }}
        >
          <div
            className="absolute top-0 left-0 h-full animate-[loading-progress_2.2s_ease-out_forwards]"
            style={{
              background: "#39ff14",
              boxShadow: "0 0 8px #39ff14, 0 0 16px #00cc10",
            }}
          />
        </div>

        <p
          className="font-body text-xs tracking-widest animate-pulse"
          style={{ color: "rgba(57,255,20,0.4)" }}
        >
          LOADING ASSETS...
        </p>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// CUSTOM CURSOR
// ──────────────────────────────────────────────
function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const trailPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const isTouchDevice = "ontouchstart" in window;
    if (isTouchDevice) return;

    const el = cursorRef.current;
    const trail = trailRef.current;
    if (!el || !trail) return;

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };

    const animTrail = () => {
      if (trail) {
        trailPosRef.current.x +=
          (posRef.current.x - trailPosRef.current.x) * 0.15;
        trailPosRef.current.y +=
          (posRef.current.y - trailPosRef.current.y) * 0.15;
        trail.style.left = `${trailPosRef.current.x}px`;
        trail.style.top = `${trailPosRef.current.y}px`;
      }
      rafRef.current = requestAnimationFrame(animTrail);
    };

    rafRef.current = requestAnimationFrame(animTrail);
    window.addEventListener("mousemove", onMove);
    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      {/* Main dot */}
      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          width: 8,
          height: 8,
          background: "#39ff14",
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 9998,
          boxShadow: "0 0 8px #39ff14, 0 0 16px #39ff14",
          transition: "width 0.1s, height 0.1s",
        }}
      />
      {/* Trail ring */}
      <div
        ref={trailRef}
        style={{
          position: "fixed",
          width: 24,
          height: 24,
          border: "1px solid rgba(57,255,20,0.5)",
          borderRadius: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 9997,
          boxShadow: "0 0 6px rgba(57,255,20,0.3)",
        }}
      />
    </>
  );
}

// ──────────────────────────────────────────────
// NAVIGATION
// ──────────────────────────────────────────────
const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#videos", label: "Videos" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      audio.play().catch(() => {});
      setMusicPlaying(true);
    }
  }, [musicPlaying]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <audio ref={audioRef} loop muted={false}>
        {/* No src — silently does nothing */}
      </audio>

      <nav
        className="fixed top-0 left-0 right-0 z-[100]"
        style={{
          background: scrolled ? "rgba(5, 8, 5, 0.95)" : "rgba(5, 8, 5, 0.7)",
          backdropFilter: "blur(20px)",
          borderBottom: scrolled
            ? "1px solid rgba(57,255,20,0.2)"
            : "1px solid transparent",
          transition: "all 0.3s ease",
          boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.5)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              type="button"
              onClick={() => handleNavClick("#home")}
              className="font-display text-xl font-black tracking-widest bg-transparent border-0 cursor-pointer"
              style={{
                color: "#39ff14",
                textShadow: "0 0 8px #39ff14, 0 0 20px #00cc10",
                letterSpacing: "0.12em",
              }}
            >
              ☠ TOXIC GAMERZ
            </button>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-body text-sm font-semibold tracking-widest transition-all duration-200 hover:text-neon"
                  style={{
                    color: "rgba(180, 220, 180, 0.8)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#39ff14";
                    (e.target as HTMLElement).style.textShadow =
                      "0 0 8px #39ff14";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color =
                      "rgba(180, 220, 180, 0.8)";
                    (e.target as HTMLElement).style.textShadow = "none";
                  }}
                >
                  {link.label}
                </a>
              ))}

              {/* Music toggle */}
              <button
                type="button"
                onClick={toggleMusic}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-wider transition-all duration-200"
                style={{
                  border: "1px solid rgba(57,255,20,0.3)",
                  color: musicPlaying ? "#39ff14" : "rgba(57,255,20,0.5)",
                  background: musicPlaying
                    ? "rgba(57,255,20,0.1)"
                    : "transparent",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "#39ff14";
                  el.style.boxShadow = "0 0 8px rgba(57,255,20,0.4)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(57,255,20,0.3)";
                  el.style.boxShadow = "none";
                }}
                title={musicPlaying ? "Pause music" : "Play music"}
              >
                {musicPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>{musicPlaying ? "ON" : "OFF"}</span>
              </button>
            </div>

            {/* Mobile hamburger */}
            <div className="md:hidden flex items-center gap-3">
              <button
                type="button"
                onClick={toggleMusic}
                style={{
                  color: musicPlaying ? "#39ff14" : "rgba(57,255,20,0.5)",
                }}
              >
                {musicPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                style={{ color: "#39ff14" }}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="mobile-menu md:hidden">
            <div className="px-4 py-4 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-display text-sm tracking-[0.2em] py-2 border-b"
                  style={{
                    color: "#39ff14",
                    borderColor: "rgba(57,255,20,0.1)",
                  }}
                >
                  <ChevronRight size={14} className="inline mr-2" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

// ──────────────────────────────────────────────
// HERO SECTION
// ──────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg"
    >
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,10,0,0.7) 50%, rgba(5,8,5,0.95) 100%)",
        }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern" />

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
      </div>

      {/* Glowing ground line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #39ff14, transparent)",
          boxShadow: "0 0 20px #39ff14",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
        {/* Logo image */}
        <div className="mb-6 animate-[fade-in-up_0.8s_ease-out_0.2s_both]">
          <img
            src="/assets/generated/toxic-gamerz-logo.dim_800x300.png"
            alt="TOXIC GAMERZ"
            className="max-w-[480px] w-full"
            style={{
              filter: "drop-shadow(0 0 20px rgba(57,255,20,0.6))",
            }}
          />
        </div>

        {/* Tagline */}
        <h1
          className="font-display text-4xl md:text-6xl lg:text-7xl mb-4 animate-[fade-in-up_0.8s_ease-out_0.4s_both]"
          style={{
            color: "#39ff14",
            textShadow: "0 0 10px #39ff14, 0 0 30px #39ff14, 0 0 60px #00cc10",
            letterSpacing: "0.08em",
          }}
        >
          Enter the Toxic Zone
        </h1>

        {/* Subtext */}
        <p
          className="font-body text-sm md:text-base lg:text-lg max-w-2xl mb-10 animate-[fade-in-up_0.8s_ease-out_0.6s_both]"
          style={{
            color: "rgba(180, 240, 180, 0.8)",
            letterSpacing: "0.05em",
            lineHeight: "1.8",
          }}
        >
          Epic Headshots&nbsp;|&nbsp;Minecraft Builds&nbsp;|&nbsp;1v4
          Clutches&nbsp;|&nbsp;Insane Gaming Moments
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 animate-[fade-in-up_0.8s_ease-out_0.8s_both]">
          <a
            href="https://www.youtube.com/@TOXICGAMERZ"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-filled inline-flex items-center gap-2"
          >
            <Flame size={16} />
            Watch Latest Video
          </a>
          <a
            href="https://www.youtube.com/@TOXICGAMERZ?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-primary inline-flex items-center gap-2"
          >
            <Target size={16} />
            Join the Squad
          </a>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
          style={{ color: "rgba(57,255,20,0.4)" }}
        >
          <div
            style={{
              width: 1,
              height: 40,
              background:
                "linear-gradient(180deg, rgba(57,255,20,0.6), transparent)",
              margin: "0 auto",
            }}
          />
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// ABOUT SECTION
// ──────────────────────────────────────────────
function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll(".fade-up");
            let i = 0;
            for (const el of els) {
              setTimeout(() => el.classList.add("visible"), i * 150);
              i++;
            }
          }
        }
      },
      { threshold: 0.2 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "#050805" }}
    >
      <div className="absolute inset-0 grid-pattern" />

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-64 h-64 opacity-10"
        style={{
          background:
            "radial-gradient(circle, rgba(57,255,20,0.5) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="fade-up text-center mb-16">
          <p
            className="font-display text-xs tracking-[0.4em] mb-3"
            style={{ color: "rgba(57,255,20,0.5)" }}
          >
            {"// WHO WE ARE"}
          </p>
          <h2
            className="font-display text-3xl md:text-5xl"
            style={{
              color: "#39ff14",
              textShadow: "0 0 8px #39ff14, 0 0 20px #00cc10",
            }}
          >
            About Toxic Gamerz
          </h2>
          <div className="section-divider mt-4 max-w-xs mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile image */}
          <div className="fade-up flex justify-center">
            <div className="relative corner-decorator">
              <div
                className="relative overflow-hidden"
                style={{
                  border: "2px solid #39ff14",
                  boxShadow:
                    "0 0 20px rgba(57,255,20,0.4), 0 0 40px rgba(0,204,16,0.2)",
                }}
              >
                <img
                  src="/assets/generated/toxic-gamer-profile.dim_400x400.png"
                  alt="Toxic Gamerz profile"
                  className="w-64 md:w-80 lg:w-96 aspect-square object-cover"
                  style={{ filter: "saturate(1.1) contrast(1.05)" }}
                />
                {/* Scan line overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.04) 3px, rgba(0,0,0,0.04) 4px)",
                  }}
                />
              </div>
              {/* LIVE badge */}
              <div
                className="absolute top-3 right-3 font-display text-xs tracking-[0.2em] px-2 py-1"
                style={{
                  background: "#39ff14",
                  color: "#000",
                  fontWeight: 900,
                }}
              >
                ● ACTIVE
              </div>
            </div>
          </div>

          {/* Bio text */}
          <div className="fade-up flex flex-col gap-6">
            <div>
              <p
                className="font-display text-xs tracking-[0.4em] mb-2"
                style={{ color: "rgba(57,255,20,0.5)" }}
              >
                {"// CHANNEL BIO"}
              </p>
              <h3
                className="font-display text-2xl md:text-3xl mb-4"
                style={{ color: "#fff", letterSpacing: "0.06em" }}
              >
                Where Gaming Meets{" "}
                <span className="neon-text-sm">Dominance</span>
              </h3>
              <p
                className="font-body text-base leading-relaxed"
                style={{ color: "rgba(180, 220, 180, 0.85)" }}
              >
                Welcome to TOXIC GAMERZ – where gaming meets dominance. From
                insane Minecraft builds to deadly 1v4 clutches, this channel is
                all about skill, strategy, and savage gameplay. Whether you're
                here for the headshots, the clutch moments, or the epic builds —
                you've found your tribe.
              </p>
            </div>

            {/* Stat badges */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: "👥", value: "100K+", label: "Subscribers" },
                { icon: "🎬", value: "500+", label: "Videos" },
                { icon: "👁", value: "1M+", label: "Total Views" },
              ].map((stat) => (
                <div key={stat.label} className="stat-badge">
                  <span className="text-lg mr-2">{stat.icon}</span>
                  <span
                    className="font-display text-sm"
                    style={{
                      color: "#39ff14",
                      textShadow: "0 0 6px #39ff14",
                    }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="font-body text-xs ml-1.5"
                    style={{ color: "rgba(180,220,180,0.6)" }}
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="https://www.youtube.com/@TOXICGAMERZ"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon-primary inline-flex items-center gap-2 w-fit"
            >
              <Youtube size={16} />
              Visit Channel
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// VIDEO CATEGORIES
// ──────────────────────────────────────────────
const VIDEO_CATEGORIES = [
  {
    id: "minecraft",
    label: "Minecraft Adventures",
    videos: [
      {
        id: "dQw4w9WgXcQ",
        title: "INSANE Sky Island Build — World's Best!",
        desc: "Epic skyblock build challenge",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "Surviving 100 Days Hardcore Mode",
        desc: "Ultimate survival challenge",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "5000 Block TNT Explosion 💥",
        desc: "Massive destruction experiment",
      },
    ],
  },
  {
    id: "freefire",
    label: "Free Fire Headshots",
    videos: [
      {
        id: "dQw4w9WgXcQ",
        title: "50 Headshots in One Game 🎯",
        desc: "Insane accuracy showcase",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "1v4 Squad WIPE — Clutch of the Year",
        desc: "Unbelievable clutch moment",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "Sniper Only Challenge — Ranked Win",
        desc: "Sniper domination gameplay",
      },
    ],
  },
  {
    id: "challenges",
    label: "Challenge Videos",
    videos: [
      {
        id: "dQw4w9WgXcQ",
        title: "No Weapons Challenge 😱 Fists Only Win!",
        desc: "Bare hands victory",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "Blindfolded Booyah Challenge",
        desc: "Playing blindfolded and winning",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "24 Hour Gaming Marathon — I Did It!",
        desc: "Epic marathon gaming session",
      },
    ],
  },
  {
    id: "shorts",
    label: "Shorts & Edits",
    videos: [
      {
        id: "dQw4w9WgXcQ",
        title: "Best Clutch Moments of 2024 🏆",
        desc: "Top moments compilation",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "When Luck Is On Your Side 🍀",
        desc: "Insane lucky moments",
      },
      {
        id: "dQw4w9WgXcQ",
        title: "Toxic Gamerz Highlights — Season 3",
        desc: "Season 3 best plays",
      },
    ],
  },
];

function VideosSection() {
  const [activeTab, setActiveTab] = useState("minecraft");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll(".fade-up");
            let i = 0;
            for (const el of els) {
              setTimeout(() => el.classList.add("visible"), i * 100);
              i++;
            }
          }
        }
      },
      { threshold: 0.15 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const activeCategory = VIDEO_CATEGORIES.find((c) => c.id === activeTab)!;

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "#030603" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(57,255,20,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="fade-up text-center mb-12">
          <p
            className="font-display text-xs tracking-[0.4em] mb-3"
            style={{ color: "rgba(57,255,20,0.5)" }}
          >
            {"// CONTENT LIBRARY"}
          </p>
          <h2
            className="font-display text-3xl md:text-5xl"
            style={{
              color: "#39ff14",
              textShadow: "0 0 8px #39ff14, 0 0 20px #00cc10",
            }}
          >
            Latest Videos
          </h2>
          <div className="section-divider mt-4 max-w-xs mx-auto" />
        </div>

        {/* Category tabs */}
        <div className="fade-up flex flex-wrap justify-center gap-2 mb-10">
          {VIDEO_CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className="font-display text-xs tracking-[0.12em] px-4 py-2.5 transition-all duration-200"
              style={{
                background:
                  activeTab === cat.id ? "rgba(57,255,20,0.15)" : "transparent",
                border:
                  activeTab === cat.id
                    ? "1px solid #39ff14"
                    : "1px solid rgba(57,255,20,0.2)",
                color:
                  activeTab === cat.id ? "#39ff14" : "rgba(180,220,180,0.6)",
                boxShadow:
                  activeTab === cat.id
                    ? "0 0 12px rgba(57,255,20,0.3)"
                    : "none",
                textShadow: activeTab === cat.id ? "0 0 6px #39ff14" : "none",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Video grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCategory.videos.map((video, i) => (
            <div
              key={`${activeTab}-${video.title}`}
              className="fade-up video-card"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Embed */}
              <div className="relative" style={{ paddingTop: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ border: "none" }}
                />
              </div>
              {/* Card info */}
              <div className="p-4">
                <h3
                  className="font-display text-sm font-bold mb-1 line-clamp-1"
                  style={{ color: "#d0f0d0", letterSpacing: "0.04em" }}
                >
                  {video.title}
                </h3>
                <p
                  className="font-body text-xs"
                  style={{ color: "rgba(120,180,120,0.7)" }}
                >
                  {video.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="fade-up text-center mt-12">
          <a
            href="https://www.youtube.com/@TOXICGAMERZ"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-primary inline-flex items-center gap-2"
          >
            <Youtube size={16} />
            View All Videos on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// SUBSCRIBER COUNTER
// ──────────────────────────────────────────────
function CounterAnimation({
  target,
  label,
}: {
  target: number;
  label: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 2000;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const formatted =
    count >= 1000000
      ? `${(count / 1000000).toFixed(1)}M`
      : count >= 1000
        ? `${(count / 1000).toFixed(0)}K`
        : count.toString();

  return (
    <div ref={ref} className="text-center">
      <div
        className="font-display text-4xl md:text-5xl font-black"
        style={{
          color: "#39ff14",
          textShadow: "0 0 10px #39ff14, 0 0 30px #00cc10",
          animation: "count-up-pulse 2s ease-in-out infinite",
        }}
      >
        {formatted}+
      </div>
      <div
        className="font-body text-sm tracking-widest mt-1"
        style={{ color: "rgba(180,220,180,0.6)" }}
      >
        {label}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// ACHIEVEMENTS SECTION
// ──────────────────────────────────────────────
const BEST_MOMENTS = [
  {
    icon: "🏆",
    title: "1v4 Booyah Clutch",
    desc: "3.2M views — the clutch that broke the internet",
  },
  {
    icon: "💎",
    title: "Minecraft World Record",
    desc: "Largest underwater base ever built in survival",
  },
  {
    icon: "⚡",
    title: "100 Kills in 1 Hour",
    desc: "Free Fire kill record on our channel — pure carnage",
  },
];

function AchievementsSection() {
  const { data: stats } = useGetStats();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll(".fade-up");
            let i = 0;
            for (const el of els) {
              setTimeout(() => el.classList.add("visible"), i * 120);
              i++;
            }
          }
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const milestones = stats?.milestones ?? [];

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "#050805" }}
    >
      {/* Decorative glow */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-px h-32"
        style={{
          background: "linear-gradient(180deg, #39ff14, transparent)",
          boxShadow: "0 0 12px #39ff14",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="fade-up text-center mb-16">
          <p
            className="font-display text-xs tracking-[0.4em] mb-3"
            style={{ color: "rgba(57,255,20,0.5)" }}
          >
            {"// HALL OF FAME"}
          </p>
          <h2
            className="font-display text-3xl md:text-5xl"
            style={{
              color: "#39ff14",
              textShadow: "0 0 8px #39ff14, 0 0 20px #00cc10",
            }}
          >
            Achievements
          </h2>
          <div className="section-divider mt-4 max-w-xs mx-auto" />
        </div>

        {/* Counters row */}
        <div className="fade-up grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-16">
          <CounterAnimation target={100000} label="Subscribers" />
          <CounterAnimation target={1000000} label="Total Views" />
          <CounterAnimation target={500} label="Videos" />
        </div>

        {/* Milestone cards */}
        {milestones.length > 0 && (
          <div className="mb-16">
            <h3
              className="fade-up font-display text-lg text-center mb-8 tracking-widest"
              style={{ color: "rgba(57,255,20,0.7)" }}
            >
              MILESTONE TRACKER
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {milestones.map((m, i) => (
                <div
                  key={`milestone-${m.target}-${i}`}
                  className="fade-up achievement-card"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className="font-display text-xs tracking-widest"
                      style={{ color: "rgba(57,255,20,0.5)" }}
                    >
                      MILESTONE {i + 1}
                    </div>
                    {m.reached ? (
                      <CheckCircle2
                        size={18}
                        style={{
                          color: "#39ff14",
                          filter: "drop-shadow(0 0 6px #39ff14)",
                        }}
                      />
                    ) : (
                      <Circle
                        size={18}
                        style={{ color: "rgba(57,255,20,0.3)" }}
                      />
                    )}
                  </div>
                  <p
                    className="font-body text-sm mb-3"
                    style={{ color: "rgba(180,220,180,0.8)" }}
                  >
                    {m.description}
                  </p>
                  <div
                    className="font-display text-xl"
                    style={{
                      color: m.reached ? "#39ff14" : "rgba(57,255,20,0.4)",
                      textShadow: m.reached ? "0 0 8px #39ff14" : "none",
                    }}
                  >
                    {Number(m.target).toLocaleString()}
                  </div>
                  {m.reached && (
                    <div
                      className="mt-2 inline-block font-display text-xs tracking-[0.2em] px-2 py-0.5"
                      style={{
                        background: "#39ff14",
                        color: "#000",
                        fontWeight: 900,
                      }}
                    >
                      ✓ REACHED
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Best Moments */}
        <div>
          <h3
            className="fade-up font-display text-lg text-center mb-8 tracking-widest"
            style={{ color: "rgba(57,255,20,0.7)" }}
          >
            BEST MOMENTS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BEST_MOMENTS.map((moment) => (
              <div
                key={moment.title}
                className="fade-up achievement-card relative overflow-hidden group"
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div
                    className="text-4xl"
                    style={{
                      filter: "drop-shadow(0 0 10px rgba(57,255,20,0.5))",
                    }}
                  >
                    {moment.icon}
                  </div>
                  <Trophy
                    size={20}
                    className="absolute top-3 right-3 opacity-20 group-hover:opacity-60 transition-opacity"
                    style={{ color: "#39ff14" }}
                  />
                  <div>
                    <h4
                      className="font-display text-base mb-2"
                      style={{ color: "#fff", letterSpacing: "0.06em" }}
                    >
                      {moment.title}
                    </h4>
                    <p
                      className="font-body text-sm"
                      style={{ color: "rgba(180,220,180,0.6)" }}
                    >
                      {moment.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// CONTACT SECTION
// ──────────────────────────────────────────────
const SOCIAL_LINKS = [
  {
    icon: Youtube,
    label: "YouTube",
    href: "https://www.youtube.com/@TOXICGAMERZ",
    desc: "Watch our latest gaming content",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "#",
    desc: "Behind-the-scenes and highlights",
  },
  {
    icon: MessageSquare,
    label: "Discord",
    href: "#",
    desc: "Join our gaming community",
  },
  {
    icon: Twitter,
    label: "Twitter / X",
    href: "#",
    desc: "Live updates and highlights",
  },
];

function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const submitContact = useSubmitContact();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll(".fade-up");
            let i = 0;
            for (const el of els) {
              setTimeout(() => el.classList.add("visible"), i * 120);
              i++;
            }
          }
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await submitContact.mutateAsync({ name, email, message });
      toast.success("Message sent! We'll reply soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error("Failed to send. Try again later.");
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: "#030603" }}
    >
      <div className="absolute inset-0 grid-pattern" />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, #39ff14, transparent)",
          boxShadow: "0 0 20px #39ff14",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="fade-up text-center mb-16">
          <p
            className="font-display text-xs tracking-[0.4em] mb-3"
            style={{ color: "rgba(57,255,20,0.5)" }}
          >
            {"// GET IN TOUCH"}
          </p>
          <h2
            className="font-display text-3xl md:text-5xl"
            style={{
              color: "#39ff14",
              textShadow: "0 0 8px #39ff14, 0 0 20px #00cc10",
            }}
          >
            Contact Us
          </h2>
          <div className="section-divider mt-4 max-w-xs mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact form */}
          <div className="fade-up">
            <p
              className="font-display text-xs tracking-[0.3em] mb-6"
              style={{ color: "rgba(57,255,20,0.5)" }}
            >
              SEND A MESSAGE
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-display text-xs tracking-widest block mb-2"
                  style={{ color: "rgba(57,255,20,0.6)" }}
                >
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="font-display text-xs tracking-widest block mb-2"
                  style={{ color: "rgba(57,255,20,0.6)" }}
                >
                  EMAIL ADDRESS
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-message"
                  className="font-display text-xs tracking-widest block mb-2"
                  style={{ color: "rgba(57,255,20,0.6)" }}
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  className="form-input resize-none"
                  rows={5}
                  placeholder="Tell us what's on your mind..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="btn-neon-filled mt-2 flex items-center justify-center gap-2"
                disabled={submitContact.isPending}
              >
                {submitContact.isPending ? (
                  <>
                    <span className="animate-spin">⌛</span> Sending...
                  </>
                ) : (
                  <>
                    <Zap size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Social links */}
          <div className="fade-up">
            <p
              className="font-display text-xs tracking-[0.3em] mb-6"
              style={{ color: "rgba(57,255,20,0.5)" }}
            >
              FIND US ON
            </p>
            <div className="flex flex-col gap-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href !== "#" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 transition-all duration-200 group"
                  style={{
                    background: "rgba(57,255,20,0.04)",
                    border: "1px solid rgba(57,255,20,0.15)",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "#39ff14";
                    el.style.background = "rgba(57,255,20,0.08)";
                    el.style.boxShadow = "0 0 12px rgba(57,255,20,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(57,255,20,0.15)";
                    el.style.background = "rgba(57,255,20,0.04)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 flex-shrink-0"
                    style={{
                      border: "1px solid rgba(57,255,20,0.3)",
                      background: "rgba(57,255,20,0.08)",
                    }}
                  >
                    <social.icon
                      size={18}
                      style={{
                        color: "#39ff14",
                        filter: "drop-shadow(0 0 4px #39ff14)",
                      }}
                    />
                  </div>
                  <div>
                    <div
                      className="font-display text-sm tracking-wider"
                      style={{ color: "#d0f0d0" }}
                    >
                      {social.label}
                    </div>
                    <div
                      className="font-body text-xs"
                      style={{ color: "rgba(120,180,120,0.6)" }}
                    >
                      {social.desc}
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    className="ml-auto opacity-30 group-hover:opacity-100 transition-opacity"
                    style={{ color: "#39ff14" }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────
// FOOTER
// ──────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="relative py-8 text-center overflow-hidden"
      style={{
        background: "#020402",
        borderTop: "1px solid rgba(57,255,20,0.1)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <p
          className="font-display text-sm tracking-widest mb-2"
          style={{
            color: "#39ff14",
            textShadow: "0 0 8px #39ff14",
          }}
        >
          ☠ TOXIC GAMERZ
        </p>
        <p
          className="font-body text-xs"
          style={{ color: "rgba(180,220,180,0.4)" }}
        >
          &copy; {year} Toxic Gamerz. Built with{" "}
          <span style={{ color: "#39ff14" }}>♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              window.location.hostname,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "rgba(57,255,20,0.6)" }}
            className="hover:text-neon transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ──────────────────────────────────────────────
// MAIN APP
// ──────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
    document.body.style.overflow = "auto";
  }, []);

  // Lock scroll during loading
  useEffect(() => {
    document.body.style.overflow = "hidden";
  }, []);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0a0f0a",
            border: "1px solid #39ff14",
            color: "#d0f0d0",
            fontFamily: "inherit",
            boxShadow: "0 0 16px rgba(57,255,20,0.3)",
          },
        }}
      />

      {/* Loading screen */}
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      {/* Custom cursor */}
      <CustomCursor />

      {/* Main site */}
      <div
        className="min-h-screen"
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.4s ease",
          background: "#050805",
        }}
      >
        <Navigation />
        <main>
          <HeroSection />
          <div className="section-divider" />
          <AboutSection />
          <div className="section-divider" />
          <VideosSection />
          <div className="section-divider" />
          <AchievementsSection />
          <div className="section-divider" />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
