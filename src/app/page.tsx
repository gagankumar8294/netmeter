"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiActivity,
  FiBarChart2,
  FiBatteryCharging,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiClock,
  FiCpu,
  FiFileText,
  FiLayers,
  FiLock,
  FiMail,
  FiShield,
  FiSmartphone,
  FiWifi,
  FiZap,
} from "react-icons/fi";

const PLAY_STORE_URL = "https://play.google.com/apps/testing/in.gksky.netmeterpro";

function GooglePlayIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.46-1.19V3.004c0-.463.173-.89.46-1.19z"
      />
      <path
        fill="#34A853"
        d="M17.213 8.58l-3.42 3.42-10.183-10.186c.38-.366.968-.478 1.545-.153l12.058 6.919z"
      />
      <path
        fill="#FBBC05"
        d="M20.665 10.562c1.113.638 1.113 2.238 0 2.876l-3.452 1.982L13.793 12l3.42-3.42 3.452 1.982z"
      />
      <path
        fill="#EA4335"
        d="M13.793 12l3.42 3.42-12.058 6.919c-.577.325-1.165.213-1.545-.153L13.793 12z"
      />
    </svg>
  );
}

interface ScreenShowcase {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  glowColor: string;
  highlights: string[];
}

const SCREENS: ScreenShowcase[] = [
  {
    id: "dashboard",
    tabLabel: "Live Dashboard",
    badge: "REAL-TIME TELEMETRY",
    title: "Live Speedometer & 30-Day Usage Table",
    subtitle: "Dual Download & Upload Gauges + Historical Daily Totals",
    description:
      "Monitor exact real-time Download (Cyan) and Upload (Purple) throughput alongside your active connection badge, separated Mobile vs Wi-Fi speeds, and an instant 7/30/60/90-day daily usage log.",
    image: "/screenshots/01_dashboard.png",
    glowColor: "rgba(0, 242, 254, 0.25)",
    highlights: ["Status Bar Live Speed Ticker", "Mobile vs Wi-Fi Split", "7–90 Day Usage Log"],
  },
  {
    id: "apps",
    tabLabel: "Per-App Usage",
    badge: "APP BREAKDOWN",
    title: "Per-App Data Usage Tracker",
    subtitle: "Exact App Consumption via Android NetworkStatsManager",
    description:
      "See which apps consume the most mobile data and Wi-Fi traffic today—complete with real app icons, percentage bars, instant search, and zero invasive QUERY_ALL_PACKAGES permission.",
    image: "/screenshots/02_apps.png",
    glowColor: "rgba(157, 80, 187, 0.25)",
    highlights: ["Real System App Icons", "Mobile vs Wi-Fi per App", "Instant App Search"],
  },
  {
    id: "analytics",
    tabLabel: "24H Analytics",
    badge: "HOURLY PEAKS",
    title: "24-Hour Peak Breakdown & Ratio Donut",
    subtitle: "Spot Hourly Traffic Spikes at a Glance",
    description:
      "Interactive Jetpack Compose Canvas charts show hour-by-hour Mobile and Wi-Fi peaks, average peak speed, and an interactive Mobile vs Wi-Fi usage ratio ring.",
    image: "/screenshots/03_analytics.png",
    glowColor: "rgba(56, 189, 248, 0.25)",
    highlights: ["24-Hour Touch Bar Chart", "Peak Hour Highlight", "Mobile/Wi-Fi Donut Ring"],
  },
  {
    id: "trends",
    tabLabel: "30-Day Trends",
    badge: "MONTHLY INSIGHTS",
    title: "30-Day Spline Trend & Category Breakdown",
    subtitle: "Track Daily Averages, Peak Days & Real App Categories",
    description:
      "Analyze your 30-day traffic curve with daily average and peak day metrics, plus real per-category app usage derived directly from on-device Android app categories.",
    image: "/screenshots/03b_analytics_charts.png",
    glowColor: "rgba(0, 242, 254, 0.25)",
    highlights: ["Smooth Spline Area Chart", "Peak Day Auto-Scale", "Real Category Totals"],
  },
  {
    id: "history",
    tabLabel: "Session History",
    badge: "TIMELINE LOGS",
    title: "Date-Grouped Connection History Logs",
    subtitle: "Today Auto-Expanded • Clean Accordion Cards",
    description:
      "Inspect every Wi-Fi and 5G/4G cellular session grouped neatly by date. Today's logs open automatically while past dates stay cleanly collapsed until tapped.",
    image: "/screenshots/04_history.png",
    glowColor: "rgba(255, 159, 28, 0.22)",
    highlights: ["Active Session Tracking", "Cumulative Session Bytes", "Duration & Network Type"],
  },
  {
    id: "settings",
    tabLabel: "PDF & Privacy",
    badge: "ZERO CLOUD OVERHEAD",
    title: "Native PDF Export, Overlay & Privacy Controls",
    subtitle: "Export Clean Vector PDFs & Floating Speed Widget",
    description:
      "Generate crisp A4 PDF usage reports locally using Android Storage Access Framework, toggle the optional floating speed overlay, and access transparent privacy controls.",
    image: "/screenshots/05_settings.png",
    glowColor: "rgba(16, 185, 129, 0.22)",
    highlights: ["A4 Vector PDF Export", "Floating Speed Widget", "100% On-Device Privacy"],
  },
];

