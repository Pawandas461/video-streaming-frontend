'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useAuthModal } from '@/context/AuthModalContext';

interface DropdownState {
  movies: boolean;
  anime: boolean;
  webSeries: boolean;
  year: boolean;
  profile: boolean;
}

export function Navbar() {
  const { isLoggedIn, isAdmin, openModal, logout } = useAuthModal();
  const [dropdowns, setDropdowns] = useState<DropdownState>({
    movies: false,
    anime: false,
    webSeries: false,
    year: false,
    profile: false,
  });

  const toggleDropdown = (key: keyof DropdownState) => {
    setDropdowns(prev => ({
      movies: false,
      anime: false,
      webSeries: false,
      year: false,
      profile: key === 'profile' ? !prev.profile : false,
      [key]: !prev[key],
    }));
  };

  const openDropdown = (key: keyof DropdownState) => {
    setDropdowns(prev => ({
      movies: key === 'movies',
      anime: key === 'anime',
      webSeries: key === 'webSeries',
      year: key === 'year',
      profile: key === 'profile' ? prev.profile : false,
    }));
  };

  const closeDropdown = (key: keyof DropdownState) => {
    setDropdowns(prev => ({
      ...prev,
      [key]: false,
    }));
  };

  const movieOptions = ['Hollywood', 'Bollywood', 'Latest Released', 'Tollywood', 'Sub', 'Dubbed'];
  const animeOptions = ['Genre', 'Latest Releases', 'Sub', 'Dubbed'];
  const webSeriesOptions = ['Genre', 'Latest Releases', 'Sub', 'Dubbed'];
  const yearOptions = ['Release Years', 'Sub', 'Dubbed'];
  const profileOptions = [
    { label: 'My Profile', href: '/profile' },
    { label: 'Upload Video', href: '/upload' },
    { label: 'My List', href: '/my-list' },
    ...(isAdmin ? [{ label: 'Admin Panel', href: '/admin/users' }] : []),
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl dark:bg-surface/70 flat no shadows">
      <div className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
        {/* Brand */}
        <div className="flex items-center gap-8">
          <Link className="text-title-lg font-headline-lg tracking-tighter text-primary" href="/">
            AetherStream
          </Link>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105 transition-transform duration-200 font-label-md text-label-md"
              href="/"
            >
              Home
            </Link>

            {/* Movies Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => openDropdown('movies')}
              onMouseLeave={() => closeDropdown('movies')}
            >
              <button
                className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105 transition-transform duration-200 font-label-md text-label-md flex items-center gap-1"
              >
                Movies
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              {dropdowns.movies && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-surface-container border border-outline-variant/30 rounded-lg shadow-lg py-2 z-50">
                  {movieOptions.map(option => (
                    <a
                      key={option}
                      href="#"
                      className="block px-4 py-2 text-on-surface-variant hover:bg-surface-elevated hover:text-primary transition-colors font-label-sm text-label-sm"
                    >
                      {option}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Anime Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => openDropdown('anime')}
              onMouseLeave={() => closeDropdown('anime')}
            >
              <button
                className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105 transition-transform duration-200 font-label-md text-label-md flex items-center gap-1"
              >
                Anime
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              {dropdowns.anime && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-surface-container border border-outline-variant/30 rounded-lg shadow-lg py-2 z-50">
                  {animeOptions.map(option => (
                    <a
                      key={option}
                      href="#"
                      className="block px-4 py-2 text-on-surface-variant hover:bg-surface-elevated hover:text-primary transition-colors font-label-sm text-label-sm"
                    >
                      {option}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Web Series Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => openDropdown('webSeries')}
              onMouseLeave={() => closeDropdown('webSeries')}
            >
              <button
                className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105 transition-transform duration-200 font-label-md text-label-md flex items-center gap-1"
              >
                Web Series
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              {dropdowns.webSeries && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-surface-container border border-outline-variant/30 rounded-lg shadow-lg py-2 z-50">
                  {webSeriesOptions.map(option => (
                    <a
                      key={option}
                      href="#"
                      className="block px-4 py-2 text-on-surface-variant hover:bg-surface-elevated hover:text-primary transition-colors font-label-sm text-label-sm"
                    >
                      {option}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Year Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => openDropdown('year')}
              onMouseLeave={() => closeDropdown('year')}
            >
              <button
                className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105 transition-transform duration-200 font-label-md text-label-md flex items-center gap-1"
              >
                Year
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              {dropdowns.year && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-surface-container border border-outline-variant/30 rounded-lg shadow-lg py-2 z-50">
                  {yearOptions.map(option => (
                    <a
                      key={option}
                      href="#"
                      className="block px-4 py-2 text-on-surface-variant hover:bg-surface-elevated hover:text-primary transition-colors font-label-sm text-label-sm"
                    >
                      {option}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block">
            <input
              className="bg-surface-container border border-tertiary-fixed/30 rounded-full py-2 px-4 pl-10 text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-64 transition-all duration-300 font-body-md text-body-md"
              placeholder="Search..."
              type="text"
            />
            <span className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant">
              search
            </span>
          </div>
          <button className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105 transition-transform duration-200">
            <span className="material-symbols-outlined">notifications</span>
          </button>

          {isLoggedIn ? (
            /* Profile Dropdown */
            <div className="relative">
              <button
                onClick={() => toggleDropdown('profile')}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-transparent hover:border-primary transition-colors"
              >
                <img
                  alt="User profile avatar"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKoA_mEReZpijFxfJG_ilcGaFD4i0ZKKLNN31DOpEKTqXAA0ehmrkbHAH9030UxBEJLst9mFIskF3AKiScaSbP1rSIXoNkukjW1Li-FYLJ_SJqLSXwGXTXssDfpFzxHwdE-HmvZ83Bffxs4nuG2NZY1V6w-HZdgbw47jrxdaOE4KOViqWpe2POaEJazsI1BTs0WIBVOHf_4q7XYXcZAZwDj2rvSd99cTXKNTccL2qfTF8H1j-r7yZWeA-Xn0wtvu0BFM_Uy0Ntrhs"
                />
              </button>
              {dropdowns.profile && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-surface-container border border-outline-variant/30 rounded-lg shadow-lg py-2 z-50">
                  {profileOptions.map(option => (
                    <Link
                      key={option.label}
                      href={option.href}
                      onClick={() => closeDropdown('profile')}
                      className="block px-4 py-2 text-on-surface-variant hover:bg-surface-elevated hover:text-primary transition-colors font-label-sm text-label-sm cursor-pointer"
                    >
                      {option.label}
                    </Link>
                  ))}
                  <button
                    onClick={() => {
                      closeDropdown('profile');
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 text-on-surface-variant hover:bg-surface-elevated hover:text-primary transition-colors font-label-sm text-label-sm cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={() => openModal('login')}
                className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md"
              >
                Login
              </button>
              <button
                onClick={() => openModal('signup')}
                className="bg-primary text-on-primary rounded-full px-4 py-2 font-label-md text-label-md hover:opacity-90 transition-opacity"
              >
                Sign up
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
