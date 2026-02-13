
import React, { useState } from 'react';
import { GENRES } from '../constants';

interface SurveyModalProps {
  onComplete: (prefs: string[]) => void;
}

const SurveyModal: React.FC<SurveyModalProps> = ({ onComplete }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (genre: string) => {
    setSelected(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>
      <div className="relative w-full max-w-2xl bg-[#D8D5CF] p-12 shadow-2xl animate-fadeIn">
        <h2 className="serif text-4xl mb-4">Define Your Taste</h2>
        <p className="text-sm opacity-60 mb-10 leading-relaxed uppercase tracking-widest">Select at least three genres to begin your curated experience. Our AI requires this context to serve you effectively.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          {GENRES.map(genre => (
            <button 
              key={genre}
              onClick={() => toggle(genre)}
              className={`py-3 border transition-all text-[10px] tracking-[0.2em] uppercase ${selected.includes(genre) ? 'bg-black text-[#D8D5CF] border-black' : 'border-black/10 hover:border-black/30'}`}
            >
              {genre}
            </button>
          ))}
        </div>

        <button 
          disabled={selected.length < 3}
          onClick={() => onComplete(selected)}
          className={`w-full py-5 text-[10px] tracking-[0.4em] uppercase transition-all ${selected.length >= 3 ? 'bg-black text-[#D8D5CF]' : 'bg-gray-400 text-white cursor-not-allowed'}`}
        >
          Begin Journey
        </button>
      </div>
    </div>
  );
};

export default SurveyModal;
