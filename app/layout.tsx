import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { APPLY_SAVED_THEME } from "./theme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "코디 추천",
  description: "일정과 날씨에 맞는 코디를 이유와 함께 추천합니다",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The inline script sets the saved 화면 모드 before the first paint, so a
    // 다크 모드 user never sees a flash of the light screen.
    <html
      lang="ko"
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPLY_SAVED_THEME }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
