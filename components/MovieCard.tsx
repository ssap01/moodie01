
import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
  rank?: number;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick, rank }) => {
  return (
    <div 
      onClick={onClick}
      className="interactive group cursor-pointer relative aspect-[2/3] overflow-hidden bg-gray-200"
    >
      <img 
        src={movie.poster} 
        alt={movie.titleEn} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 desaturate-[0.5] group-hover:desaturate-0"
      />
      
      {rank !== undefined && (
        <div className="absolute top-4 left-4 serif text-6xl italic opacity-50 group-hover:opacity-100 transition-opacity text-white mix-blend-difference">
          {rank}
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-white">
        <p className="text-[10px] tracking-widest uppercase mb-1 opacity-70">{movie.genre.join(' / ')}</p>
        <h3 className="serif text-xl leading-tight">{movie.titleKo}</h3>
        <p className="text-xs italic opacity-60">{movie.titleEn}</p>
      </div>
    </div>
  );
};

export default MovieCard;
