import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";

export const metadata: Metadata = {
  title: "Terms of Service — NetMeterPro",
  description:
    "Terms of Service for the NetMeterPro Android application (in.gksky.netmeterpro) published by GK Sky.",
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

export default function TermsOfServicePage() {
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
          <Link
            href="/privacy"
            style={{
              color: "#94a3b8",
              textDecoration: "none",
              fontSize: "0.9rem",
            }}
          >
            Privacy Policy
          </Link>
        </div>

        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "8px" }}>
          Terms of Service
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "28px" }}>
          App: <strong>NetMeterPro</strong> (<code>in.gksky.netmeterpro</code>) &bull; Effective Date: December 4, 2026
        </p>

        <section style={cardStyle}>
          <h2 style={headingStyle}>1. Acceptance of Terms</h2>
          <p style={textStyle}>
            By downloading, installing, or using <strong>NetMeterPro</strong> (&ldquo;the App&rdquo;), provided by GK Sky (Gagan Kumar), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the App.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>2. License &amp; Intended Use</h2>
          <p style={textStyle}>
            GK Sky grants you a personal, non-exclusive, non-transferable, revocable license to use NetMeterPro on compatible Android devices for monitoring your own network speeds, data consumption, and local connection session history.
          </p>
          <ul style={listStyle}>
            <li>You may not reverse-engineer, redistribute, or resell the App except as permitted by applicable law.</li>
            <li>Optional features such as per-app data statistics and the floating overlay widget require granting the corresponding Android system permissions on your device.</li>
          </ul>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>3. Accuracy of Network Measurements</h2>
          <p style={textStyle}>
            NetMeterPro displays traffic statistics reported locally by your Android operating system (<code>TrafficStats</code> and <code>NetworkStatsManager</code>). While we strive for accuracy, carrier billing totals may differ slightly from operating system counters due to ISP rounding, tethering, or billing-cycle boundaries. NetMeterPro is provided as an informational tool and should not be relied upon as an official carrier invoice.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>4. Privacy</h2>
          <p style={textStyle}>
            Your use of NetMeterPro is also governed by our{" "}
            <Link href="/privacy" style={{ color: "#00F2FE", textDecoration: "underline" }}>
              Privacy Policy
            </Link>
            . All usage metrics and session logs remain locally on your device.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>5. Disclaimer &amp; Limitation of Liability</h2>
          <p style={textStyle}>
            The App is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any kind, express or implied. To the maximum extent permitted by applicable law, GK Sky shall not be liable for any indirect, incidental, or consequential damages, including mobile carrier overage charges, arising from your use or inability to use the App.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>6. Changes &amp; Contact</h2>
          <p style={textStyle}>
            We may update these Terms of Service from time to time. Continued use of the App after updates constitutes acceptance of the revised terms. Questions may be sent to{" "}
            <a
              href="mailto:gagankumar8294@gmail.com"
              style={{ color: "#00F2FE", textDecoration: "underline" }}
            >
              gagankumar8294@gmail.com
            </a>{" "}
            or via{" "}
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
