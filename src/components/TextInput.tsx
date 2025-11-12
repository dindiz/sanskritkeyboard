import React from 'react';
import { Copy, RotateCcw } from 'lucide-react';

interface TextInputProps {
  latinText: string;
  devanagariText: string;
  onLatinChange: (text: string) => void;
  onClear: () => void;
  onCopy: () => Promise<boolean>;
}

export const TextInput: React.FC<TextInputProps> = ({
  latinText,
  devanagariText,
  onLatinChange,
  onClear,
  onCopy,
}) => {
  const [copySuccess, setCopySuccess] = React.useState(false);

  const handleCopy = async () => {
    const success = await onCopy();
    if (success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex justify-between items-center">
          <label className="text-sm font-medium text-slate-700">
            Type in Latin (Phonetic)
          </label>
          <button
            onClick={onClear}
            className="text-slate-500 hover:text-slate-700 transition-colors p-1.5 hover:bg-slate-200 rounded"
            title="Clear text"
          >
            <RotateCcw size={16} />
          </button>
        </div>
        <textarea
          value={latinText}
          onChange={(e) => onLatinChange(e.target.value)}
          className="w-full p-4 text-base focus:outline-none resize-none"
          rows={4}
          placeholder="Type here... (e.g., namaste, dharmah, shanti)"
        />
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-emerald-50 px-4 py-2 border-b border-emerald-200 flex justify-between items-center">
          <label className="text-sm font-medium text-emerald-800">
            Devanagari Output
          </label>
          <button
            onClick={handleCopy}
            className="text-emerald-600 hover:text-emerald-800 transition-colors p-1.5 hover:bg-emerald-200 rounded flex items-center gap-1.5"
            title="Copy to clipboard"
          >
            <Copy size={16} />
            {copySuccess && <span className="text-xs">Copied!</span>}
          </button>
        </div>
        <div className="w-full p-4 text-2xl min-h-[120px] font-serif bg-gradient-to-br from-emerald-50 to-white">
          {devanagariText || (
            <span className="text-slate-400 text-base">
              Your Devanagari text will appear here...
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
