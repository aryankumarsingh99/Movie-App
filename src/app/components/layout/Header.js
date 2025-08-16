// movies-app/src/app/components/layout/Header.js
'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaSearch, FaBell, FaUser, FaSignOutAlt } from 'react-icons/fa';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      if (parsedUser.isLoggedIn) {
        setUser(parsedUser);
      }
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setShowUserMenu(false);
    window.location.href = '/auth/login';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">


          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold text-white">MovieStream</span>
          </Link>





          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-white hover:text-red-400 transition-colors">
              Home
            </Link>
            <Link href="/movies" className="text-white hover:text-red-400 transition-colors">
              Movies
            </Link>
            <Link href="/tv" className="text-white hover:text-red-400 transition-colors">
              TV Shows
            </Link>
            <Link href="/genres" className="text-white hover:text-red-400 transition-colors">
              Genres
            </Link>
            {user && (
              <Link href="/watchlist" className="text-white hover:text-red-400 transition-colors">
                My List
              </Link>
            )}
          </nav>



          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="hidden sm:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search movies, TV shows..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-gray-800 text-white placeholder-gray-400 px-4 py-2 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 w-64"
                />
                <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <FaSearch className="text-gray-400 hover:text-white" />
                </button>
              </div>
            </form>






            {user ? (
              // Logged in user menu
              <>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <FaBell size={20} />
                </button>

                <div className="relative">
                  <button 
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
                  >
                    <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">
                        {user.name?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    </div>
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-lg py-2 z-10">
                      <div className="px-4 py-2 border-b border-gray-700">
                        <p className="text-white font-medium">{user.name}</p>
                        <p className="text-gray-400 text-sm">{user.email}</p>
                      </div>
                      <Link href="/profile" className="block px-4 py-2 text-white hover:bg-gray-700">
                        <FaUser className="inline mr-2" />
                        Profile
                      </Link>
                      <Link href="/watchlist" className="block px-4 py-2 text-white hover:bg-gray-700">
                        My List
                      </Link>
                      <Link href="/settings" className="block px-4 py-2 text-white hover:bg-gray-700">
                        Settings
                      </Link>
                      <button 
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-white hover:bg-gray-700"
                      >
                        <FaSignOutAlt className="inline mr-2" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (






              
              // Login/Register buttons
              <div className="flex items-center space-x-2">
                <Link 
                  href="/auth/login"
                  className="text-white hover:text-red-400 transition-colors px-4 py-2"
                >
                  Sign In
                </Link>
                <Link 
                  href="/auth/register"
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}