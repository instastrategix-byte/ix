/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  // Retired placeholder posts → their closest replacements in the article library.
  async redirects() {
    return [
      { source: "/blog/technical-seo-checklist-2026", destination: "/blog/technical-seo-audit-framework", permanent: true },
      { source: "/blog/scaling-google-ads-profitably", destination: "/blog/performance-marketing-roi", permanent: true },
      { source: "/blog/conversion-first-web-design", destination: "/blog/high-converting-business-website", permanent: true },
      { source: "/blog/ai-agents-that-actually-convert", destination: "/blog/ai-agents-vs-chatbots", permanent: true },
    ];
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
