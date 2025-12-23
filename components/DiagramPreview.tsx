
import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

interface DiagramPreviewProps {
  content: string;
  onError: (error: string | null) => void;
}

// Initialize mermaid once
mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'Inter, sans-serif',
  sequence: {
    diagramMarginX: 50,
    diagramMarginY: 10,
    actorMargin: 50,
    width: 150,
    height: 65,
    boxMargin: 10,
    boxTextMargin: 5,
    noteMargin: 10,
    messageMargin: 35,
    mirrorActors: true,
    addMessages: true,
    useMaxWidth: true,
  }
});

export const DiagramPreview: React.FC<DiagramPreviewProps> = ({ content, onError }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');

  useEffect(() => {
    const renderDiagram = async () => {
      if (!content.trim()) {
        setSvg('');
        onError(null);
        return;
      }

      try {
        // Create a unique ID for each render to avoid conflicts
        const id = `mermaid-diagram-${Math.random().toString(36).substring(7)}`;
        
        // Parse it first to catch errors
        const valid = await mermaid.parse(content).catch(err => {
            throw err;
        });

        if (valid) {
          const { svg: renderedSvg } = await mermaid.render(id, content);
          setSvg(renderedSvg);
          onError(null);
        }
      } catch (err: any) {
        console.error('Mermaid Render Error:', err);
        // Extract a clean message
        const errorMessage = err.message || '无效的 Mermaid 语法';
        onError(errorMessage);
        // We don't clear the SVG here to keep the last good render or show an empty state handled by parent
      }
    };

    const timer = setTimeout(renderDiagram, 300);
    return () => clearTimeout(timer);
  }, [content, onError]);

  return (
    <div className="flex-1 flex items-center justify-center p-8 overflow-auto min-h-full">
      {svg ? (
        <div 
          id="diagram-canvas" 
          className="bg-white p-8 rounded shadow-sm border border-slate-50 transition-all duration-300"
          dangerouslySetInnerHTML={{ __html: svg }} 
        />
      ) : (
        <div className="text-slate-400 text-center">
          <div className="animate-pulse flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
               <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <span>正在等待输入或渲染...</span>
          </div>
        </div>
      )}
    </div>
  );
};
