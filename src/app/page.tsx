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
  { spec: "Package ID", value: "in.gksky.netmeterpro", note: "Verified Play-ready reverse domain" },
  { spec: "Target Android OS", value: "Android 7.0 – Android 16 (API 24–36)", note: "Built with Jetpack Compose & Material 3" },
  { spec: "Release Bundle Size", value: "~3.0 MB (.aab)", note: "R8 minified & resource shrunk" },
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
    <div className="min-h-screen bg-[#06090e] text-slate-100 flex flex-col">
      {/* Top Announcement Bar */}
      <aside className="bg-gradient-to-r from-cyan-950/90 via-slate-900 to-purple-950/90 border-b border-cyan-500/20 py-2 px-4 text-center text-xs sm:text-sm font-medium flex flex-wrap items-center justify-center gap-2">
        <span className="bg-cyan-400 text-black px-2.5 py-0.5 rounded-full text-[11px] font-black shadow-sm">
          NETMETERPRO v1.0.0
        </span>
        <span className="text-slate-200">
          A <a href="https://gksky.in" target="_blank" rel="noopener noreferrer" className="text-cyan-300 font-bold underline decoration-cyan-400/50 underline-offset-2">GK Sky</a> Product — Real-Time Android Speedometer &amp; Data Analytics
        </span>
      </aside>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#06090e]/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden ring-1 ring-cyan-400/40 shadow-lg shadow-cyan-500/15 flex items-center justify-center bg-[#0B0E14] group-hover:scale-105 transition-transform">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="NetMeterPro Official Logo" className="w-9 h-9 object-contain" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                <span>NetMeter</span>
                <span className="text-cyan-400">Pro</span>
                <span className="text-[10px] bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded font-mono">
                  PRO
                </span>
              </div>
              <div className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">
                A GK Sky Product &bull; netmeterpro.gksky.in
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

          <div className="flex items-center gap-3">
            <Link
              href="/privacy"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-200 transition-all"
            >
              <FiShield className="text-cyan-400" />
              <span>Privacy Policy</span>
            </Link>
            <a
              href="#get-app"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 text-black px-5 py-2.5 rounded-xl text-sm font-black shadow-lg shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <FiSmartphone className="text-base" />
              <span>Google Play</span>
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION WITH INTERACTIVE REAL DEVICE SCREENSHOT CHASSIS */}
      <section
        id="preview"
        className="relative overflow-hidden pt-12 pb-20 px-6 text-center border-b border-white/5"
      >
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full blur-[150px] pointer-events-none transition-all duration-700"
          style={{ background: currentScreen.glowColor }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <a
            href="https://gksky.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-cyan-500/10 hover:bg-cyan-500/15 border border-cyan-500/30 px-4 py-1.5 rounded-full text-xs font-semibold text-cyan-300 mb-6 transition-all"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/gksky-logo.jpg"
              alt="GK Sky Logo"
              className="w-5 h-5 rounded-full object-cover ring-1 ring-cyan-400/50"
            />
            <span>A GK Sky Product (Gagan Kumar) • Zero Ads • Zero Background Data</span>
          </a>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white mb-5 leading-[1.08]">
            Real-Time Network Speed &amp; <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-400">
              Data Analytics for Android
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Monitor live download and upload speeds in your status bar, uncover which apps consume your data, track 30-day trends, and export clean PDF reports—built with{" "}
            <strong className="text-white">100% on-device privacy</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="#get-app"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 text-black px-8 py-4 rounded-xl text-base font-black shadow-xl shadow-cyan-500/25 hover:scale-105 active:scale-95 transition-all"
            >
              <FiSmartphone className="text-xl" />
              <span>Coming to Google Play</span>
            </a>

            <Link
              href="/privacy"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 px-7 py-4 rounded-xl text-base font-semibold backdrop-blur-md transition-all"
            >
              <FiShield className="text-cyan-400" />
              <span>Read Privacy Policy</span>
            </Link>
          </div>

          {/* Interactive Screen Switcher Tabs */}
          <div className="flex items-center justify-center gap-2 mb-8 overflow-x-auto pb-2">
            {SCREENS.map((screen, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={screen.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/70 shadow-lg shadow-cyan-500/15 scale-105"
                      : "bg-slate-900/80 text-slate-400 border border-white/10 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? "bg-cyan-400 animate-pulse" : "bg-slate-600"
                    }`}
                  />
                  <span>{screen.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Real Device Frame + Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-5xl mx-auto text-left">
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative mx-auto w-[285px] sm:w-[310px]">
                <div className="relative rounded-[44px] p-3 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 shadow-[0_25px_80px_rgba(0,0,0,0.85)] border-[2px] border-slate-600/60 ring-1 ring-white/10">
                  <div className="relative rounded-[34px] overflow-hidden bg-[#0B0E14] aspect-[9/20]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentScreen.image}
                      alt={currentScreen.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Carousel Controls */}
                <button
                  onClick={handlePrev}
                  aria-label="Previous screen"
                  className="absolute -left-5 sm:-left-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/90 border border-white/15 text-white flex items-center justify-center hover:border-cyan-400 hover:text-cyan-300 transition-all cursor-pointer shadow-lg"
                >
                  <FiChevronLeft className="text-xl" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next screen"
                  className="absolute -right-5 sm:-right-12 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/90 border border-white/15 text-white flex items-center justify-center hover:border-cyan-400 hover:text-cyan-300 transition-all cursor-pointer shadow-lg"
                >
                  <FiChevronRight className="text-xl" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 bg-slate-900/50 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-sm">
              <span className="inline-block text-[11px] font-black tracking-widest uppercase px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                {currentScreen.badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {currentScreen.title}
              </h2>
              <p className="text-sm font-semibold text-cyan-300/90">
                {currentScreen.subtitle}
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {currentScreen.description}
              </p>
              <div className="space-y-2.5 pt-2">
                {currentScreen.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-slate-200 font-medium">
                    <FiCheckCircle className="text-cyan-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 flex items-center gap-2 text-xs text-slate-400 font-mono">
                <span>
                  Screen {activeIndex + 1} of {SCREENS.length} • Captured on physical Android hardware
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 border-b border-white/5">
        <div className="text-center mb-14">
          <div className="text-xs font-bold tracking-widest text-cyan-400 uppercase mb-2">
            Engineered with Kotlin &amp; Jetpack Compose
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Everything You Need to Monitor Your Network
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto mt-3">
            Clean Material 3 dark interface with asynchronous database queries and zero bloat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat) => (
            <div
              key={feat.title}
              className="bg-slate-900/60 border border-white/10 hover:border-cyan-500/40 rounded-2xl p-6 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                {feat.icon}
              </div>
              <h3 className="text-lg font-extrabold text-white mb-2">{feat.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REAL SCREENSHOT GALLERY */}
      <section id="gallery" className="max-w-7xl mx-auto px-6 py-20 border-b border-white/5">
        <div className="text-center mb-12">
          <div className="text-xs font-bold tracking-widest text-purple-400 uppercase mb-2">
            Real Android Screenshots
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
            Inside NetMeterPro
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto mt-2">
            Actual screens captured directly from a physical Android device running v1.0.0.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCREENS.map((screen, idx) => (
            <button
              key={screen.id}
              onClick={() => {
                setActiveIndex(idx);
                document.getElementById("preview")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group text-left bg-slate-900/60 border border-white/10 hover:border-cyan-400/50 rounded-2xl p-4 transition-all cursor-pointer"
            >
              <div className="rounded-xl overflow-hidden bg-[#0B0E14] border border-white/10 mb-4 aspect-[9/16] max-h-[380px] mx-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={screen.image}
                  alt={screen.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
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
      <section id="specs" className="max-w-6xl mx-auto px-6 py-20 border-b border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold text-emerald-300">
              <FiLock />
              <span>100% ON-DEVICE PRIVACY</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
              Built for Transparency &amp; Zero Bloat
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Unlike ad-heavy data monitors that collect device identifiers or request unnecessary Location and Phone State permissions, NetMeterPro runs completely offline with minimal system overhead.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 bg-slate-900/70 border border-white/10 p-3.5 rounded-xl">
                <FiCpu className="text-cyan-400 text-lg mt-0.5 flex-shrink-0" />
                <div className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">Clean Architecture + Room DB:</strong> Off-main-thread flows keep scrolling silky smooth.
                </div>
              </div>
              <div className="flex items-start gap-3 bg-slate-900/70 border border-white/10 p-3.5 rounded-xl">
                <FiBatteryCharging className="text-emerald-400 text-lg mt-0.5 flex-shrink-0" />
                <div className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">Zero Background Network Calls:</strong> Uses 0 bytes of data while monitoring your speed.
                </div>
              </div>
              <div className="flex items-start gap-3 bg-slate-900/70 border border-white/10 p-3.5 rounded-xl">
                <FiWifi className="text-purple-400 text-lg mt-0.5 flex-shrink-0" />
                <div className="text-xs sm:text-sm text-slate-300">
                  <strong className="text-white">No Location or Contacts Access:</strong> Wi-Fi vs Mobile detection works without invasive permissions.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-900/60 border border-white/10 rounded-3xl overflow-hidden">
            <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm font-extrabold text-white">Technical Specifications</span>
              <span className="text-xs font-mono text-cyan-400">v1.0.0 • Release Ready</span>
            </div>
            <div className="divide-y divide-white/5">
              {TECH_SPECS.map((row) => (
                <div key={row.spec} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <div className="text-xs text-slate-400 font-medium">{row.spec}</div>
                    <div className="text-sm font-bold text-white">{row.value}</div>
                  </div>
                  <div className="text-xs text-cyan-300/80 sm:text-right">{row.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-20 border-b border-white/5">
        <div className="text-center mb-12">
          <div className="text-xs font-bold tracking-widest text-cyan-400 uppercase mb-2">
            Got Questions?
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={faq.q}
                className="bg-slate-900/60 border border-white/10 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-800/40"
                >
                  <span className="text-sm sm:text-base font-bold text-white">{faq.q}</span>
                  {isOpen ? (
                    <FiChevronUp className="text-cyan-400 text-lg flex-shrink-0" />
                  ) : (
                    <FiChevronDown className="text-slate-400 text-lg flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section id="get-app" className="max-w-5xl mx-auto px-6 py-20 text-center w-full">
        <div className="bg-gradient-to-b from-cyan-950/40 to-slate-900/80 border border-cyan-500/30 rounded-3xl p-8 md:p-14 shadow-2xl">
          <div className="inline-flex items-center gap-2 bg-cyan-500/15 border border-cyan-500/40 px-3.5 py-1 rounded-full text-xs font-bold text-cyan-300 mb-4">
            <FiZap />
            <span>OFFICIAL ANDROID RELEASE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Take Control of Your Mobile &amp; Wi-Fi Data
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8">
            NetMeterPro (<code>in.gksky.netmeterpro</code>) is preparing for Google Play release. Review our full privacy policy or reach out directly for beta testing access.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/privacy"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-500 text-black px-8 py-4 rounded-xl text-base font-black shadow-xl shadow-cyan-500/25 hover:scale-105 active:scale-95 transition-all"
            >
              <FiShield className="text-xl" />
              <span>View Privacy Policy</span>
            </Link>

            <a
              href="mailto:gagankumar8294@gmail.com?subject=NetMeterPro%20Beta%20%2F%20Support"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 px-7 py-4 rounded-xl text-base font-semibold transition-all"
            >
              <FiMail className="text-cyan-400" />
              <span>Contact Developer</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#03060a] py-12 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden ring-1 ring-cyan-500/40 flex items-center justify-center bg-[#0B0E14]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.png" alt="NetMeterPro Logo" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <div className="text-base font-extrabold text-white flex items-center gap-2">
                <span>NetMeter<span className="text-cyan-400">Pro</span></span>
                <a
                  href="https://gksky.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold text-slate-300 hover:border-cyan-400/40"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/gksky-logo.jpg" alt="GK Sky" className="w-3.5 h-3.5 rounded-full object-cover" />
                  <span>GK Sky</span>
                </a>
              </div>
              <div className="text-[11px] text-slate-400 font-mono">
                A GK Sky Product (Gagan Kumar) &bull; netmeterpro.gksky.in
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <Link href="/privacy" className="hover:text-cyan-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cyan-300 transition-colors">
              Terms of Service
            </Link>
            <a href="https://gksky.in" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
              GK Sky (gksky.in)
            </a>
            <a href="mailto:gagankumar8294@gmail.com" className="hover:text-cyan-300 transition-colors">
              Support
            </a>
          </div>

          <div className="text-xs text-slate-500 text-center md:text-right">
            © 2026 NetMeterPro — A GK Sky Product. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
