// app/page.js
import Link from 'next/link';
import { Code2, Image as ImageIcon } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Indie Tools
      </h1>
      <p className="text-xl text-gray-600 mb-12">
        选择你想使用的工具
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        
        {/* 工具卡片 1: CodeCard */}
        <ToolCard 
          href="/code"
          icon={Code2}
          title="代码卡片生成器"
          description="将代码片段转换为高颜值的社交媒体图片，支持语法高亮和 Mac 窗口风格。"
          color="bg-indigo-500"
        />

        {/* 工具卡片 2: PhotoRadius */}
        <ToolCard 
          href="/photo"
          icon={ImageIcon}
          title="照片圆角工具"
          description="在线快速为图片添加圆角效果，实时预览，高清 PNG 导出。"
          color="bg-pink-500"
        />
      </div>
      
      <p className="mt-16 text-sm text-gray-400">
        由独立开发者构建 (Powered by Next.js & Vercel)
      </p>
    </div>
  );
}

// 辅助组件：工具卡片
function ToolCard({ href, icon: Icon, title, description, color }) {
  return (
    <Link href={href} passHref>
      <div className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 cursor-pointer">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color} text-white mb-4 shadow-lg`}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500">{description}</p>
        <span className="mt-4 inline-block text-indigo-600 font-semibold text-sm">
          立即使用 →
        </span>
      </div>
    </Link>
  );
}
