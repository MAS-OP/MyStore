import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // تجاهل أخطاء الأنواع أثناء البناء
    ignoreBuildErrors: true,
  },
  eslint: {
    // تجاهل أخطاء التنسيق أثناء البناء
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;