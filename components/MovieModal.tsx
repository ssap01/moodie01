
import React, { useEffect, useState } from 'react';
import { Movie } from '../types';
import { getMovieRecommendation } from '../services/gemini';

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
  isLoggedIn: boolean;
}

const MovieModal: React.FC<MovieModalProps> = ({ movie, onClose, isLoggedIn }) => {
  const [aiRec, setAiRec] = useState<string>('Curating elite recommendation...');
  const [currentStill, setCurrentStill] = useState(0);
  const [userRating, setUserRating] = useState<number | null>(null);

  useEffect(() => {
    if (isLoggedIn) {
      getMovieRecommendation(movie.titleEn).then(setAiRec);
    }
  }, [movie.titleEn, isLoggedIn]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStill(prev => (prev + 1) % movie.stills.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [movie.stills.length]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-8 animate-fadeIn">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-6xl h-full md:h-auto md:max-h-[90vh] bg-[#D8D5CF] shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 z-[110] p-2 bg-[#D8D5CF]/50 rounded-full md:bg-transparent hover:rotate-90 transition-transform duration-300"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>

        {/* Left Side: Visuals */}
        <div className="w-full md:w-5/12 h-[40vh] md:h-auto relative bg-gray-300 flex-shrink-0">
          <img src={movie.poster} className="w-full h-full object-cover desaturate-[0.3]" alt={movie.titleKo} />
          
          {/* Carousel */}
          <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent">
             <div className="relative h-16 md:h-24 w-full overflow-hidden border border-white/20">
               {movie.stills.map((still, idx) => (
                 <img 
                   key={idx}
                   src={still}
                   className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${idx === currentStill ? 'opacity-100' : 'opacity-0'}`}
                   alt="still"
                 />
               ))}
             </div>
          </div>
        </div>

        {/* Right Side: Info */}
        <div className="flex-1 p-6 md:p-12 overflow-y-auto flex flex-col bg-[#D8D5CF]">
          <div className="mb-6 md:mb-8 mt-4 md:mt-0">
            <h2 className="serif text-3xl md:text-5xl mb-2">{movie.titleKo}</h2>
            <p className="serif text-lg md:text-xl italic opacity-50">{movie.titleEn}</p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 mb-8 text-[9px] md:text-[10px] tracking-widest uppercase opacity-70">
            <div>Rating: <span className="text-base md:text-lg serif normal-case text-black ml-1">{movie.rating}</span> <span className="text-green-700 ml-1">{movie.growthRate}</span></div>
            <div>Year: <span className="text-base md:text-lg serif normal-case text-black ml-1">{movie.year}</span></div>
          </div>

          <div className="mb-8 space-y-6">
            <section>
              <h4 className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold mb-3 opacity-40">Synopsis</h4>
              <p className="leading-relaxed text-sm text-gray-700 italic">{movie.synopsis}</p>
            </section>

            {isLoggedIn && (
              <section className="bg-white/30 p-5 md:p-6 border-l-2 border-black/10 animate-fadeIn">
                <h4 className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold mb-3 opacity-40">AI Curation</h4>
                <p className="serif text-base md:text-lg leading-snug">"{aiRec}"</p>
              </section>
            )}
          </div>

          <div className="mt-auto pt-8 border-t border-black/5">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button className="flex-1 bg-black text-[#D8D5CF] py-4 uppercase text-[9px] md:text-[10px] tracking-widest hover:bg-black/80 transition-colors">Book Tickets</button>
              <button className="w-full sm:w-16 h-14 border border-black/10 flex items-center justify-center hover:bg-red-50 transition-colors text-red-400">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {movie.ottLinks.map(link => (
                <a key={link.name} href={link.url} className="px-4 py-2 border border-black/10 flex items-center uppercase text-[7px] md:text-[8px] tracking-widest hover:bg-black/5">{link.name}</a>
              ))}
            </div>
          </div>

          {/* Rating Panel */}
          <div className="mt-10 p-5 md:p-6 bg-black/5 rounded-sm">
            <h4 className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold mb-4 opacity-40">Your Impression</h4>
            <div className="flex gap-4">
              {[1, 2, 3, 4, 5].map(star => (
                <button 
                  key={star} 
                  disabled={userRating !== null}
                  onClick={() => setUserRating(star)}
                  className={`text-2xl transition-all ${userRating && userRating >= star ? 'opacity-100 scale-110' : 'opacity-30 hover:opacity-100'}`}
                >
                  ◈
                </button>
              ))}
            </div>
            {userRating && <p className="mt-2 text-[8px] md:text-[9px] uppercase opacity-40">Impressions Recorded</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
