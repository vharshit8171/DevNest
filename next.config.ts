import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://i.pinimg.com/736x/6e/f9/8e/6ef98e0b6bf51dc4c72001feb56a8470.jpg"),
      new URL("https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"),
      new URL("https://i.pinimg.com/736x/d1/f7/0b/d1f70b0bd42923d98e1ed84af43f74a0.jpg"),
      new URL("https://i.pinimg.com/736x/1d/86/09/1d8609b162095d7f2e0477e14c79c0d0.jpg"),
      new URL("https://i.pinimg.com/736x/54/19/db/5419db11847945ef5d2be083f2daa4d9.jpg"),
      new URL("https://i.pinimg.com/736x/70/6d/bf/706dbf41fcb54c4d0cf81811b9da1e1b.jpg"),
      new URL("https://img.clerk.com/**"),
    ],
    qualities: [100],
  },
};

export default nextConfig;