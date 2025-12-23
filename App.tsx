
import React, { useState, useCallback, useEffect } from 'react';
import { DiagramEditor } from './components/DiagramEditor';
import { DiagramPreview } from './components/DiagramPreview';
import { Header } from './components/Header';
import { Download, Copy, RefreshCw, FileText, Layers } from 'lucide-react';
import * as htmlToImage from 'html-to-image';

const INITIAL_CONTENT = `sequenceDiagram
    participant User as Jenkins/用户
    participant Script as archive.shell
    participant Git as Git仓库
    participant H5 as H5配置
    participant Xcode as Xcode项目
    participant Fastlane as Fastlane
    participant Store as App Store
    
    User->>Script: 触发打包
    Script->>Script: cleanFolder清理环境
    Script->>Git: 切换到目标分支
    Git-->>Script: 最新代码
    
    Script->>H5: 读取buildLog.json
    H5-->>Script: 返回配置参数
    Script->>Script: 验证post_task
    
    Script->>Xcode: 清理DerivedData
    Script->>Script: 修改Podfile
    Script->>Script: pod install重试
    
    Script->>Xcode: 修改Info.plist
    Script->>Xcode: 更新版本号
    Script->>Xcode: 修改手表配置
    Script->>Xcode: 替换H5资源包
    
    Script->>Git: 下载证书仓库
    Git-->>Script: 证书和PP文件
    
    Script->>Script: 生成Fastfile
    Script->>Fastlane: 执行fastlane打包
    
    Fastlane->>Xcode: 配置签名
    Fastlane->>Xcode: 编译项目
    Xcode-->>Fastlane: 生成IPA
    
    alt 上线包且upload_store=true
        Fastlane->>Store: 上传TestFlight
        Store-->>Fastlane: 上传成功
    end
    
    Fastlane-->>Script: 打包完成
    
    alt Release版本
        Script->>Git: 自动打Tag
    end
    
    Script-->>User: 返回IPA文件`;

export default function App() {
  const [content, setContent] = useState(INITIAL_CONTENT);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scale, setScale] = useState(4); // Default to high resolution (4x)

  const handleDownload = async () => {
    const node = document.getElementById('diagram-canvas');
    if (!node) return;
    
    setIsProcessing(true);
    try {
      // Use higher pixelRatio for better resolution
      const dataUrl = await htmlToImage.toJpeg(node, { 
        backgroundColor: '#ffffff',
        quality: 1,
        pixelRatio: scale
      });
      const link = document.createElement('a');
      link.download = `sequence-diagram-${Date.now()}.jpg`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download image', err);
      alert('下载失败，请检查浏览器权限');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopy = async () => {
    const node = document.getElementById('diagram-canvas');
    if (!node) return;

    setIsProcessing(true);
    try {
      const blob = await htmlToImage.toBlob(node, { 
        backgroundColor: '#ffffff',
        pixelRatio: scale
      });
      if (blob) {
        const item = new ClipboardItem({ 'image/png': blob });
        await navigator.clipboard.write([item]);
        alert('图片已以高分辨率复制到剪贴板');
      }
    } catch (err) {
      console.error('Failed to copy image', err);
      alert('复制失败，请手动截图或下载');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('确定要重置为默认内容吗？')) {
      setContent(INITIAL_CONTENT);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto p-4 lg:p-8 flex flex-col lg:flex-row gap-6">
        {/* Left Side: Editor */}
        <div className="w-full lg:w-5/12 flex flex-col gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col flex-1">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <FileText size={18} />
                <span>Mermaid 编辑器</span>
              </div>
              <button 
                onClick={handleReset}
                className="text-slate-400 hover:text-indigo-600 transition-colors"
                title="重置"
              >
                <RefreshCw size={16} />
              </button>
            </div>
            <DiagramEditor 
              value={content} 
              onChange={setContent} 
              error={error}
            />
          </div>
        </div>

        {/* Right Side: Preview & Actions */}
        <div className="w-full lg:w-7/12 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-800">渲染预览</h2>
            <div className="flex flex-wrap items-center gap-2">
              {/* Resolution Selector */}
              <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2 py-1 shadow-sm mr-2">
                <Layers size={14} className="text-slate-400" />
                <span className="text-xs font-medium text-slate-500">清晰度:</span>
                <select 
                  value={scale} 
                  onChange={(e) => setScale(Number(e.target.value))}
                  className="text-xs font-bold text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value={1}>1x (普通)</option>
                  <option value={2}>2x (清晰)</option>
                  <option value={3}>3x (高清)</option>
                  <option value={4}>4x (超清)</option>
                  <option value={6}>6x (极致)</option>
                </select>
              </div>

              <button
                onClick={handleCopy}
                disabled={isProcessing || !!error}
                className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 text-slate-700 text-sm rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                <Copy size={16} />
                <span className="hidden sm:inline">复制图片</span>
              </button>
              <button
                onClick={handleDownload}
                disabled={isProcessing || !!error}
                className="inline-flex items-center gap-2 px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
              >
                <Download size={16} />
                <span className="hidden sm:inline">下载 JPG</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex-1 overflow-auto flex flex-col min-h-[500px]">
            <DiagramPreview 
              content={content} 
              onError={setError}
            />
          </div>
          
          <div className="flex items-center justify-between px-1">
            <div className="text-xs text-slate-400 italic">
              * 提示：清晰度越高，生成图片的时间越长。
            </div>
            <div className="text-xs font-mono text-slate-400">
              Scale: {scale}x
            </div>
          </div>
        </div>
      </main>

      <footer className="p-4 text-center text-slate-400 text-sm border-t border-slate-100">
        Mermaid Sequence Tool © 2024 - 基于 React & Mermaid.js
      </footer>
    </div>
  );
}
