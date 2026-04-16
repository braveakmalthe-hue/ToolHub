import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { cn } from '../../lib/utils';

export const ColorPicker: React.FC = () => {
  const [color, setColor] = useState('#6366f1');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const { r, g, b } = hexToRgb(color);

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Color Picker</h2>
      
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="relative group">
          <input 
            type="color" 
            value={color} 
            onChange={(e) => setColor(e.target.value)}
            className="w-32 h-32 rounded-2xl cursor-pointer border-4 border-white dark:border-slate-700 shadow-lg"
          />
        </div>

        <div className="flex-1 space-y-4 w-full">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Hex Code</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={color} 
                onChange={(e) => setColor(e.target.value)}
                className="flex-1 p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-mono"
              />
              <button 
                onClick={() => copyToClipboard(color)}
                className="p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Red</label>
              <input 
                type="number" 
                min="0" 
                max="255" 
                value={r} 
                onChange={(e) => setColor(rgbToHex(parseInt(e.target.value) || 0, g, b))}
                className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Green</label>
              <input 
                type="number" 
                min="0" 
                max="255" 
                value={g} 
                onChange={(e) => setColor(rgbToHex(r, parseInt(e.target.value) || 0, b))}
                className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Blue</label>
              <input 
                type="number" 
                min="0" 
                max="255" 
                value={b} 
                onChange={(e) => setColor(rgbToHex(r, g, parseInt(e.target.value) || 0))}
                className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-400">RGB</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                readOnly 
                value={`rgb(${r}, ${g}, ${b})`}
                className="flex-1 p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-mono"
              />
              <button 
                onClick={() => copyToClipboard(`rgb(${r}, ${g}, ${b})`)}
                className="p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
