// movies-app/src/app/components/movie/HeroBanner.js
'use client';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlay, FaInfoCircle, FaStar } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function HeroBanner({ movies }) {
  const [currentMovie, setCurrentMovie] = useState(0);

  useEffect(() => {
    if (movies.length > 1) {
      const interval = setInterval(() => {
        setCurrentMovie((prev) => (prev + 1) % movies.length);
      }, 8000);
      
      return () => clearInterval(interval);
    }
  }, [movies.length]);

  if (!movies.length) return null;

  const movie = movies[currentMovie];

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        <Image
          src={movie.backdrop_path || "/placeholder-backdrop.jpg"}
          alt={movie.title}
          fill
          className="object-cover scale-105 transition-transform duration-10000"
          priority
        />
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900/50" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl">
            {/* Movie Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight text-white animate-fade-in-up">
              {movie.title}
            </h1>
            
            {/* Movie Info */}
            <div className="flex items-center space-x-6 mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center">
                <FaStar className="text-yellow-400 mr-2" />
                <span className="text-xl font-medium text-white">{movie.vote_average?.toFixed(1)}</span>
              </div>
              <span className="text-lg text-gray-300">
                {new Date(movie.release_date).getFullYear()}
              </span>
              <span className="text-lg text-gray-300 uppercase tracking-wider">HD</span>
            </div>

            {/* Movie Description */}
            <p className="text-lg lg:text-xl mb-8 leading-relaxed text-gray-200 line-clamp-3 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              {movie.overview}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <Link
                href={`/player/${movie.id}`}
                className="group bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-lg flex items-center justify-center text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                <FaPlay className="mr-3 transition-transform group-hover:scale-110" />
                Play Now
              </Link>
              
              <Link
                href={`/movie/${movie.id}`}
                className="group bg-gray-700/80 hover:bg-gray-600/80 text-white px-8 py-4 rounded-lg flex items-center justify-center text-lg font-semibold transition-all duration-300 backdrop-blur-sm hover:scale-105 hover:shadow-lg border border-gray-600/50 hover:border-gray-500/50"
              >
                <FaInfoCircle className="mr-3 transition-transform group-hover:scale-110" />
                More Info
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Movie Indicators */}
      {movies.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {movies.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentMovie(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentMovie ? 'bg-white w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}