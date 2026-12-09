/** @type {import('next').NextConfig} */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  // `STATIC_EXPORT=1 npm run build` produces a portable static site in /out
  ...(isExport ? { output: "export", assetPrefix: "." } : {}),
};

export default nextConfig;
