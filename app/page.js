"use client";

import React, { useState, useRef, useCallback } from "react";
import { toPng } from "html-to-image";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus, atomDark, dracula, tomorrow } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Download, Palette, Code2, RefreshCw, CheckCircle2, Type, LayoutTemplate, Layers, FileText } from "lucide-react";
import { Inter } from 'next/font/google';

// 加载 Inter 字体
const inter = Inter({ subsets: ['latin'] });

// --- 配置常量 ---
const BACKGROUNDS = [
  { name: "Cotton Candy", class: "bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400" },
  { name: "Midnight City", class: "bg-gradient-to-br from-gray-700 via-gray-900 to-black" },
  { name: "Sunset Vibes", class: "bg-gradient-to-br from-orange-400 to-rose-400" },
  { name: "Ocean Blue", class: "bg-gradient-to-br from-sky-400 to-blue-600" },
  { name: "Forest", class: "bg-gradient-to-br from-teal-400 to-emerald-600" },
  { name: "Deep Space", class: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-purple-900 to-violet-900" },
];

const LANGUAGES = ["javascript", "python", "typescript", "java", "go", "rust", "sql", "css", "json", "markdown", "html"];
const THEMES = { "VS Code": vscDarkPlus, "Atom Dark": atomDark, "Dracula": dracula, "Tomorrow": tomorrow };

export default function CodeCardMVP() {
  // --- 状态管理 ---
  const [code, setCode] = useState(`// Welcome to CodeCard!\nfunction createMagic() {\n  console.log("✨ Turning code into art.");\n  return "Ready to share!";\n}`);
  
  // ✨ 新增：窗口标题状态
  const [fileName, setFileName] = useState("App.js"); 
  
  const [language, setLanguage] = useState("javascript");
  const [selectedTheme, setSelectedTheme] = useState("VS Code");
  const [selectedBg, setSelectedBg] = useState(BACKGROUNDS[5]); 
  const [padding, setPadding] = useState(64);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const cardRef = useRef(null);

  const handleExport = useCallback(async () => {
    if (!cardRef.current || isExporting) return;
    setIsExporting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 200)); 
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 3, cacheBust: true });
      const link = document.createElement("a");
      link.download = `${fileName.split('.')[0] || 'codecard'}-${Date.now()}.png`; // 下载文件名也用标题
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
      alert("导出失败，请重试。");
    } finally {
      setIsExporting(false);
    }
  }, [isExporting, fileName]); // 依赖项加入了 fileName

  return (
    <div className={`min-h-screen bg-[#F3F4F6] text-gray-900 ${inter.className}`}>
      {/* --- 顶部导航栏 --- */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-blue-600 to-violet-600 p-2 rounded-xl shadow-sm">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">CodeCard</h1>
          </div>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm ${
              isExporting 
                ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                : "bg-gray-900 text-white hover:bg-gray-800 hover:shadow hover:-translate-y-0.5 active:translate-y-0"
            }`}
          >
            {isExporting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            {isExporting ? "处理中..." : "导出图片"}
          </button>
        </div>
      </header>

      {/* --- 主内容区 --- */}
      <main className="max-w-[1400px] mx-auto px-6 py-8 h-[calc(100vh-4rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* --- 左侧：控制面板 --- */}
          <div className="lg:col-span-4 bg-white rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] border border-gray-100 p-6 overflow-y-auto custom-scrollbar flex flex-col gap-8">
            
            {/* 内容配置区 */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 mb-3 text-gray-900 font-semibold">
                <Code2 className="w-5 h-5 text-blue-600" /> 内容编辑
              </div>
              
              {/* ✨ 新增：文件名输入框 */}
              <div>
                 <label className="text-xs font-medium text-gray-500 flex items-center gap-1.5 mb-1.5">
                    <FileText className="w-3.5 h-3.5" /> 窗口标题
                 </label>
                 <input 
                   type="text" 
                   value={fileName}
                   onChange={(e) => setFileName(e.target.value)}
                   className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                   placeholder="例如: auth.ts"
                 />
              </div>

              <div className="relative group">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full h-48 p-4 text-sm font-mono bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none transition-all group-hover:border-gray-300"
                  placeholder="在此处粘贴代码..."
                  spellCheck="false"
                />
                <div className="absolute bottom-3 right-3 text-xs text-gray-400 pointer-events-none">
                  {code.length} chars
                </div>
              </div>
            </section>

            <hr className="border-gray-100" />

            {/* 样式配置 */}
            <section className="space-y-6">
              <div className="flex items-center gap-2 text-gray-900 font-semibold">
                <Palette className="w-5 h-5 text-violet-600" /> 风格设置
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-500 flex items-center gap-1.5"><Type className="w-3.5 h-3.5" />语言</label>
                  <select value={language} onChange={(e) => setLanguage(e.target.value)} className="control-select">{LANGUAGES.map(l=><option key={l} value={l}>{l}</option>)}</select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-500 flex items-center gap-1.5"><Layers className="w-3.5 h-3.5" />主题</label>
                  <select value={selectedTheme} onChange={(e) => setSelectedTheme(e.target.value)} className="control-select">{Object.keys(THEMES).map(t=><option key={t} value={t}>{t}</option>)}</select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-500 block">背景与氛围</label>
                <div className="grid grid-cols-6 gap-3">
                  {BACKGROUNDS.map((bg, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedBg(bg)}
                      className={`aspect-square rounded-xl shadow-sm transition-all hover:scale-105 hover:shadow-md ${bg.class} ${selectedBg.name === bg.name ? "ring-2 ring-offset-2 ring-blue-600 scale-105 shadow-md" : "ring-1 ring-black/5"}`}
                      title={bg.name}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-xs font-medium text-gray-500 flex items-center gap-1.5"><LayoutTemplate className="w-3.5 h-3.5" />画布边距</label>
                  <span className="text-xs font-mono text-gray-400">{padding}px</span>
                </div>
                <input type="range" min="32" max="128" step="8" value={padding} onChange={(e) => setPadding(Number(e.target.value))} className="control-range" />
              </div>
              
              <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-xl border border-gray-200">
                 <span className="text-sm font-medium text-gray-700">显示行号</span>
                 <button onClick={() => setShowLineNumbers(!showLineNumbers)} className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-300 focus:outline-none ${showLineNumbers ? 'bg-blue-600' : 'bg-gray-300'}`}>
                    <div className={`bg-white w-4 h-4 rounded-full shadow-sm transform transition-transform duration-300 ${showLineNumbers ? 'translate-x-6' : ''}`} />
                 </button>
              </div>
            </section>
          </div>

          {/* --- 右侧：实时预览 --- */}
          <div className="lg:col-span-8 bg-[#E5E7EB] rounded-3xl border border-[#D1D5DB] flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-0 opacity-[0.15]" style={{ backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' }} />

            <div className="overflow-auto max-w-full max-h-full p-8 custom-scrollbar z-10 flex items-center justify-center w-full h-full">
              <div ref={cardRef} style={{ padding: `${padding}px` }} className={`transition-all duration-500 ease-out ${selectedBg.class} rounded-2xl shadow-2xl flex items-center justify-center min-w-[min(600px,100%)]`}>
                
                {/* macOS 窗口主体 */}
                <div className="w-full bg-[#1E1E1E]/95 backdrop-blur-xl rounded-xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] ring-1 ring-white/10">
                  {/* 窗口标题栏 */}
                  <div className="bg-[#2D2D2D] px-4 py-3 flex items-center justify-between border-b border-white/5">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-[#FF605C]" />
                      <div className="w-3 h-3 rounded-full bg-[#FFBD44]" />
                      <div className="w-3 h-3 rounded-full bg-[#00CA4E]" />
                    </div>
                    
                    {/* ✨ 修改：这里现在显示 fileName 变量 */}
                    <div className="text-xs font-medium text-gray-400/80 font-mono text-center absolute left-0 right-0 mx-auto pointer-events-none">
                      {fileName || "Untitled"}
                    </div>
                    
                    <div className="w-11" />
                  </div>

                  {/* 代码区域 */}
                  <SyntaxHighlighter
                    language={language}
                    style={THEMES[selectedTheme]}
                    showLineNumbers={showLineNumbers}
                    customStyle={{ background: 'transparent', padding: '24px', margin: 0, fontSize: '14px', lineHeight: '1.6', fontFamily: '"Fira Code", monospace' }}
                    lineNumberStyle={{ minWidth: "3em", paddingRight: "1em", color: "#6e7681", textAlign: "right", userSelect: "none" }}
                  >
                    {code}
                  </SyntaxHighlighter>

                  {/* 底部水印 */}
                  <div className="bg-[#1E1E1E] px-5 py-2.5 border-t border-white/5 flex justify-end">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-500 uppercase tracking-wider opacity-70">
                       <CheckCircle2 className="w-3 h-3" /> CodeCard.dev
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
      
      <style jsx global>{`
        .control-select { @apply w-full p-2.5 bg-white border border-gray-200 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none cursor-pointer; background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e"); background-position: right 0.5rem center; background-repeat: no-repeat; background-size: 1.5em 1.5em; padding-right: 2.5rem; }
        .control-range { @apply w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600; }
        .control-range::-webkit-slider-thumb { @apply w-4 h-4 bg-blue-600 rounded-full appearance-none shadow-sm transition-transform hover:scale-110; }
      `}</style>
    </div>
  );
}
