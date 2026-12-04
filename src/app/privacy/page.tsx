import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  title: "Privacy Policy — NetMeterPro",
  description:
    "Privacy Policy for the NetMeterPro Android application (in.gksky.netmeterpro), detailing on-device network usage processing, permissions, and data handling.",
};

const cardStyle: CSSProperties = {
  background: "rgba(16, 21, 30, 0.82)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  borderRadius: "16px",
  padding: "24px",
  marginBottom: "18px",
};

const headingStyle: CSSProperties = {
  fontSize: "1.125rem",
  fontWeight: 700,
  color: "#00F2FE",
  marginBottom: "10px",
};

const textStyle: CSSProperties = {
  fontSize: "0.95rem",
  lineHeight: 1.7,
  color: "#cbd5e1",
};

const listStyle: CSSProperties = {
  paddingLeft: "20px",
  marginTop: "8px",
  color: "#cbd5e1",
  fontSize: "0.95rem",
  lineHeight: 1.7,
  listStyleType: "disc",
};

export default function PrivacyPolicyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top center, rgba(0, 242, 254, 0.09), transparent 45%), #06090e",
        color: "#f1f5f9",
        padding: "40px 20px 64px",
      }}
    >
      <div style={{ maxWidth: "820px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "28px",
          }}
        >
          <Link
            href="/"
            style={{
              color: "#00F2FE",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "1rem",
            }}
          >
            &larr; Back to NetMeterPro
          </Link>
          <span
            style={{
              color: "#94a3b8",
              fontSize: "0.85rem",
              fontFamily: "monospace",
            }}
          >
            netmeterpro.gksky.in
          </span>
        </div>

        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "8px" }}>
          Privacy Policy
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "28px" }}>
          App: <strong>NetMeterPro</strong> (<code>in.gksky.netmeterpro</code>) &bull; Effective Date: December 4, 2026
        </p>

        <section style={cardStyle}>
          <h2 style={headingStyle}>1. Overview &amp; Zero Data Collection Commitment</h2>
          <p style={textStyle}>
            NetMeterPro (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the app&rdquo;) is developed by GK Sky (Gagan Kumar). NetMeterPro is designed with a strict <strong>100% on-device privacy model</strong>. We do <strong>not</strong> collect, transmit, sell, or store your personal information, browsing history, IP traffic contents, or app usage statistics on any external server.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>2. Information Processed Locally on Your Device</h2>
          <p style={textStyle}>
            All measurements shown in NetMeterPro are computed locally from standard Android operating system APIs and stored solely inside your device&apos;s private app storage (Room SQLite database and DataStore Preferences):
          </p>
          <ul style={listStyle}>
            <li>
              <strong>Real-Time Network Throughput:</strong> Read via Android <code>TrafficStats</code> and <code>ConnectivityManager</code> to calculate live download and upload speeds (B/s, KB/s, MB/s).
            </li>
            <li>
              <strong>Historical &amp; Per-App Byte Totals:</strong> Read via Android <code>NetworkStatsManager</code> (only when you explicitly grant Usage Access) to display daily/hourly Mobile &amp; Wi-Fi byte totals and per-app data consumption. NetMeterPro never inspects packet contents, URLs, or app messages.
            </li>
            <li>
              <strong>Connection Session History:</strong> Records connection type (e.g., Wi-Fi or Cellular), start/end time, and bytes transferred locally so you can review your connection timeline.
            </li>
            <li>
              <strong>PDF Report Exports:</strong> Generated locally on-device using Android&apos;s Storage Access Framework (<code>CreateDocument</code>) only when you manually tap &ldquo;Export PDF Report&rdquo; and choose a save location.
            </li>
          </ul>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>3. Android Permissions &amp; Why They Are Used</h2>
          <ul style={listStyle}>
            <li>
              <strong>Usage Access (<code>PACKAGE_USAGE_STATS</code>) — Optional:</strong> Used strictly to read per-app and historical daily byte counts from <code>NetworkStatsManager</code>.
            </li>
            <li>
              <strong>Notifications (<code>POST_NOTIFICATIONS</code>) &amp; Foreground Service:</strong> Used to display the live network speed ticker in your phone&apos;s status bar and notification shade.
            </li>
            <li>
              <strong>Display Over Other Apps (<code>SYSTEM_ALERT_WINDOW</code>) — Optional:</strong> Used solely when you enable the optional draggable floating speed widget in Settings. NetMeterPro never reads or interacts with content from other apps.
            </li>
            <li>
              <strong>Network State &amp; Wi-Fi State:</strong> Used to detect whether your device is connected over Wi-Fi or Mobile Data without requiring Location permissions.
            </li>
          </ul>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>4. Third-Party Services, Ads &amp; Analytics</h2>
          <p style={textStyle}>
            NetMeterPro contains <strong>no advertising SDKs</strong> and <strong>no third-party user tracking or behavioral analytics SDKs</strong>. Your data never leaves your phone except when you explicitly choose to share or save an exported PDF file yourself.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>5. Data Retention &amp; Deletion</h2>
          <p style={textStyle}>
            Because all data resides locally on your Android device, you have complete control over it at all times. You can delete all stored statistics, preferences, and session logs instantly by clearing app storage in Android Settings or uninstalling NetMeterPro.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>6. Children&apos;s Privacy</h2>
          <p style={textStyle}>
            NetMeterPro is a general network utility application and does not knowingly collect personal information from children under 13 or any other user.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>7. Contact Us</h2>
          <p style={textStyle}>
            If you have any questions about this Privacy Policy or NetMeterPro, please contact us at:{" "}
            <a
              href="mailto:gagankumar8294@gmail.com"
              style={{ color: "#00F2FE", textDecoration: "underline" }}
            >
              gagankumar8294@gmail.com
            </a>{" "}
            or visit{" "}
            <a
              href="https://netmeterpro.gksky.in"
              style={{ color: "#00F2FE", textDecoration: "underline" }}
            >
              https://netmeterpro.gksky.in
            </a>.
          </p>
        </section>
      </div>
    </main>
  );
}
