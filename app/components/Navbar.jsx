'use client';

import { useState, useEffect } from 'react';
import { Home, User, Briefcase, Mail, Moon, Sun } from 'lucide-react';
import Link from 'next/link';
import { useTheme } from './ThemeProvider';

export default function Navbar() {
  const { isDark, setIsDark } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? (isDark ? 'bg-gray-900/90 backdrop-blur-md shadow-lg border-b border-gray-800' : 'bg-white/90 backdrop-blur-md shadow-lg border-b border-gray-200') : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            <span className="font-serif">CB</span>
          </div>
          
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 transition-colors hover:text-blue-500">
              <Home size={18} />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link href="/about" className="flex items-center gap-2 transition-colors hover:text-blue-500">
              <User size={18} />
              <span className="hidden sm:inline">About</span>
            </Link>
            <Link href="/projects" className="flex items-center gap-2 transition-colors hover:text-blue-500">
              <Briefcase size={18} />
              <span className="hidden sm:inline">Projects</span>
            </Link>
            <Link href="/contact" className="flex items-center gap-2 transition-colors hover:text-blue-500">
              <Mail size={18} />
              <span className="hidden sm:inline">Contact</span>
            </Link>
          </div>
          
          <button 
            onClick={() => setIsDark(!isDark)}
            className={`p-2 rounded-full transition-colors ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'}`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  );
}