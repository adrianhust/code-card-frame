import { Inter } from "next/font/google";
import "../globals.css"; // 👈 这里引入全局样式，包括 Tailwind

// 加载 Google 字体 (可选，但推荐)
const inter = Inter({ subsets: ["latin"] });

// --- SEO 配置 (Indie Hacker 必做) ---
export const metadata = {
  title: "CodeCard - 生成高颜值代码卡片",
  description: "专为独立开发者设计的代码分享工具。几秒钟将代码转化为精美的社交媒体图片。",
  keywords: ["代码截图", "代码美化", "Code Snippet", "Developer Tools"],
  openGraph: {
    title: "CodeCard - 生成高颜值代码卡片",
    description: "让你的代码分享脱颖而出。",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} bg-gray-50`}>
        {/* children 代表了 page.js 的内容。
           Next.js 会自动把页面内容注入到这里。
        */}
        {children}
      </body>
    </html>
  );
}
