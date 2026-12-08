import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Sun, 
  Moon, 
  Laptop, 
  Menu, 
  X, 
  Compass, 
  FileText,
  ChevronDown,
  Terminal as TerminalIcon
} from 'lucide-react';
import { FuturisticHangingSwitch } from './FuturisticHangingSwitch';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenTerminal }) => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [bengaluruTime, setBengaluruTime] = useState('');

  // Track Bengaluru local time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setBengaluruTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Open Source', href: '#opensource' },
    { label: 'Quant', href: '#quant' },
    { label: 'Aviation', href: '#aviation' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-3 shadow-lg shadow-black/10'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Left: Brand Identity & Live City Clock */}
            <div className="flex items-center space-x-4">
              <a 
                href="#hero" 
                className="group flex items-center space-x-2.5 text-zinc-900 dark:text-zinc-100 focus:outline-none"
              >
                <div className="w-9 h-9 rounded-lg bg-zinc-900 dark:bg-zinc-800 border border-zinc-700/50 flex items-center justify-center text-amber-500 font-display font-bold text-sm tracking-wider shadow-inner group-hover:border-amber-500/50 transition-colors">
                  AK
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-bold text-sm tracking-tight group-hover:text-amber-500 transition-colors">
                    Ayaan Kapoor
                  </span>
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-mono-code flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                    <span>BLR • {bengaluruTime || 'IST'}</span>
                  </span>
                </div>
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-zinc-200/60 dark:bg-zinc-900/60 border border-zinc-300/60 dark:border-zinc-800/80 rounded-full px-3 py-1.5 backdrop-blur-md">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-2.5 py-1 text-xs lg:text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white rounded-full hover:bg-zinc-300/40 dark:hover:bg-zinc-800/60 transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: Theme Selector, Terminal, Resume CTA */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Terminal Trigger */}
              {onOpenTerminal && (
                <button
                  onClick={onOpenTerminal}
                  className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border border-zinc-300/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-amber-500 hover:border-amber-500/40 bg-zinc-100/50 dark:bg-zinc-900/50 text-xs font-mono-code transition-colors"
                  title="Open interactive terminal console (Ctrl+K)"
                >
                  <TerminalIcon className="w-3.5 h-3.5" />
                  <span>cmd</span>
                </button>
              )}

              {/* Futuristic Cyber Hanging Switch for Light/Dark Mode */}
              <FuturisticHangingSwitch />

              {/* Resume Trigger */}
              <button
                onClick={onOpenResume}
                className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-950 transition-all shadow-sm hover:scale-[1.02]"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg border border-zinc-300/80 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 focus:outline-none"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-zinc-950/90 backdrop-blur-xl pt-24 px-6 flex flex-col justify-between pb-8 animate-in fade-in duration-200">
          <div className="flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-widest text-zinc-500 font-mono-code">Navigation</span>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-display font-semibold text-zinc-200 hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-zinc-800 flex flex-col space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-mono-code">
                BLR • {bengaluruTime}
              </span>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-amber-500 text-black font-semibold text-sm"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
