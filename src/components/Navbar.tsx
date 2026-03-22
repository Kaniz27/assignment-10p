import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Leaf, Menu, X, LogOut, User } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { Tooltip } from 'react-tooltip';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'All Plants', path: '/all-plants' },
    ...(user ? [
      { name: 'Add Plant', path: '/add-plant' },
      { name: 'My Plants', path: '/my-plants' }
    ] : [])
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/80 dark:bg-stone-900/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform duration-300">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
                Verdant
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            
            <div className="h-6 w-px bg-stone-200 dark:bg-stone-800 mx-2" />
            <ThemeToggle />

            {user ? (
              <div className="flex items-center space-x-4">
                <div 
                  className="relative group cursor-pointer"
                  data-tooltip-id="user-tooltip"
                  data-tooltip-content={user.displayName || 'User'}
                >
                  <img
                    src={user.photoURL || 'https://picsum.photos/seed/user/100/100'}
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-primary"
                    referrerPolicy="no-referrer"
                  />
                  <Tooltip id="user-tooltip" place="bottom" />
                </div>
                <button
                  onClick={logout}
                  className="btn btn-outline py-1.5 px-3 text-sm flex items-center space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-primary transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary py-1.5 px-4 text-sm">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-3 rounded-lg text-base font-medium ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              {!user && (
                <div className="pt-4 flex flex-col space-y-2">
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="w-full text-center py-3 text-stone-600 dark:text-stone-400 font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsOpen(false)}
                    className="btn btn-primary w-full py-3"
                  >
                    Register
                  </Link>
                </div>
              )}
              {user && (
                <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <div className="flex items-center px-3 py-3">
                    <img
                      src={user.photoURL || 'https://picsum.photos/seed/user/100/100'}
                      alt="User"
                      className="w-10 h-10 rounded-full border-2 border-primary"
                    />
                    <div className="ml-3">
                      <p className="text-base font-medium text-stone-900 dark:text-stone-50">
                        {user.displayName}
                      </p>
                      <p className="text-sm text-stone-500">{user.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="flex w-full items-center px-3 py-3 text-red-600 font-medium"
                  >
                    <LogOut className="w-5 h-5 mr-3" />
                    Log Out
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
