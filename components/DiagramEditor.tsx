
import React from 'react';

interface DiagramEditorProps {
  value: string;
  onChange: (value: string) => void;
  error: string | null;
}

export const DiagramEditor: React.FC<DiagramEditorProps> = ({ value, onChange, error }) => {
  return (
    <div className="flex-1 flex flex-col relative min-h-[400px]">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full h-full p-4 code-font text-sm text-slate-800 bg-transparent resize-none focus:outline-none flex-1 leading-relaxed ${
          error ? 'bg-red-50/30' : ''
        }`}
        spellCheck={false}
        placeholder="在这里输入 sequenceDiagram 内容..."
      />
      {error && (
        <div className="absolute bottom-4 left-4 right-4 p-3 bg-red-100 border border-red-200 text-red-700 text-xs rounded-lg shadow-lg">
          <p className="font-bold mb-1">语法错误:</p>
          <p>{error}</p>
        </div>
      )}
    </div>
  );
};
