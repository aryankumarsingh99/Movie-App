'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaPlay, FaPlus, FaHeart, FaFilter, FaSearch, FaTh, FaList, FaCalendarAlt, FaChevronDown, FaTv } from 'react-icons/fa';
import { HiTrendingUp } from 'react-icons/hi';

export default function TVShowsPage() {
  const [tvShows, setTvShows] = useState([]);
  const [filteredTvShows, setFilteredTvShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showFilters, setShowFilters] = useState(false);

  const genres = [
    { id: 'all', name: 'All Genres' },
    { id: 'action', name: 'Action & Adventure' },
    { id: 'animation', name: 'Animation' },
    { id: 'comedy', name: 'Comedy' },
    { id: 'crime', name: 'Crime' },
    { id: 'documentary', name: 'Documentary' },
    { id: 'drama', name: 'Drama' },
    { id: 'family', name: 'Family' },
    { id: 'fantasy', name: 'Fantasy' },
    { id: 'horror', name: 'Horror' },
    { id: 'mystery', name: 'Mystery' },
    { id: 'reality', name: 'Reality TV' },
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

  const statusOptions = [
    { id: 'all', name: 'All Status' },
    { id: 'returning', name: 'Returning Series' },
    { id: 'ended', name: 'Ended' },
    { id: 'canceled', name: 'Canceled' },
    { id: 'pilot', name: 'Pilot' }
  ];

  useEffect(() => {
    fetchTvShows();
  }, []);

  useEffect(() => {
    filterAndSortTvShows();
  }, [tvShows, searchQuery, selectedGenre, selectedYear, selectedStatus, sortBy]);

  const fetchTvShows = async () => {
    try {
      // Mock TV show data - replace with actual API call
      const mockTvShows = [
        {
          id: 1,
          name: "Stranger Things",
          overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
          backdrop_path: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
          vote_average: 8.7,
          first_air_date: "2016-07-15",
          genres: ["drama", "fantasy", "horror"],
          number_of_seasons: 4,
          number_of_episodes: 42,
          status: "ended",
          popularity: 98.5,
          episode_run_time: [50, 60]
        },
        {
          id: 2,
          name: "The Boys",
          overview: "A group of vigilantes known informally as 'The Boys' set out to take down corrupt superheroes with no more than blue-collar grit and a willingness to fight dirty.",
          backdrop_path: "https://image.tmdb.org/t/p/original/mGVrXeIjyecj6TKmwPVpHlscEmw.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg",
          vote_average: 8.4,
          first_air_date: "2019-07-26",
          genres: ["action", "comedy", "crime"],
          number_of_seasons: 4,
          number_of_episodes: 32,
          status: "returning",
          popularity: 95.2,
          episode_run_time: [60]
        },
        {
          id: 3,
          name: "Wednesday",
          overview: "A coming-of-age supernatural mystery comedy horror series that follows Wednesday Addams as she navigates her years as a student at Nevermore Academy.",
          backdrop_path: "https://image.tmdb.org/t/p/original/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
          vote_average: 8.1,
          first_air_date: "2022-11-23",
          genres: ["comedy", "fantasy", "mystery"],
          number_of_seasons: 1,
          number_of_episodes: 8,
          status: "returning",
          popularity: 92.8,
          episode_run_time: [50]
        },
        {
          id: 4,
          name: "The Crown",
          overview: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
          backdrop_path: "https://image.tmdb.org/t/p/original/wHa6KOJAoNTFLFtp7wguUJKSnju.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg",
          vote_average: 8.6,
          first_air_date: "2016-11-04",
          genres: ["drama", "documentary"],
          number_of_seasons: 6,
          number_of_episodes: 60,
          status: "ended",
          popularity: 88.7,
          episode_run_time: [60]
        },
        {
          id: 5,
          name: "House of the Dragon",
          overview: "The Targaryen civil war, known as the Dance of the Dragons, nearly 200 years before the events of Game of Thrones.",
          backdrop_path: "https://image.tmdb.org/t/p/original/z2yahl2uefxDCl0nogcRBstwruJ.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxP9Q2R9zbqwYmj8.jpg",
          vote_average: 8.4,
          first_air_date: "2022-08-21",
          genres: ["action", "drama", "fantasy"],
          number_of_seasons: 2,
          number_of_episodes: 18,
          status: "returning",
          popularity: 94.1,
          episode_run_time: [60, 70]
        },
        {
          id: 6,
          name: "Breaking Bad",
          overview: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine to secure his family's future.",
          backdrop_path: "https://image.tmdb.org/t/p/original/eSzpy96DwBujGFj0xMbXBcGcfxX.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/3xnWaLQjelJDDF7LT1WBo6f4BRe.jpg",
          vote_average: 9.5,
          first_air_date: "2008-01-20",
          genres: ["crime", "drama", "thriller"],
          number_of_seasons: 5,
          number_of_episodes: 62,
          status: "ended",
          popularity: 91.3,
          episode_run_time: [47]
        },
        {
          id: 7,
          name: "The Bear",
          overview: "A young chef from the fine dining world comes home to Chicago to run his family sandwich shop.",
          backdrop_path: "https://image.tmdb.org/t/p/original/zPIug5giU8oug6Xes5K1sTfQJxY.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg",
          vote_average: 8.3,
          first_air_date: "2022-06-23",
          genres: ["comedy", "drama"],
          number_of_seasons: 3,
          number_of_episodes: 28,
          status: "returning",
          popularity: 87.9,
          episode_run_time: [30]
        },
        {
          id: 8,
          name: "Euphoria",
          overview: "A group of high school students navigate drugs, sex, identity, trauma, social media, love and friendship.",
          backdrop_path: "https://image.tmdb.org/t/p/original/oKt4J3TFjWirVwBqoHyIvv5IImd.jpg",
          poster_path: "https://image.tmdb.org/t/p/w500/3Q0hd3heuWwDWpwcDkhQOA6TYWI.jpg",
          vote_average: 8.4,
          first_air_date: "2019-06-16",
          genres: ["drama"],
          number_of_seasons: 2,
          number_of_episodes: 18,
          status: "returning",
          popularity: 89.6,
          episode_run_time: [60]
        }
      ];

      setTvShows(mockTvShows);
      setFilteredTvShows(mockTvShows);
    } catch (error) {
      console.error('Error fetching TV shows:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortTvShows = () => {
    let filtered = tvShows.filter(show => {
      const matchesSearch = show.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           show.overview.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesGenre = selectedGenre === 'all' || show.genres.includes(selectedGenre);
      
      const showYear = new Date(show.first_air_date).getFullYear().toString();
      const matchesYear = selectedYear === 'all' || showYear === selectedYear;

      const matchesStatus = selectedStatus === 'all' || show.status === selectedStatus;

      return matchesSearch && matchesGenre && matchesYear && matchesStatus;
    });

    // Sort TV shows
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'popularity':
          return b.popularity - a.popularity;
        case 'rating':
          return b.vote_average - a.vote_average;
        case 'first_air_date':
          return new Date(b.first_air_date) - new Date(a.first_air_date);
        case 'name':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    setFilteredTvShows(filtered);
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
                TV Shows
              </h1>
              <p className="text-gray-400 text-lg">
                Discover the best TV series and shows from around the world
              </p>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-500">{filteredTvShows.length}</div>
                <div className="text-sm text-gray-400">Shows Found</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-500">{genres.length - 1}</div>
                <div className="text-sm text-gray-400">Genres</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">
                  {filteredTvShows.reduce((total, show) => total + show.number_of_episodes, 0)}
                </div>
                <div className="text-sm text-gray-400">Episodes</div>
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
                  placeholder="Search TV shows..."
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

                {/* Status Filter */}
                <div className="relative">
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                  >
                    {statusOptions.map(status => (
                      <option key={status.id} value={status.id}>
                        {status.name}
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
                    <option value="first_air_date">Newest First</option>
                    <option value="name">A-Z</option>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 appearance-none pr-10"
                  >
                    {statusOptions.map(status => (
                      <option key={status.id} value={status.id}>
                        {status.name}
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
                    <option value="first_air_date">Newest First</option>
                    <option value="name">A-Z</option>
                  </select>
                  <FaChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* TV Shows Grid/List */}
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {filteredTvShows.length === 0 ? (
          <NoResultsState searchQuery={searchQuery} />
        ) : (
          <div className={viewMode === 'grid' ? 
            "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6" :
            "space-y-6"
          }>
            {filteredTvShows.map((show, index) => (
              viewMode === 'grid' ? (
                <TVShowCard key={show.id} show={show} index={index} />
              ) : (
                <TVShowListItem key={show.id} show={show} index={index} />
              )
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// TV Show Card Component (Grid View)
function TVShowCard({ show, index }) {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'returning': return 'text-green-400 bg-green-400/20';
      case 'ended': return 'text-gray-400 bg-gray-400/20';
      case 'canceled': return 'text-red-400 bg-red-400/20';
      default: return 'text-blue-400 bg-blue-400/20';
    }
  };

  return (
    <div 
      className="group cursor-pointer opacity-0 animate-fade-in-up"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <Link href={`/tv/${show.id}`}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl transform transition-all duration-500 hover:scale-105 hover:-translate-y-2 hover:shadow-3xl border border-gray-700/50 hover:border-gray-600">
          {/* TV Show Poster */}
          <div className="relative aspect-[2/3] overflow-hidden">
            <Image
              src={imageError ? "https://via.placeholder.com/500x750/1f2937/ffffff?text=No+Image" : show.poster_path}
              alt={show.name}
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
              <span>{show.vote_average?.toFixed(1)}</span>
            </div>

            {/* Status Badge */}
            <div className={`absolute top-4 right-4 px-2 py-1 rounded-lg text-xs font-semibold capitalize ${getStatusColor(show.status)}`}>
              {show.status}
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
                {show.name}
              </h3>
              
              <div className="flex items-center justify-between text-sm text-gray-300 mb-3">
                <span>{new Date(show.first_air_date).getFullYear()}</span>
                <div className="flex items-center space-x-1">
                  <FaTv size={12} />
                  <span>{show.number_of_seasons}S</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className={`flex items-center space-x-2 transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <button className="bg-white text-black px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors flex items-center">
                  <FaPlay className="mr-1" size={10} />
                  Watch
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

// TV Show List Item Component (List View)
function TVShowListItem({ show, index }) {
  const [imageError, setImageError] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'returning': return 'text-green-400 bg-green-400/20';
      case 'ended': return 'text-gray-400 bg-gray-400/20';
      case 'canceled': return 'text-red-400 bg-red-400/20';
      default: return 'text-blue-400 bg-blue-400/20';
    }
  };

  return (
    <div 
      className="opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <Link href={`/tv/${show.id}`}>
        <div className="bg-gray-800/50 rounded-xl border border-gray-700 hover:border-gray-600 hover:bg-gray-800/80 transition-all duration-300 p-4 group">
          <div className="flex space-x-4">
            {/* TV Show Poster */}
            <div className="relative w-20 h-28 flex-shrink-0 rounded-lg overflow-hidden">
              <Image
                src={imageError ? "https://via.placeholder.com/200x280/1f2937/ffffff?text=No+Image" : show.poster_path}
                alt={show.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                onError={() => setImageError(true)}
                unoptimized
                sizes="80px"
              />
            </div>

            {/* TV Show Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors truncate">
                      {show.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ml-2 ${getStatusColor(show.status)}`}>
                      {show.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-400 mb-3">
                    <div className="flex items-center space-x-1">
                      <FaStar className="text-yellow-400" size={14} />
                      <span className="font-semibold">{show.vote_average?.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FaCalendarAlt size={14} />
                      <span>{new Date(show.first_air_date).getFullYear()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FaTv size={14} />
                      <span>{show.number_of_seasons} Seasons</span>
                    </div>
                    <span>{show.number_of_episodes} Episodes</span>
                  </div>

                  <p className="text-gray-300 text-sm line-clamp-2 mb-3">
                    {show.overview}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {show.genres.slice(0, 3).map(genre => (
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
                    Watch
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
          <FaTv className="text-gray-400 text-2xl" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">
          {searchQuery ? 'No TV shows found' : 'No results'}
        </h2>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          {searchQuery 
            ? `We couldn't find any TV shows matching "${searchQuery}". Try adjusting your search or filters.`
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
          <li>• Browse all TV shows</li>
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
            <FaTv className="text-white text-2xl" />
          </div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-red-600/30 rounded-full animate-ping"></div>
        </div>
        
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white animate-pulse">Loading TV Shows</h2>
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