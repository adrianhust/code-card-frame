import Link from 'next/link';
import { Code2, Image as ImageIcon, Home } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-gray-900 hover:text-indigo-600 transition-colors">
          <Home className="w-5 h-5 text-indigo-600" />
          Indie Tools
        </Link>
        
        <nav className="flex items-center space-x-4">
          <Link href="/code" className="text-gray-600 hover:text-indigo-600 flex items-center gap-1.5 font-medium transition-colors">
            <Code2 className="w-4 h-4" /> CodeCard
          </Link>
          <Link href="/photo" className="text-gray-600 hover:text-pink-600 flex items-center gap-1.5 font-medium transition-colors">
            <ImageIcon className="w-4 h-4" /> PhotoRadius
          </Link>
        </nav>
      </div>
    </header>
  );
}
