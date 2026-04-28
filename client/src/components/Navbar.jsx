import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { favoritesCount } = useFavorites();
  const { isAuthenticated, logout, user } = useAuth();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Mammals', path: '/category/Mammals' },
    { name: 'Birds', path: '/category/Birds' },
    { name: 'Reptiles', path: '/category/Reptiles' },
    { name: 'Aquatic', path: '/category/Aquatic' },
    { name: 'Insects', path: '/category/Insects' },
    { name: 'Compare', path: '/compare' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="fixed w-full z-50 glass top-0 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-primary-500/30">
              🐾
            </div>
            <span className="font-bold text-2xl tracking-tight hidden sm:block">
              Animal<span className="text-primary-500">Dex</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.slice(0, 6).map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400'
                    : 'text-dark-600 dark:text-dark-300 hover:bg-dark-50 dark:hover:bg-dark-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-dark-500 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {isDark ? '☀️' : '🌙'}
            </button>

            {/* Favorites Button */}
            <Link
              to="/favorites"
              className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors relative"
            >
              ❤️
              {favoritesCount > 0 && (
                <span className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white dark:border-dark-950">
                  {favoritesCount}
                </span>
              )}
            </Link>

            {/* Admin Menu */}
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-3 ml-2 pl-4 border-l border-dark-200 dark:border-dark-700">
                <Link to="/admin/dashboard" className="text-sm font-medium">Dashboard</Link>
                <button 
                  onClick={logout}
                  className="text-sm text-dark-500 hover:text-red-500"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/admin/login" className="hidden sm:block text-sm text-dark-400 hover:text-primary-500 ml-2 pl-4 border-l border-dark-200 dark:border-dark-700">
                Admin
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-dark-600 dark:text-dark-300"
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass absolute top-20 left-0 w-full border-b border-dark-200 dark:border-dark-800 animate-slide-down">
          <div className="px-4 py-4 mb-4 space-y-1 bg-white/95 dark:bg-dark-900/95 shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400'
                    : 'hover:bg-dark-50 dark:hover:bg-dark-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="border-t border-dark-100 dark:border-dark-800 pt-4 mt-4">
              {isAuthenticated ? (
                <>
                  <Link to="/admin/dashboard" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl font-medium text-primary-600">Admin Dashboard</Link>
                  <button onClick={() => { logout(); setIsOpen(false); }} className="block w-full text-left px-4 py-3 text-red-500">Logout</button>
                </>
              ) : (
                <Link to="/admin/login" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-xl">Admin Login</Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
