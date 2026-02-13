
import React from 'react';
import MovieCard from '../components/MovieCard';
import { Movie } from '../types';
import { MOCK_MOVIES } from '../constants';

interface HomeProps {
  isLoggedIn: boolean;
  onSelectMovie: (movie: Movie) => void;
  userPrefs: string[];
}

const Home: React.FC<HomeProps> = ({ isLoggedIn, onSelectMovie, userPrefs }) => {
  const top10 = MOCK_MOVIES.slice(0, 5); 
  const newList = MOCK_MOVIES;
  const personalized = MOCK_MOVIES.filter(m => m.genre.some(g => userPrefs.includes(g)));

  return (
    <div className="animate-fadeIn overflow-x-hidden">
      {/* Hero Banner - Responsive sizing */}
      <section className="relative min-h-[70vh] md:h-[80vh] w-full flex items-center px-6 sm:px-8 md:px-20 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/sculpturehero/1920/1080" 
            className="w-full h-full object-cover desaturate-[0.8] opacity-40"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#D8D5CF] via-[#D8D5CF]/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-2xl">
          <h1 className="serif text-4xl sm:text-6xl md:text-8xl leading-tight mb-6">
            {isLoggedIn ? "Today's Recommended Movie" : "New Movie Recommendations"}
          </h1>
          <p className="text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] uppercase opacity-60 mb-10 max-w-md leading-relaxed">
            Curated through the lens of timeless aesthetics and modern AI perception.
          </p>
          <button className="border border-black px-8 md:px-10 py-4 uppercase text-[9px] md:text-[10px] tracking-[0.4em] hover:bg-black hover:text-[#D8D5CF] transition-all">
            Discover Selection
          </button>
        </div>
      </section>

      {/* Top 10 Box Office - Responsive grid */}
      <section className="py-16 md:py-24 px-6 sm:px-8 md:px-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-12 gap-4">
          <h2 className="serif text-3xl md:text-4xl">Top Box Office</h2>
          <span className="text-[9px] md:text-[10px] tracking-widest uppercase opacity-40 border-b border-black/10 pb-1">Global Ranking / 24h</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
          {top10.map((movie, idx) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              rank={idx + 1} 
              onClick={() => onSelectMovie(movie)} 
            />
          ))}
        </div>
      </section>

      {/* New Releases or Personalized - Responsive grid */}
      <section className="py-16 md:py-24 px-6 sm:px-8 md:px-20 bg-black/5">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 md:mb-12 gap-4">
          <h2 className="serif text-3xl md:text-4xl">
            {isLoggedIn ? "Personalized Just for You" : "New Arrivals"}
          </h2>
          <button className="text-[9px] md:text-[10px] tracking-widest uppercase opacity-40 hover:opacity-100 pb-1 transition-opacity border-b border-black/10">View All Selection</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
          {(isLoggedIn && personalized.length > 0 ? personalized : newList).map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              onClick={() => onSelectMovie(movie)} 
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
