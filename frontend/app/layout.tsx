import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "MINGLE 90 · 90 天生存口语",
  description:
    "韩语 / 英语 90 天听说读私教。盲听对话、即时纠错、认读点词与免打字语音输入。",
  applicationName: "MINGLE 90",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "MINGLE 90",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f5f0e7",
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    document.documentElement.dataset.theme =
      stored === "dark" || stored === "light" ? stored : "light";
  } catch (_) {}
  try {
    var cap = window.Capacitor;
    var isNative = false;
    if (cap) {
      if (typeof cap.isNativePlatform === "function") {
        isNative = Boolean(cap.isNativePlatform());
      } else if (typeof cap.getPlatform === "function") {
        isNative = cap.getPlatform() !== "web";
      }
    }
    if (isNative) {
      document.documentElement.classList.add("capacitor-native");
    }
  } catch (_) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
