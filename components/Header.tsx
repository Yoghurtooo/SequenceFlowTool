
import React from 'react';
import { Share2 } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <Share2 size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">SequenceFlow</h1>
            <p className="text-xs text-slate-500 font-medium">Mermaid 时序图转换工具</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <a href="https://mermaid.js.org/syntax/sequenceDiagram.html" target="_blank" rel="noreferrer" className="text-sm text-slate-600 hover:text-indigo-600 font-medium transition-colors">
            Mermaid 文档
          </a>
          <div className="h-4 w-[1px] bg-slate-200"></div>
          <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded font-bold uppercase tracking-wider">
            v1.0.0
          </span>
        </div>
      </div>
    </header>
  );
};
