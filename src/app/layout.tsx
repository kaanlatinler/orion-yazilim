import React from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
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

export const metadata = {
  title: "Orion Yazılım | Kurumsal Web Sistemleri, SaaS & Otomasyon Çözümleri",
  description:
    "İşletmeniz için yüksek performanslı kurumsal web platformları, özel SaaS ürünleri ve iş süreci otomasyonları geliştiriyoruz.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="bg-white text-slate-900 antialiased selection:bg-blue-600 selection:text-white">
        <AntdRegistry>
          <ConfigProvider theme={orionTheme} locale={trTR}>
            <App>{children}</App>
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
