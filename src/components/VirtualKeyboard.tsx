import React from 'react';
import { keyboardLayout } from '../data/phoneticMappings';

interface VirtualKeyboardProps {
  onKeyClick: (char: string) => void;
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ onKeyClick }) => {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {keyboardLayout.map((section) => (
        <div key={section.title} className="bg-white rounded-lg shadow-sm border border-slate-200 p-4">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">
            {section.title}
          </h3>
          <div className="flex flex-wrap gap-2">
            {section.keys.map((key) => (
              <button
                key={key.latin}
                onClick={() => onKeyClick(key.latin.split(' / ')[0])}
                className="group relative bg-gradient-to-b from-white to-slate-50 hover:from-emerald-50 hover:to-emerald-100 border border-slate-300 hover:border-emerald-400 rounded-lg px-3 py-2 min-w-[60px] transition-all hover:shadow-md active:scale-95"
              >
                <div className="text-2xl font-serif text-slate-800 mb-1">
                  {key.devanagari}
                </div>
                <div className="text-xs text-slate-500 group-hover:text-emerald-700 font-mono">
                  {key.display || key.latin}
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
