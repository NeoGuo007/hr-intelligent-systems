import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "宇融智能 | 四足机器人与智驭无人机管理平台",
    description:
      "江苏宇融空间智能面向行业客户提供四足机器人、无人机管理平台、系统集成与项目交付。",
    icons: { icon: "/favicon.svg" },
    openGraph: {
      title: "宇融智能 | 四足机器人与智驭无人机管理平台",
      description: "连接空中与地面，让技术交付到现场。",
      type: "website",
      images: [{ url: `${origin}/images/t01-terrain.webp`, width: 2000, height: 1126, alt: "宇融智能四足机器人行业解决方案" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "宇融智能 | 四足机器人与智驭无人机管理平台",
      description: "连接空中与地面，让技术交付到现场。",
      images: [`${origin}/images/t01-terrain.webp`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
