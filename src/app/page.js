'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { FaPlay, FaPlus, FaStar, FaInfoCircle, FaFire, FaHeart, FaShare, FaChevronRight } from 'react-icons/fa';
import { HiTrendingUp } from 'react-icons/hi';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

export default function Home() {
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularTVShows, setPopularTVShows] = useState([]);
  const [recommendedMovies, setRecommendedMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      const mockMovies = [
        {
          id: 1,
          title: "Spider-Man: No Way Home",
          overview: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear, forcing Peter to discover what it truly means to be Spider-Man.",
          backdrop_path: "https://image.tmdb.org/t/p/original/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
          vote_average: 8.4,
          release_date: "2021-12-15",
          genres: ["Action", "Adventure", "Fantasy"],
          runtime: 148
        },
        {
          id: 2,
          title: "The Batman",
          overview: "When a killer targets Gotham's elite with a series of sadistic machinations, a trail of cryptic clues sends Batman into the underworld to investigate the corruption.",
          backdrop_path: "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
          vote_average: 7.8,
          release_date: "2022-03-04",
          genres: ["Crime", "Drama", "Mystery"],
          runtime: 176
        },
        {
          id: 3,
          title: "Avatar: The Way of Water",
          overview: "Set more than a decade after the events of the first film, Avatar: The Way of Water begins to tell the story of the Sully family.",
          backdrop_path: "https://image.tmdb.org/t/p/original/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
          vote_average: 7.6,
          release_date: "2022-12-16",
          genres: ["Action", "Adventure", "Fantasy"],
          runtime: 192
        },
        {
          id: 4,
          title: "Top Gun: Maverick",
          overview: "After more than thirty years of service as one of the Navy's top aviators, Pete 'Maverick' Mitchell is where he belongs, pushing the envelope as a courageous test pilot.",
          backdrop_path: "https://image.tmdb.org/t/p/original/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDYX90qHfkjQh58.jpg",
          vote_average: 8.3,
          release_date: "2022-05-27",
          genres: ["Action", "Drama"],
          runtime: 130
        },
        {
          id: 5,
          title: "Black Panther: Wakanda Forever",
          overview: "Queen Ramonda, Shuri, M'Baku, Okoye and the Dora Milaje fight to protect their nation from intervening world powers in the wake of King T'Challa's death.",
          backdrop_path: "https://image.tmdb.org/t/p/original/yOm993lsJyPmBodlYjKt3B5FzYP.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
          vote_average: 7.3,
          release_date: "2022-11-11",
          genres: ["Action", "Adventure", "Drama"],
          runtime: 161
        },
        {
          id: 6,
          title: "Dune",
          overview: "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe.",
          backdrop_path: "https://image.tmdb.org/t/p/original/xt0rH5nWHaWrbhq3xR6pT8R0Zf5.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
          vote_average: 8.0,
          release_date: "2021-10-22",
          genres: ["Adventure", "Drama", "Sci-Fi"],
          runtime: 155
        }
      ];

      setFeaturedMovies(mockMovies);
      setTrendingMovies([...mockMovies].reverse());
      setPopularTVShows(mockMovies.slice(0, 4));
      setRecommendedMovies(mockMovies.slice(2, 6));
      setTopRatedMovies(mockMovies.slice(0, 5));
    } catch (error) {
      console.error('Error fetching home data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden">
      {/* Enhanced Hero Banner */}
      <EnhancedHeroBanner 
        movies={featuredMovies} 
        currentIndex={currentHero}
        setCurrentIndex={setCurrentHero}
      />
      
      {/* Content Sections with Staggered Animation */}
      <div className="relative -mt-32 z-10">
        <div className="bg-gradient-to-t from-black via-black/80 to-transparent pt-32 space-y-16 pb-20">
          {/* Trending Section */}
          <MovieSection 
            title="Trending Now" 
            movies={trendingMovies} 
            icon={<FaFire className="text-orange-500" />}
            variant="trending"
          />
          
          {/* Popular TV Shows */}
          <MovieSection 
            title="Popular Movies" 
            movies={popularTVShows} 
            icon={<HiTrendingUp className="text-blue-500" />}
            variant="popular"
          />
          
          {/* Top Rated */}
          <MovieSection 
            title="Top Rated Movies" 
            movies={topRatedMovies} 
            icon={<FaStar className="text-yellow-500" />}
            variant="rated"
          />
          
          {/* Recommended */}
          <MovieSection 
            title="Recommended for You" 
            movies={recommendedMovies} 
            icon={<FaHeart className="text-red-500" />}
            variant="recommended"
          />
        </div>
      </div>
    </div>
  );
}

