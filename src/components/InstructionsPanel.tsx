import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

export const InstructionsPanel: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-blue-50 border border-blue-200 rounded-lg overflow-hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-blue-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Info size={18} className="text-blue-600" />
            <span className="text-sm font-medium text-blue-900">
              Typing Instructions
            </span>
          </div>
          {isExpanded ? (
            <ChevronUp size={18} className="text-blue-600" />
          ) : (
            <ChevronDown size={18} className="text-blue-600" />
          )}
        </button>

        {isExpanded && (
          <div className="px-4 pb-4 text-sm text-blue-900 space-y-3">
            <div>
              <strong className="block mb-1">Basic Typing:</strong>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Type phonetically in Latin script</li>
                <li>Use lowercase for most consonants: k, g, t, d, p, b, etc.</li>
                <li>Add 'h' for aspirated sounds: kh, gh, th, dh, ph, bh</li>
              </ul>
            </div>

            <div>
              <strong className="block mb-1">Long Vowels:</strong>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Type 'aa' or 'A' for आ</li>
                <li>Type 'ii' or 'I' for ई</li>
                <li>Type 'uu' or 'U' for ऊ</li>
              </ul>
            </div>

            <div>
              <strong className="block mb-1">Retroflex Consonants (Capital Letters):</strong>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Use 'T' for ट, 'Th' for ठ, 'D' for ड, 'Dh' for ढ, 'N' for ण</li>
                <li>Use 'Sh' for ष (retroflex sibilant)</li>
              </ul>
            </div>

            <div>
              <strong className="block mb-1">Special Characters:</strong>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>'M' for anusvara (ं)</li>
                <li>'H' for visarga (ः)</li>
                <li>'G' for ङ, 'J' for ञ</li>
                <li>'x' for virama (्)</li>
                <li>'.' for danda (।), '..' for double danda (॥)</li>
              </ul>
            </div>

            <div>
              <strong className="block mb-1">Examples:</strong>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>namaste → नमस्ते</li>
                <li>dharmah → धर्मः</li>
                <li>shanti → शान्ति</li>
                <li>sanskRtam → सन्स्कृतम्</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
