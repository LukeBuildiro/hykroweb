import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.hykro.cz" },
      { protocol: "https", hostname: "pujcovna.hykro.cz" },
    ],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Přesměrování hlavních URL ze starého webu na nové
    return [
      { source: "/vozidla/nove", destination: "/nove-vozy/", permanent: true },
      { source: "/vozidla/ojete", destination: "/ojete-vozy/", permanent: true },
      { source: "/nove-karavany", destination: "/nove-vozy/", permanent: true },
      { source: "/ojete-karavany", destination: "/ojete-vozy/", permanent: true },
      { source: "/vyrobci-vozu", destination: "/znacky/", permanent: true },
      { source: "/vyrobci-vozu/:brand", destination: "/znacky/:brand/", permanent: true },
      { source: "/poradime/:path*", destination: "/poradna/", permanent: true },
      { source: "/servis/:path+", destination: "/servis/", permanent: true },
      { source: "/sluzby/vykup-a-komisni-prodej", destination: "/vykup-a-komisni-prodej/", permanent: true },
      { source: "/sluzby/vykup-ojetin", destination: "/vykup-a-komisni-prodej/", permanent: true },
      { source: "/sluzby/financovani", destination: "/financovani/", permanent: true },
      { source: "/sluzby/pojisteni", destination: "/financovani/", permanent: true },
      { source: "/sluzby/prodlouzena-zaruka", destination: "/financovani/", permanent: true },
    ];
  },
};

export default nextConfig;
