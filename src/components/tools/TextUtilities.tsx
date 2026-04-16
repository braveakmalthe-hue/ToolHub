import React, { useState } from 'react';
import { Copy, Check, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';

export const TextUtilities: React.FC = () => {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;

  const handleCase = (type: 'upper' | 'lower' | 'title' | 'sentence') => {
    let result = '';
    switch (type) {
      case 'upper':
        result = text.toUpperCase();
        break;
      case 'lower':
        result = text.toLowerCase();
        break;
      case 'title':
        result = text.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
        break;
      case 'sentence':
        result = text.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, (c) => c.toUpperCase());
        break;
    }
    setText(result);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Text Utilities</h2>
      
      <div className="space-y-4">
        <div className="relative">
          <textarea 
            value={text} 
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter your text here..."
            className="w-full h-64 p-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
          />
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button 
              onClick={() => setText('')}
              className="p-2 text-slate-400 hover:text-red-500 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
              title="Clear Text"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button 
              onClick={copyToClipboard}
              className="p-2 text-slate-400 hover:text-indigo-600 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
              title="Copy Text"
            >
              {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button 
            onClick={() => handleCase('upper')}
            className="p-3 text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
          >
            UPPERCASE
          </button>
          <button 
            onClick={() => handleCase('lower')}
            className="p-3 text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
          >
            lowercase
          </button>
          <button 
            onClick={() => handleCase('title')}
            className="p-3 text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
          >
            Title Case
          </button>
          <button 
            onClick={() => handleCase('sentence')}
            className="p-3 text-sm font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-indigo-600 hover:text-white transition-all"
          >
            Sentence case
          </button>
        </div>

        <div className="flex gap-6 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Words</span>
            <span className="text-xl font-bold text-slate-800 dark:text-white">{wordCount}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Characters</span>
            <span className="text-xl font-bold text-slate-800 dark:text-white">{charCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
