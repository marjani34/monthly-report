import type { Metadata } from "next";
import localFont from "next/font/local";
import Navigation from "@/components/Navigation";
import "./globals.css";

const yekanBakh = localFont({
  src: [
    {
      path: "../../public/fonts/YekanBakhPro/YekanBakh_Pro/Yekan Bakh Family/Webfonts/fonts/woff2/YekanBakh-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../public/fonts/YekanBakhPro/YekanBakh_Pro/Yekan Bakh Family/Webfonts/fonts/woff2/YekanBakh-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/YekanBakhPro/YekanBakh_Pro/Yekan Bakh Family/Webfonts/fonts/woff2/YekanBakh-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/YekanBakhPro/YekanBakh_Pro/Yekan Bakh Family/Webfonts/fonts/woff2/YekanBakh-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/YekanBakhPro/YekanBakh_Pro/Yekan Bakh Family/Webfonts/fonts/woff2/YekanBakh-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/YekanBakhPro/YekanBakh_Pro/Yekan Bakh Family/Webfonts/fonts/woff2/YekanBakh-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/YekanBakhPro/YekanBakh_Pro/Yekan Bakh Family/Webfonts/fonts/woff2/YekanBakh-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-yekan-bakh",
  display: "swap",
});

export const metadata: Metadata = {
  title: "گزارش ماهانه",
  description: "داشبورد مدرن گزارش ماهانه با Next.js و Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body
        className={`${yekanBakh.variable} font-yekan antialiased`}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}
