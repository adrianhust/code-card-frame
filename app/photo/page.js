"use client";

import React, { useState, useRef, useCallback } from "react";
import { toPng } from "html-to-image";
import { Upload, CornerRightUp, Download, Image as ImageIcon, Sparkles } from "lucide-react";

// --- 主应用组件 ---
export default function PhotoRadius() {
  const [imageUrl, setImageUrl] = useState(null);
  const [borderRadius, setBorderRadius] = useState(16); // 默认圆角值
  const [isProcessing, setIsProcessing] = useState(false);
  const imagePreviewRef = useRef(null); // 用于截图的引用

  // --- 文件上传处理 ---
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // 使用 FileReader 将文件转换为 Data URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // --- 导出处理 (复用 CodeCard 的 html-to-image 逻辑) ---
  const handleExport = useCallback(async () => {
    if (!imagePreviewRef.current || isProcessing) return;

    setIsProcessing(true);
    try {
      // 截图预览区域，并设置高像素密度 (pixelRatio: 3) 保证图片清晰
      const dataUrl = await toPng(imagePreviewRef.current, { 
        pixelRatio: 3, 
        cacheBust: true,
        backgroundColor: 'transparent' // 确保背景透明，只保留圆角后的图片
      });
      
      const link = document.createElement("a");
      link.download = `photo-radius-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

    } catch (err) {
      console.error("Export failed:", err);
      alert("图片导出失败，请重试。");
    } finally {
      setIsProcessing(false);
    }
  }, [isProcessing]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      
      {/* --- 顶部 Header --- */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold flex items-center gap-2 text-indigo-600">
            <Sparkles className="w-5 h-5" /> PhotoRadius
          </h1>
          
          <button
            onClick={handleExport}
            disabled={!imageUrl || isProcessing}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-md ${
              !imageUrl || isProcessing
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95"
            }`}
          >
            <Download className="w-4 h-4" />
            {isProcessing ? "处理中..." : "导出圆角照片"}
          </button>
        </div>
      </header>

      {/* --- 主内容区 --- */}
      <main className="max-w-6xl mx-auto p-8 pt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- 左侧：控制面板 --- */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-lg border border-gray-100 h-fit sticky top-20">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <CornerRightUp className="w-5 h-5 text-indigo-600" /> 效果设置
          </h2>
          
          {/* 1. 上传按钮 */}
          <div className="mb-8">
            <label htmlFor="file-upload" className="w-full h-16 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 transition-colors bg-gray-50">
              <Upload className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-600 mt-1">
                {imageUrl ? "点击更换照片" : "点击上传照片"}
              </span>
            </label>
            <input id="file-upload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </div>

          {/* 2. 圆角滑块 */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label htmlFor="radius-slider" className="text-sm font-medium text-gray-700">
                圆角大小 (Radius)
              </label>
              <span className="text-lg font-mono text-indigo-600">{borderRadius}px</span>
            </div>
            
            <input
              id="radius-slider"
              type="range"
              min="0"
              max="200"
              step="4"
              value={borderRadius}
              onChange={(e) => setBorderRadius(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              disabled={!imageUrl}
            />
          </div>
        </div>

        {/* --- 右侧：预览区 (占2列) --- */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-xl flex items-center justify-center min-h-[500px] border-4 border-dashed border-indigo-100">
          
          {imageUrl ? (
            // 有照片时显示预览
            <div className="w-full flex justify-center">
              <div 
                ref={imagePreviewRef} 
                className="shadow-2xl max-w-full"
                style={{ 
                  borderRadius: `${borderRadius}px`, // 动态应用圆角
                  overflow: 'hidden', 
                  maxWidth: '500px',
                  // 确保预览容器能被 html-to-image 正确截图，且圆角生效
                  transition: 'border-radius 0.3s ease-out'
                }}
              >
                <img 
                  src={imageUrl} 
                  alt="Preview" 
                  className="w-full h-auto object-cover block"
                />
              </div>
            </div>
          ) : (
            // 没有照片时显示占位符
            <div className="text-center text-gray-500">
              <ImageIcon className="w-12 h-12 mx-auto mb-4" />
              <p className="text-xl font-medium">请上传一张照片开始处理</p>
              <p className="text-sm mt-2">支持 PNG, JPG 等格式</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
