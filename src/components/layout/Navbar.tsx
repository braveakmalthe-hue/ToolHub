import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Wrench } from 'lucide-react';
import { cn } from '../../lib/utils';

interface NavbarProps {
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-0 z-40 w-full bg-white border-b border-slate-200 dark:bg-slate-900 dark:border-slate-800 transition-colors duration-300">
      <div className="px-3 py-3 lg:px-5 lg:pl-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-start">
            <button 
              onClick={onToggleSidebar}
              className="p-2 text-slate-600 rounded-lg cursor-pointer lg:hidden hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <Wrench className="w-6 h-6" />
            </button>
            <a href="/" className="flex ms-2 md:me-24">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-indigo-600 rounded-lg">
                  <Wrench className="w-5 h-5 text-white" />
                </div>
                <span className="self-center text-xl font-bold sm:text-2xl whitespace-nowrap dark:text-white">
                  ToolHub
                </span>
              </div>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-500 rounded-lg hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
