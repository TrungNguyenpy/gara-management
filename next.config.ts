import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Thử đặt trực tiếp ở đây
  allowedDevOrigins: ['192.168.2.2'], 
  experimental: {
    // các cấu hình experimental khác nếu có
  },
};
export default nextConfig;