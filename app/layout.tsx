import type { Metadata } from "next";
import { Gaegu, Geist_Mono, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

/*
  Next.js가 미리 받기(preload)로 허용하는 Noto Sans KR subset은 latin입니다.
  한글 글립은 같은 서체 CSS의 unicode-range로 함께 내려받습니다.
  variable은 CSS 변수만 만들고, 본문 서체는 globals.css의 font-sans가 적용합니다.
*/
const notoSansKr = Noto_Sans_KR({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const gaegu = Gaegu({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-logo",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "레슨노트 | 배움과 연습, 그리고 나의 성장",
  description:
    "레슨에서 배운 내용과 혼자 연습하는 과정을 연결하고, 보이지 않던 나의 성장을 발견하는 기록 서비스.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${gaegu.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