const FEATURES = [
  {
    icon: <FiActivity className="text-cyan-400 text-2xl" />,
    title: "Live Status Bar Speed Indicator",
    desc: "Dynamic notification icon renders crisp real-time download & upload numbers right in your Android status bar alongside daily Mobile and Wi-Fi totals.",
  },
  {
    icon: <FiSmartphone className="text-purple-400 text-2xl" />,
    title: "Per-App Mobile & Wi-Fi Tracker",
    desc: "Queries Android NetworkStatsManager locally to rank apps by total bytes consumed, splitting Cellular and Wi-Fi usage with zero background uploads.",
  },
  {
    icon: <FiBarChart2 className="text-sky-400 text-2xl" />,
    title: "24H & 30-Day Interactive Charts",
    desc: "Hardware-accelerated Jetpack Compose Canvas bar charts, ratio donut rings, and 30-day spline area trends built for smooth 60 FPS scrolling.",
  },
  {
    icon: <FiClock className="text-amber-400 text-2xl" />,
    title: "Date-Grouped Session Timeline",
    desc: "Logs every Wi-Fi and 5G/4G connection session with start time, duration, network type, and cumulative bytes transferred inside your local Room database.",
  },
  {
    icon: <FiFileText className="text-emerald-400 text-2xl" />,
    title: "Native A4 PDF Usage Reports",
    desc: "Export 7, 30, 60, or 90-day Mobile, Wi-Fi, and combined traffic tables directly to any folder via Android's native Storage Access Framework.",
  },
  {
    icon: <FiLayers className="text-pink-400 text-2xl" />,
    title: "Draggable Floating Speed Widget",
    desc: "Optional lightweight overlay pill (↓ MB/s • ↑ KB/s) you can drag anywhere over games or videos—only active when explicitly enabled.",
  },
];

const TECH_SPECS = [
  { spec: "Package ID", value: "in.gksky.netmeterpro", note: "Verified Google Play app ID" },
  { spec: "Target Android OS", value: "Android 7.0 – Android 16 (API 24–36)", note: "Jetpack Compose & Material 3" },
  { spec: "Release Bundle Size", value: "~3.4 MB (.aab)", note: "R8 minified & resource shrunk" },
  { spec: "Background Data Usage", value: "0.00 Bytes / Zero", note: "100% local hardware counter reads" },
  { spec: "Daily Battery Impact", value: "< 1.0% Typical", note: "Lightweight kernel TrafficStats polling" },
  { spec: "Ads & Tracking SDKs", value: "None (Zero)", note: "No ad networks or analytics trackers" },
];

