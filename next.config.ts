import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The vercel.app alias serves the same pages. Send it to the real domain so Google sees one host.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "imperium-solutions-one.vercel.app" }],
        destination: "https://imperiumsolutionsinc.com/:path*",
        permanent: true,
      },
    ];
  },
  // Belt and braces with robots.txt and the admin layout metadata: never index admin or API responses.
  async headers() {
    return [
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
