import React from 'react';
import { Languages } from 'lucide-react';
import { usePhoneticConverter } from './hooks/usePhoneticConverter';
import { TextInput } from './components/TextInput';
import { VirtualKeyboard } from './components/VirtualKeyboard';
import { InstructionsPanel } from './components/InstructionsPanel';

function App() {
  const {
    latinText,
    devanagariText,
    handleLatinChange,
    insertCharacter,
    clearText,
    copyToClipboard,
  } = usePhoneticConverter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Languages className="text-emerald-600" size={40} />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-700 to-emerald-900 bg-clip-text text-transparent">
              Madras Sanskrit College Sanskrit Phonetic Keyboard
            </h1>
          </div>
          <p className="text-slate-600 text-sm max-w-2xl mx-auto">
            Type in Latin script and instantly convert to Devanagari.
            Click the keys below or type directly in the text box.
          </p>
        </header>

        <div className="space-y-6">
          <InstructionsPanel />

          <TextInput
            latinText={latinText}
            devanagariText={devanagariText}
            onLatinChange={handleLatinChange}
            onClear={clearText}
            onCopy={copyToClipboard}
          />

          <div className="pt-4">
            <h2 className="text-lg font-semibold text-slate-700 mb-4 text-center">
              Virtual Keyboard
            </h2>
            <VirtualKeyboard onKeyClick={insertCharacter} />
          </div>
        </div>

        <footer className="text-center mt-12 text-xs text-slate-500">
          <p>Phonetic Sanskrit keyboard for typing Devanagari script</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
