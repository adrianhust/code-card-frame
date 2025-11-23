import { Inter } from "next/font/google";
import "./globals.css";
// 使用 @/components/Header 别名导入，需要 jsconfig.json 支持
import Header from "../components/Header"; 

// 定义 Inter 字体实例 (修复 ReferenceError)
const inter = Inter({ subsets: ["latin"] }); 

export const metadata = {
  title: "Indie Tools - 独立开发者工具套件",
  description: "一个包含代码卡片、照片圆角等实用小工具的集合。",
  
  // PWA 配置
  manifest: "/manifest.json", 
  icons: {
    apple: "/icon-192x192.png", 
  },
  
  keywords: ["独立开发", "代码工具", "图片美化", "PWA"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      {/* 应用 Inter 字体和全局背景色 */}
      <body className={`${inter.className} bg-gray-50`}>
        {/* 通用头部导航栏 */}
        <Header />
        
        {/* 页面内容 */}
        <main className="pt-4 pb-12">
          {children}
        </main>
      </body>
    </html>
  );
}
