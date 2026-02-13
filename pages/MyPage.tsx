
import React from 'react';
import { User, Movie } from '../types';
import { MOCK_MOVIES } from '../constants';
import MovieCard from '../components/MovieCard';

interface MyPageProps {
  user: User;
  onSelectMovie: (movie: Movie) => void;
}

const MyPage: React.FC<MyPageProps> = ({ user, onSelectMovie }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 md:py-20 animate-fadeIn">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16 md:mb-20 border-b border-black/5 pb-12">
        <div>
          <h2 className="serif text-5xl md:text-6xl mb-4 italic">{user.name}</h2>
          <p className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase opacity-40">Elite Curator Since April 2024</p>
        </div>
        <div className="flex gap-8 md:gap-12">
          <div className="text-center">
            <div className="serif text-2xl md:text-3xl">{user.loginCount}</div>
            <div className="text-[7px] md:text-[8px] tracking-[0.2em] uppercase opacity-40">Logins</div>
          </div>
          <div className="text-center">
            <div className="serif text-2xl md:text-3xl">12</div>
            <div className="text-[7px] md:text-[8px] tracking-[0.2em] uppercase opacity-40">Rated</div>
          </div>
          <div className="text-center">
            <div className="serif text-2xl md:text-3xl">4</div>
            <div className="text-[7px] md:text-[8px] tracking-[0.2em] uppercase opacity-40">Favorites</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <aside className="space-y-12">
          <section>
            <h4 className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-bold opacity-30 mb-6">Preferences</h4>
            <div className="flex flex-wrap gap-2">
              {user.preferences.length > 0 ? (
                user.preferences.map(p => (
                  <span key={p} className="px-4 py-2 bg-black/5 text-[9px] md:text-[10px] tracking-widest uppercase">{p}</span>
                ))
              ) : (
                <span className="text-[9px] uppercase opacity-20">No preferences set</span>
              )}
              <button className="px-4 py-2 border border-black/10 text-[9px] md:text-[10px] tracking-widest uppercase hover:bg-black hover:text-[#D8D5CF] transition-colors">+</button>
            </div>
          </section>

          <section>
            <h4 className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-bold opacity-30 mb-6">Security</h4>
            <button className="block text-[9px] md:text-[10px] tracking-widest uppercase opacity-60 hover:opacity-100 mb-4 italic transition-opacity">Update Credentials</button>
            <button className="block text-[9px] md:text-[10px] tracking-widest uppercase text-red-400 hover:text-red-600 italic transition-colors">Deactivate Profile</button>
          </section>
        </aside>

        <div className="md:col-span-3 space-y-20 md:space-y-24">
          <section>
            <h3 className="serif text-3xl md:text-4xl mb-8 md:mb-10 italic">Saved Masterpieces</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6">
              {MOCK_MOVIES.slice(0, 3).map(movie => (
                <MovieCard key={movie.id} movie={movie} onClick={() => onSelectMovie(movie)} />
              ))}
            </div>
          </section>

          <section>
            <h3 className="serif text-3xl md:text-4xl mb-8 md:mb-10 italic">Recently Viewed</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6">
              {MOCK_MOVIES.slice(1, 4).map(movie => (
                <MovieCard key={movie.id} movie={movie} onClick={() => onSelectMovie(movie)} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MyPage;
