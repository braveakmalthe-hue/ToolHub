import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export const PasswordGenerator: React.FC = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    custom: false,
  });
  const [customChars, setCustomChars] = useState('');
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let charset = '';
    if (options.custom) {
      charset = customChars;
    } else {
      if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
      if (options.numbers) charset += '0123456789';
      if (options.symbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-="';
    }

    if (charset === '') {
      setPassword('Please select options or enter custom characters');
      return;
    }

    let generated = '';
    for (let i = 0; i < length; i++) {
      generated += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(generated);
  };

  useEffect(() => {
    generatePassword();
  }, [length, options, customChars]);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Password Generator</h2>
      
      <div className="relative mb-8 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-between group">
        <span className="font-mono text-lg break-all text-slate-700 dark:text-slate-300">
          {password}
        </span>
        <div className="flex gap-2">
          <button 
            onClick={generatePassword}
            className="p-2 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
            title="Regenerate"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
          <button 
            onClick={copyToClipboard}
            className="p-2 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
            title="Copy to Clipboard"
          >
            {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Password Length: {length}</label>
          </div>
          <input 
            type="range" 
            min="4" 
            max="50" 
            value={length} 
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <input 
                type="checkbox" 
                checked={options.uppercase} 
                onChange={(e) => setOptions({...options, uppercase: e.target.checked, custom: false})}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-400">Uppercase Letters (A-Z)</span>
            </label>
            <label className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <input 
                type="checkbox" 
                checked={options.lowercase} 
                onChange={(e) => setOptions({...options, lowercase: e.target.checked, custom: false})}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-400">Lowercase Letters (a-z)</span>
            </label>
            <label className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <input 
                type="checkbox" 
                checked={options.numbers} 
                onChange={(e) => setOptions({...options, numbers: e.target.checked, custom: false})}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-400">Numbers (0-9)</span>
            </label>
            <label className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <input 
                type="checkbox" 
                checked={options.symbols} 
                onChange={(e) => setOptions({...options, symbols: e.target.checked, custom: false})}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-400">Symbols (!@#$%^&*)</span>
            </label>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3 border border-slate-200 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
              <input 
                type="checkbox" 
                checked={options.custom} 
                onChange={(e) => setOptions({...options, custom: e.target.checked, uppercase: !e.target.checked, lowercase: !e.target.checked, numbers: !e.target.checked, symbols: !e.target.checked})}
                className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-sm text-slate-600 dark:text-slate-400">Custom Character Set</span>
            </label>
            {options.custom && (
              <textarea 
                value={customChars}
                onChange={(e) => setCustomChars(e.target.value)}
                placeholder="Enter characters to use..."
                className="w-full p-3 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                rows={5}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
