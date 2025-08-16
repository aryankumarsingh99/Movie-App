'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaPlay, FaPlus, FaHeart, FaFilter, FaSearch, FaTh, FaList, FaCalendarAlt, FaChevronDown } from 'react-icons/fa';
import { HiTrendingUp } from 'react-icons/hi';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showFilters, setShowFilters] = useState(false);

  const genres = [
    { id: 'all', name: 'All Genres' },
    { id: 'action', name: 'Action' },
    { id: 'adventure', name: 'Adventure' },
    { id: 'comedy', name: 'Comedy' },
    { id: 'crime', name: 'Crime' },
    { id: 'drama', name: 'Drama' },
    { id: 'fantasy', name: 'Fantasy' },
    { id: 'horror', name: 'Horror' },
    { id: 'mystery', name: 'Mystery' },
    { id: 'romance', name: 'Romance' },
    { id: 'sci-fi', name: 'Sci-Fi' },
    { id: 'thriller', name: 'Thriller' }
  ];

  const years = [
    { id: 'all', name: 'All Years' },
    { id: '2024', name: '2024' },
    { id: '2023', name: '2023' },
    { id: '2022', name: '2022' },
    { id: '2021', name: '2021' },
    { id: '2020', name: '2020' },
    { id: '2019', name: '2019' },
    { id: '2018', name: '2018' }
  ];

  useEffect(() => {
    fetchMovies();
  }, []);

  useEffect(() => {
    filterAndSortMovies();
  }, [movies, searchQuery, selectedGenre, selectedYear, sortBy]);

  const fetchMovies = async () => {
    try {
      // Mock movie data - replace with actual API call
      const mockMovies = [
        {
          id: 1,
          title: "Spider-Man: No Way Home",
          overview: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
          backdrop_path: "https://image.tmdb.org/t/p/original/iQFcwSGbZXMkeyKrxbPnwnRo5fl.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
          vote_average: 8.4,
          release_date: "2021-12-15",
          genres: ["action", "adventure", "fantasy"],
          runtime: 148,
          popularity: 95.2
        },
        {
          id: 2,
          title: "The Batman",
          overview: "When a killer targets Gotham's elite with a series of sadistic machinations, a trail of cryptic clues sends Batman into the underworld.",
          backdrop_path: "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
          vote_average: 7.8,
          release_date: "2022-03-04",
          genres: ["crime", "drama", "mystery"],
          runtime: 176,
          popularity: 89.1
        },
        {
          id: 3,
          title: "Avatar: The Way of Water",
          overview: "Set more than a decade after the events of the first film, Avatar: The Way of Water begins to tell the story of the Sully family.",
          backdrop_path: "https://image.tmdb.org/t/p/original/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
          vote_average: 7.6,
          release_date: "2022-12-16",
          genres: ["action", "adventure", "fantasy"],
          runtime: 192,
          popularity: 92.3
        },
        {
          id: 4,
          title: "Top Gun: Maverick",
          overview: "After more than thirty years of service as one of the Navy's top aviators, Pete 'Maverick' Mitchell is where he belongs.",
          backdrop_path: "https://image.tmdb.org/t/p/original/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDYX90qHfkjQh58.jpg",
          vote_average: 8.3,
          release_date: "2022-05-27",
          genres: ["action", "drama"],
          runtime: 130,
          popularity: 88.7
        },
        {
          id: 5,
          title: "Black Panther: Wakanda Forever",
          overview: "Queen Ramonda, Shuri, M'Baku, Okoye and the Dora Milaje fight to protect their nation from intervening world powers.",
          backdrop_path: "https://image.tmdb.org/t/p/original/yOm993lsJyPmBodlYjKt3B5FzYP.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALzczSZ3O6nkH75.jpg",
          vote_average: 7.3,
          release_date: "2022-11-11",
          genres: ["action", "adventure", "drama"],
          runtime: 161,
          popularity: 85.4
        },
        {
          id: 6,
          title: "Dune",
          overview: "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet.",
          backdrop_path: "https://image.tmdb.org/t/p/original/xt0rH5nWHaWrbhq3xR6pT8R0Zf5.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
          vote_average: 8.0,
          release_date: "2021-10-22",
          genres: ["adventure", "drama", "sci-fi"],
          runtime: 155,
          popularity: 91.2
        },
        {
          id: 7,
          title: "Joker",
          overview: "During the 1980s, a failed stand-up comedian is driven insane and turns to a life of crime and chaos in Gotham City.",
          backdrop_path: "https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
          vote_average: 8.2,
          release_date: "2019-10-04",
          genres: ["crime", "drama", "thriller"],
          runtime: 122,
          popularity: 87.9
        },
        {
          id: 8,
          title: "Avengers: Endgame",
          overview: "After the devastating events of Avengers: Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos.",
          backdrop_path: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
          vote_average: 8.4,
          release_date: "2019-04-26",
          genres: ["action", "adventure", "drama"],
          runtime: 181,
          popularity: 94.1
        }
      ];

      setMovies(mockMovies);
      setFilteredMovies(mockMovies);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortMovies = () => {
    let filtered = movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           movie.overview.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesGenre = selectedGenre === 'all' || movie.genres.includes(selectedGenre);
      
      const movieYear = new Date(movie.release_date).getFullYear().toString();
      const matchesYear = selectedYear === 'all' || movieYear === selectedYear;

      return matchesSearch && matchesGenre && matchesYear;
    });

    // Sort movies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.popularity - a.popularity;
        case 'rating':
          return b.vote_average - a.vote_average;
        case 'release_date':
          return new Date(b.release_date) - new Date(a.release_date);
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

    setFilteredMovies(filtered);
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header Section */}
      <div className="pt-20 pb-8 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-6 lg:space-y-0">
            {/* Title */}
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-2">
                Movies
              </h1>
              <p className="text-gray-400 text-lg">
                Discover amazing movies from around the world
              </p>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">{filteredMovies.length}</div>
                <div className="text-sm text-gray-400">Movies Found</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-500">{genres.length - 1}</div>
                <div className="text-sm text-gray-400">Genres</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="sticky top-16 z-40 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-800 text-white placeholder-gray-400 px-4 py-3 pl-12 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 border border-gray-700"
                />
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Filter Controls */}
            <div className="flex items-center space-x-4">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center space-x-2 bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 hover:bg-gray-700 transition-colors"
              >
                <FaFilter />
                <span>Filters</span>
              </button>

              {/* Desktop Filters */}
              <div className={`flex items-center space-x-4 ${showFilters ? 'flex' : 'hidden lg:flex'}`}>
                {/* Genre Filter */}
                <div className="relative">
                  <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                  >
                    {genres.map(genre => (
                      <option key={genre.id} value={genre.id}>
                        {genre.name}
                      </option>
                    ))}
                  </select>
                  <FaChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* Year Filter */}
                <div className="relative">
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                  >
                    {years.map(year => (
                      <option key={year.id} value={year.id}>
                        {year.name}
                      </option>
                    ))}
                  </select>
                  <FaChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                {/* Sort By */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                  >
                    <option value="popularity">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="release_date">Newest First</option>
                    <option value="title">A-Z</option>
                  </select>
                  <FaChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* View Toggle */}
              <div className="flex items-center bg-gray-800 rounded-lg border border-gray-700 p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition-colors`}
                >
                  <FaTh />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-red-600 text-white' : 'text-gray-400 hover:text-white'} transition-colors`}
                >
                  <FaList />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden mt-4 space-y-4 pb-4 border-t border-gray-700 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="relative">
                  <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                  >
                    {genres.map(genre => (
                      <option key={genre.id} value={genre.id}>
                        {genre.name}
                      </option>
                    ))}
                  </select>
                  <FaChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                  >
                    {years.map(year => (
                      <option key={year.id} value={year.id}>
                        {year.name}
                      </option>
                    ))}
                  </select>
                  <FaChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                  >
                    <option value="popularity">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="release_date">Newest First</option>
                    <option value="title">A-Z</option>
                  </select>
                  <FaChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Movies Grid/List */}
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {filteredMovies.length === 0 ? (
          <NoResultsState searchQuery={searchQuery} />
        ) : (
          <div className={viewMode === 'grid' ? 
            "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6" :
            "space-y-6"
          }>
            {filteredMovies.map((movie, index) => (
              viewMode === 'grid' ? (
                <MovieCard key={movie.id} movie={movie} index={index} />
              ) : (
                <MovieListItem key={movie.id} movie={movie} index={index} />
              )
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Movie Card Component (Grid View)
function MovieCard({ movie, index }) {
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
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="font-bold text-white text-lg mb-2 line-clamp-2 drop-shadow-lg">
                {movie.title}
              </h3>
              
              <div className="flex items-center justify-between text-sm text-gray-300 mb-3">
                <span>{new Date(movie.release_date).getFullYear()}</span>
                <span>{movie.runtime} min</span>
              </div>

              {/* Action Buttons */}
              <div className={`flex items-center space-x-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <button className="bg-white text-black px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors flex items-center">
                  <FaPlay className="mr-1" size={10} />
                  Play
                </button>
                <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white p-2 rounded-full hover:bg-white/30 transition-all duration-300">
                  <FaPlus size={10} />
                </button>
                <button className="bg-white/20 backdrop-blur-sm border border-white/30 text-white p-2 rounded-full hover:bg-white/30 transition-all duration-300">
                  <FaHeart size={10} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

// Movie List Item Component (List View)
function MovieListItem({ movie, index }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div 
      className="opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <Link href={`/movie/${movie.id}`}>
        <div className="bg-gray-800/50 rounded-xl border border-gray-700 hover:border-gray-600 hover:bg-gray-800/80 transition-all duration-300 p-4 group">
          <div className="flex space-x-4">
            {/* Movie Poster */}
            <div className="relative w-20 h-28 flex-shrink-0 rounded-lg overflow-hidden">
              <Image
                src={imageError ? "https://via.placeholder.com/200x280/1f2937/ffffff?text=No+Image" : movie.poster_path}
                alt={movie.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                onError={() => setImageError(true)}
                unoptimized
                sizes="80px"
              />
            </div>

            {/* Movie Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors truncate">
                    {movie.title}
                  </h3>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                    <div className="flex items-center space-x-1">
                      <FaStar className="text-yellow-400" size={14} />
                      <span className="font-semibold">{movie.vote_average?.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FaCalendarAlt size={14} />
                      <span>{new Date(movie.release_date).getFullYear()}</span>
                    </div>
                    <span>{movie.runtime} min</span>
                  </div>

                  <p className="text-gray-300 text-sm line-clamp-2 mb-3">
                    {movie.overview}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {movie.genres.slice(0, 3).map(genre => (
                      <span key={genre} className="bg-gray-700 text-gray-300 px-2 py-1 rounded-full text-xs font-medium">
                        {genre.charAt(0).toUpperCase() + genre.slice(1)}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2 ml-4">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center">
                    <FaPlay className="mr-2" size={12} />
                    Play
                  </button>
                  <button className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors">
                    <FaPlus size={14} />
                  </button>
                  <button className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors">
                    <FaHeart size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

// No Results State Component
function NoResultsState({ searchQuery }) {
  return (
    <div className="text-center py-20">
      <div className="mb-8">
        <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
          <FaSearch className="text-gray-400 text-2xl" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">
          {searchQuery ? 'No movies found' : 'No results'}
        </h2>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          {searchQuery 
            ? `We couldn't find any movies matching "${searchQuery}". Try adjusting your search or filters.`
            : 'Try adjusting your filters to see more results.'
          }
        </p>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-white font-semibold">Suggestions:</h3>
        <ul className="text-gray-400 space-y-2">
          <li>• Check your spelling</li>
          <li>• Try different keywords</li>
          <li>• Remove some filters</li>
          <li>• Browse all movies</li>
        </ul>
      </div>
    </div>
  );
}

// Loading Screen Component
function LoadingScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center">
      <div className="text-center space-y-8">
        <div className="relative">
          <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center animate-pulse">
            <FaPlay className="text-white text-2xl ml-1" />
          </div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-red-600/30 rounded-full animate-ping"></div>
        </div>
        
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white animate-pulse">Loading Movies</h2>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-red-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}