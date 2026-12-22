import type { NextConfig } from "next";

// Security headers. Safe hardening for the whole site, plus a strict
// Content-Security-Policy on /admin, where the dashboard keeps the GitHub token.
const baseHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

// The dashboard only loads its own code and talks to GitHub. Lock it to that.
const adminCsp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob: https://raw.githubusercontent.com https://*.githubusercontent.com",
  "connect-src 'self' https://api.github.com",
].join("; ");

const config: NextConfig = {
  reactStrictMode: true,
  // The dashboard lives in public/admin/index.html.
  async redirects() {
    return [{ source: "/admin", destination: "/admin/index.html", permanent: false }];
  },
  async headers() {
    return [
      { source: "/:path*", headers: baseHeaders },
      { source: "/admin/:path*", headers: [{ key: "Content-Security-Policy", value: adminCsp }] },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "image.mux.com" },
    ],
  },
};

export default config;
