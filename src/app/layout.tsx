import React from "react";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { App, ConfigProvider } from "antd";
import trTR from "antd/locale/tr_TR";
import { orionTheme } from "@/lib/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
});

export const metadata = {
  title: "Orion Development | Web, SaaS & Otomasyon",
  description:
    "Orion Development; işletmeler için özel web platformları, SaaS ürünleri ve iş süreci otomasyonları tasarlayan ve geliştiren yazılım şirketi.",
};

export const viewport = {
  themeColor: "#05070f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}>
      <body className="bg-white text-slate-900 antialiased font-sans">
        <AntdRegistry layer>
          <ConfigProvider theme={orionTheme} locale={trTR}>
            <App>{children}</App>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