// Enhanced Hero Banner Component
function EnhancedHeroBanner({ movies, currentIndex, setCurrentIndex }) {
  useEffect(() => {
    if (movies.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % movies.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [movies.length, setCurrentIndex]);

  if (!movies.length) return null;

  const movie = movies[currentIndex];

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={movie.backdrop_path}
          alt={movie.title}
          fill
          className="object-cover scale-110 transition-transform duration-[6000ms]"
          priority
          unoptimized
        />
        {/* Multiple gradient overlays for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-start z-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            {/* Movie Badge */}
            <div className="flex items-center space-x-4 mb-4 opacity-0 animate-fade-in-up">
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wider">
                Featured
              </span>
              <div className="flex items-center space-x-2 text-gray-300">
                <FaStar className="text-yellow-400" />
                <span className="font-semibold">{movie.vote_average}</span>
                <span className="text-gray-400">•</span>
                <span>{new Date(movie.release_date).getFullYear()}</span>
                <span className="text-gray-400">•</span>
                <span>{movie.runtime} min</span>
              </div>
            </div>

            {/* Movie Title */}
            <h1 
              className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight text-white drop-shadow-2xl opacity-0 animate-fade-in-up" 
              style={{ animationDelay: '0.2s' }}
            >
              {movie.title}
            </h1>
            
            {/* Genres */}
            <div 
              className="flex flex-wrap gap-2 mb-6 opacity-0 animate-fade-in-up" 
              style={{ animationDelay: '0.4s' }}
            >
              {movie.genres?.map((genre) => (
                <span 
                  key={genre} 
                  className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-3 py-1 rounded-full text-sm font-medium"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Description */}
            <p 
              className="text-lg lg:text-xl mb-8 leading-relaxed text-gray-100 max-w-2xl line-clamp-3 drop-shadow-lg opacity-0 animate-fade-in-up" 
              style={{ animationDelay: '0.6s' }}
            >
              {movie.overview}
            </p>

            {/* Action Buttons */}
            <div 
              className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up" 
              style={{ animationDelay: '0.8s' }}
            >
              <Link 
                href={`/player/${movie.id}`}
                className="group relative bg-white text-black hover:bg-gray-100 px-8 py-4 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300 hover:scale-105 hover:shadow-2xl transform overflow-hidden"
              >
                <FaPlay className="mr-3 transition-transform group-hover:scale-110 relative z-10" />
                <span className="relative z-10">Play Now</span>
                <div className="absolute inset-0 bg-white rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Link>
              
              <Link 
                href={`/movie/${movie.id}`}
                className="group bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 text-white px-8 py-4 rounded-full flex items-center justify-center text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <FaInfoCircle className="mr-3 transition-transform group-hover:scale-110" />
                More Info
              </Link>

              <button className="group bg-transparent border-2 border-white/50 hover:border-white text-white p-4 rounded-full transition-all duration-300 hover:scale-110">
                <FaPlus className="transition-transform group-hover:rotate-90" />
              </button>

              <button className="group bg-transparent border-2 border-white/50 hover:border-white text-white p-4 rounded-full transition-all duration-300 hover:scale-110">
                <FaShare className="transition-transform group-hover:scale-110" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex 
                ? 'bg-white w-12 h-3' 
                : 'bg-white/50 hover:bg-white/70 w-3 h-3'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 animate-bounce z-30">
        <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

// Enhanced Movie Section Component
function MovieSection({ title, movies, icon, variant }) {
  return (
    <section className="container mx-auto px-4 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          {icon}
          <h2 className="text-2xl lg:text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {title}
          </h2>
        </div>
        <Link 
          href="/browse" 
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2"
        >
          <span className="text-lg font-medium">View All</span>
          <FaChevronRight className="transition-transform hover:scale-110" />
        </Link>
      </div>
      
      {/* Movies Grid - Responsive */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {movies.map((movie, index) => (
          <EnhancedMovieCard 
            key={movie.id} 
            movie={movie} 
            index={index} 
            variant={variant} 
          />
        ))}
      </div>
    </section>
  );
}

// Enhanced Movie Card Component
function EnhancedMovieCard({ movie, index, variant }) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group cursor-pointer opacity-0 animate-fade-in-up"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <Link href={`/movie/${movie.id}`}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-3xl border border-gray-700/50 hover:border-gray-600">
          {/* Movie Poster */}
          <div className="relative aspect-[2/3] overflow-hidden">
            <Image
              src={imageError ? "https://via.placeholder.com/500x750/1f2937/ffffff?text=No+Image" : movie.poster_path}
              alt={movie.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setImageError(true)}
              unoptimized
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
            
            {/* Rating Badge */}
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white px-2 py-1 rounded-lg flex items-center space-x-1 text-sm font-semibold">
              <FaStar className="text-yellow-400" size={12} />
              <span>{movie.vote_average?.toFixed(1)}</span>
            </div>

            {/* Play Button Overlay */}
            <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              <div className="bg-white/20 backdrop-blur-sm border border-white/30 text-white p-4 rounded-full hover:bg-white/30 transition-all duration-300 hover:scale-110">
                <FaPlay size={20} />
              </div>
            </div>

            {/* Bottom Content Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-0 transition-transform duration-300">
              <h3 className="font-bold text-white text-lg mb-2 line-clamp-2 drop-shadow-lg">
                {movie.title}
              </h3>
              
              <div className="flex items-center justify-between text-sm text-gray-300 mb-3">
                <span>{new Date(movie.release_date).getFullYear()}</span>
                <div className="flex items-center space-x-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span>HD</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className={`flex items-center space-x-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors flex items-center">
                  <FaPlay className="mr-2" size={12} />
                  Play
                </button>
                <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white p-2 rounded-full hover:bg-white/30 transition-all duration-300">
                  <FaPlus size={12} />
                </button>
                <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white p-2 rounded-full hover:bg-white/30 transition-all duration-300">
                  <FaHeart size={12} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

// Enhanced Loading Screen
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
      <div className="text-center space-y-8">
        {/* Animated Logo */}
        <div className="relative">
          <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center animate-pulse">
            <FaPlay className="text-white text-2xl ml-1" />
          </div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-red-600/30 rounded-full animate-ping"></div>
        </div>
        
        {/* Loading Text */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white animate-pulse">MovieStream</h2>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          <p className="text-gray-400">Loading amazing content...</p>
        </div>
      </div>
    </div>
  );
}

 
                                                                      