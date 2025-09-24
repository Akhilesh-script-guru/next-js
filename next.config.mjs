/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "whcqumspzbazucbtgvww.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/cabin-Images/**",
      },
    ],
  },
  // output: "export",
};

export default nextConfig;