const FAQS = [
  {
    q: "Does NetMeterPro upload or collect my personal data or browsing history?",
    a: "Never. NetMeterPro operates strictly on-device. All real-time speeds, historical byte totals, per-app stats, and connection logs are read from local Android OS APIs and stored privately in your phone's internal database. Zero data is sent to any server.",
  },
  {
    q: "Why does the App Usage tab ask for Usage Access permission?",
    a: "Android protects per-app network statistics behind Usage Access (PACKAGE_USAGE_STATS). Granting it lets NetMeterPro read local NetworkStatsManager byte counters for your apps. If you skip it, live status bar speed monitoring and session tracking still work normally.",
  },
  {
    q: "Does NetMeterPro consume mobile data or drain my battery?",
    a: "No. NetMeterPro uses 0 bytes of mobile data to monitor speeds because it reads local kernel interface counters (TrafficStats) directly on your phone.",
  },
  {
    q: "Does NetMeterPro require Location or Phone State permissions?",
    a: "No. NetMeterPro detects Wi-Fi vs Cellular connectivity and live speeds cleanly via ConnectivityManager and TrafficStats without requesting Location, Contacts, or Phone State permissions.",
  },
  {
    q: "How can I export my monthly data usage?",
    a: "Open the Settings tab, tap 'Export PDF Report', choose 7, 30, 60, or 90 days, and pick where to save your formatted A4 PDF report using Android's standard file picker.",
  },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentScreen = SCREENS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SCREENS.length) % SCREENS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SCREENS.length);
  };

  return (
    <div className="min-h-screen bg-[#06090e] text-slate-100 flex flex-col overflow-x-hidden">
      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#06090e]/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl overflow-hidden ring-1 ring-cyan-400/40 shadow-lg shadow-cyan-500/15 flex items-center justify-center bg-[#0B0E14] shrink-0 group-hover:scale-105 transition-transform">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="NetMeterPro Official Logo" className="w-7 h-7 sm:w-9 sm:h-9 object-contain" />
            </div>
            <div className="min-w-0">
              <div className="text-lg sm:text-xl font-black tracking-tight text-white leading-tight truncate">
                <span>NetMeter</span>
                <span className="text-cyan-400">Pro</span>
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 font-semibold tracking-wide uppercase truncate">
                A GK Sky Product
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-400">
            <a href="#preview" className="hover:text-cyan-300 transition-colors">
              Live Preview
            </a>
            <a href="#features" className="hover:text-cyan-300 transition-colors">
              Features
            </a>
            <a href="#gallery" className="hover:text-cyan-300 transition-colors">
              App Gallery
            </a>
            <a href="#specs" className="hover:text-cyan-300 transition-colors">
              Tech Specs
            </a>
            <a href="#faq" className="hover:text-cyan-300 transition-colors">
              FAQ
            </a>
            <Link href="/privacy" className="hover:text-cyan-300 transition-colors font-semibold text-slate-200">
              Privacy Policy
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/privacy"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-200 transition-all"
            >
              <FiShield className="text-cyan-400" />
              <span>Privacy Policy</span>
            </Link>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="NetMeterPro on Google Play"
              title="NetMeterPro on Google Play (Early Access)"
              className="inline-flex items-center justify-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-cyan-400/40 text-xs sm:text-sm font-bold text-white transition-all active:scale-95"
            >
              <GooglePlayIcon className="w-5 h-5" />
              <span className="hidden xs:inline sm:inline">Google Play</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH INTERACTIVE REAL DEVICE SCREENSHOT CHASSIS */}
      <section
        id="preview"
        className="relative overflow-hidden pt-8 sm:pt-12 pb-16 sm:pb-20 px-4 sm:px-6 text-center border-b border-white/5"
      >
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] sm:w-[680px] h-[360px] sm:h-[680px] rounded-full blur-[120px] sm:blur-[150px] pointer-events-none transition-all duration-700"
          style={{ background: currentScreen.glowColor }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <a
            href="https://gksky.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-wrap items-center justify-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/15 border border-cyan-500/30 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold text-cyan-300 mb-5 sm:mb-6 transition-all max-w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/gksky-logo.jpg"
              alt="GK Sky Logo"
              className="w-5 h-5 rounded-full object-cover ring-1 ring-cyan-400/50 shrink-0"
            />
            <span>A GK Sky Product (Gagan Kumar) &bull; Zero Ads &bull; Zero Background Data</span>
          </a>

          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-4 sm:mb-5 leading-[1.12]">
            Real-Time Network Speed &amp; <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-400">
              Data Analytics for Android
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto mb-7 sm:mb-8 leading-relaxed px-1">
            Monitor live download and upload speeds in your status bar, uncover which apps consume your data, track 30-day trends, and export clean PDF reports—built with{" "}
            <strong className="text-white">100% on-device privacy</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-10 sm:mb-12 max-w-md sm:max-w-none mx-auto">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 text-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-black shadow-xl shadow-cyan-500/25 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <GooglePlayIcon className="w-5 h-5" />
              <span>Join Early Access on Google Play</span>
            </a>

            <Link
              href="/privacy"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-semibold backdrop-blur-md transition-all"
            >
              <FiShield className="text-cyan-400" />
              <span>Read Privacy Policy</span>
            </Link>
          </div>

          {/* Interactive Screen Switcher Tabs — Responsive Wrap Grid on Mobile */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-10 max-w-3xl mx-auto">
            {SCREENS.map((screen, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={screen.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-2.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-[13px] font-bold transition-all flex items-center justify-center sm:justify-start gap-2 cursor-pointer border ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-200 border-cyan-400/75 shadow-md shadow-cyan-500/15"
                      : "bg-slate-900/80 text-slate-400 border-white/10 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isActive ? "bg-cyan-400 animate-pulse" : "bg-slate-600"
                    }`}
                  />
                  <span className="truncate">{screen.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Real Device Frame + Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center max-w-5xl mx-auto text-left">
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative mx-auto w-[235px] sm:w-[290px] md:w-[305px]">
                <div className="relative rounded-[38px] sm:rounded-[44px] p-2.5 sm:p-3 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 shadow-[0_25px_80px_rgba(0,0,0,0.85)] border-[2px] border-slate-600/60 ring-1 ring-white/10">
                  <div className="relative rounded-[30px] sm:rounded-[34px] overflow-hidden bg-[#0B0E14] aspect-[9/20]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentScreen.image}
                      alt={currentScreen.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Carousel Controls */}
                <button
                  onClick={handlePrev}
                  aria-label="Previous screen"
                  className="absolute -left-11 sm:-left-14 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/95 border border-white/15 text-white flex items-center justify-center hover:border-cyan-400 hover:text-cyan-300 transition-all cursor-pointer shadow-lg"
                >
                  <FiChevronLeft className="text-lg sm:text-xl" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next screen"
                  className="absolute -right-11 sm:-right-14 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-900/95 border border-white/15 text-white flex items-center justify-center hover:border-cyan-400 hover:text-cyan-300 transition-all cursor-pointer shadow-lg"
                >
                  <FiChevronRight className="text-lg sm:text-xl" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 sm:space-y-5 bg-slate-900/50 border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 backdrop-blur-sm">
              <span className="inline-block text-[10px] sm:text-[11px] font-black tracking-widest uppercase px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {currentScreen.badge}
              </span>
              <h2 className="text-xl sm:text-3xl font-black text-white leading-tight">
                {currentScreen.title}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-cyan-300/90">
                {currentScreen.subtitle}
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {currentScreen.description}
              </p>
              <div className="space-y-2.5 pt-1">
                {currentScreen.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 font-medium">
                    <FiCheckCircle className="text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex items-center gap-2 text-[11px] sm:text-xs text-slate-400 font-mono">
                <span>
                  Screen {activeIndex + 1} of {SCREENS.length} &bull; Real device capture
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-b border-white/5 w-full">
        <div className="text-center mb-10 sm:mb-14">
          <div className="text-[11px] sm:text-xs font-bold tracking-widest text-cyan-400 uppercase mb-2">
            Engineered with Kotlin &amp; Jetpack Compose
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Everything You Need to Monitor Your Network
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-3">
            Clean Material 3 dark interface with asynchronous database queries and zero bloat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="bg-slate-900/60 border border-white/10 hover:border-cyan-500/40 rounded-2xl p-5 sm:p-6 transition-all"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                {feat.icon}
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-white mb-2">{feat.title}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REAL SCREENSHOT GALLERY */}
      <section id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-b border-white/5 w-full">
        <div className="text-center mb-10 sm:mb-12">
          <div className="text-[11px] sm:text-xs font-bold tracking-widest text-purple-400 uppercase mb-2">
            Real Android Screenshots
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Inside NetMeterPro
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-2">
            Actual screens captured directly from a physical Android device running v1.0.0.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SCREENS.map((screen, idx) => (
            <button
              key={screen.id}
              onClick={() => {
                setActiveIndex(idx);
                document.getElementById("preview")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group text-left bg-slate-900/60 border border-white/10 hover:border-cyan-400/50 rounded-2xl p-4 sm:p-5 transition-all cursor-pointer flex flex-col"
            >
              <div className="rounded-xl overflow-hidden bg-[#0B0E14] border border-white/10 mb-4 aspect-[9/20] w-full max-w-[210px] sm:max-w-[230px] mx-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={screen.image}
                  alt={screen.title}
                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="text-[10px] font-black tracking-wider uppercase text-cyan-400 mb-1">
                {screen.badge}
              </div>
              <h3 className="text-base font-bold text-white mb-1">{screen.tabLabel}</h3>
              <p className="text-xs text-slate-400 line-clamp-2">{screen.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* PRIVACY & TECHNICAL SPECIFICATIONS */}
      <section id="specs" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-b border-white/5 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold text-emerald-300">
              <FiLock />
              <span>100% ON-DEVICE PRIVACY</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              Built for Transparency &amp; Zero Bloat
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Unlike ad-heavy data monitors that collect device identifiers or request unnecessary Location and Phone State permissions, NetMeterPro runs completely offline with minimal system overhead.
            </p>
            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3 bg-slate-900/70 border border-white/10 p-3.5 rounded-xl">
                <FiCpu className="text-cyan-400 text-lg mt-0.5 shrink-0" />
                <div className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">Clean Architecture + Room DB:</strong> Off-main-thread flows keep scrolling silky smooth.
                </div>
              </div>
              <div className="flex items-start gap-3 bg-slate-900/70 border border-white/10 p-3.5 rounded-xl">
                <FiBatteryCharging className="text-emerald-400 text-lg mt-0.5 shrink-0" />
                <div className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">Zero Background Network Calls:</strong> Uses 0 bytes of data while monitoring your speed.
                </div>
              </div>
              <div className="flex items-start gap-3 bg-slate-900/70 border border-white/10 p-3.5 rounded-xl">
                <FiWifi className="text-purple-400 text-lg mt-0.5 shrink-0" />
                <div className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">No Location or Contacts Access:</strong> Wi-Fi vs Mobile detection works without invasive permissions.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900/60 border border-white/10 rounded-2xl sm:rounded-3xl overflow-hidden">
            <div className="px-4 sm:px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-white">Technical Specifications</span>
              <span className="text-[11px] sm:text-xs font-mono text-cyan-400">v1.0.0 &bull; Release Ready</span>
            </div>
            <div className="divide-y divide-white/5">
              {TECH_SPECS.map((row) => (
                <div key={row.spec} className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <div className="text-xs text-slate-400 font-medium">{row.spec}</div>
                    <div className="text-sm font-bold text-white break-all sm:break-normal">{row.value}</div>
                  </div>
                  <div className="text-xs text-cyan-300/80 sm:text-right">{row.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-b border-white/5 w-full">
        <div className="text-center mb-10 sm:mb-12">
          <div className="text-[11px] sm:text-xs font-bold tracking-widest text-cyan-400 uppercase mb-2">
            Got Questions?
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={faq.q}
                className="bg-slate-900/60 border border-white/10 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40"
                >
                  <span className="text-sm sm:text-base font-bold text-white">{faq.q}</span>
                  {isOpen ? (
                    <FiChevronUp className="text-cyan-400 text-lg shrink-0" />
                  ) : (
                    <FiChevronDown className="text-slate-400 text-lg shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section id="get-app" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center w-full">
        <div className="bg-gradient-to-b from-cyan-950/40 to-slate-900/80 border border-cyan-500/30 rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-14 shadow-2xl">
          <div className="inline-flex items-center gap-2 bg-cyan-500/15 border border-cyan-500/40 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold text-cyan-300 mb-4">
            <FiZap />
            <span>EARLY ACCESS TESTING ON GOOGLE PLAY</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Take Control of Your Mobile &amp; Wi-Fi Data
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-7 sm:mb-8">
            NetMeterPro (<code>in.gksky.netmeterpro</code>) is live in Google Play Early Access testing. Join the test program, review our policies, or reach out for support.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 text-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-black shadow-xl shadow-cyan-500/25 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <GooglePlayIcon className="w-5 h-5" />
              <span>Google Play Early Access</span>
            </a>

            <Link
              href="/privacy"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-semibold transition-all"
            >
              <FiShield className="text-cyan-400" />
              <span>Privacy Policy</span>
            </Link>

            <a
              href="mailto:gagankumar8294@gmail.com?subject=NetMeterPro%20Beta%20%2F%20Support"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-semibold transition-all"
            >
              <FiMail className="text-cyan-400" />
              <span>Contact Developer</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#03060a] py-10 sm:py-12 px-4 sm:px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center md:flex-row md:text-left md:justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-1 ring-cyan-500/40 flex items-center justify-center bg-[#0B0E14] shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="NetMeterPro Logo" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <div className="text-base font-extrabold text-white flex items-center justify-center sm:justify-start gap-2">
                <span>
                  NetMeter<span className="text-cyan-400">Pro</span>
                </span>
                <a
                  href="https://gksky.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold text-slate-300 hover:border-cyan-400/40 transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/gksky-logo.jpg" alt="GK Sky" className="w-3.5 h-3.5 rounded-full object-cover" />
                  <span>GK Sky</span>
                </a>
              </div>
              <div className="text-[11px] text-slate-400 font-medium mt-0.5">
                A GK Sky Product (Gagan Kumar)
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400">
            <Link href="/privacy" className="hover:text-cyan-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cyan-300 transition-colors">
              Terms of Service
            </Link>
            <a href="https://gksky.in" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
              GK Sky
            </a>
            <a href="mailto:gagankumar8294@gmail.com" className="hover:text-cyan-300 transition-colors">
              Support
            </a>
          </div>

          <div className="text-xs text-slate-500">
            © 2026 NetMeterPro &bull; A GK Sky Product. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
