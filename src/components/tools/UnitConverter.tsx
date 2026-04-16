import React, { useState, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';

type UnitType = 'length' | 'weight' | 'temperature';

interface Unit {
  name: string;
  ratio: number; // Relative to a base unit
}

const UNITS: Record<UnitType, Unit[]> = {
  length: [
    { name: 'Meters', ratio: 1 },
    { name: 'Kilometers', ratio: 1000 },
    { name: 'Centimeters', ratio: 0.01 },
    { name: 'Millimeters', ratio: 0.001 },
    { name: 'Miles', ratio: 1609.34 },
    { name: 'Yards', ratio: 0.9144 },
    { name: 'Feet', ratio: 0.3048 },
    { name: 'Inches', ratio: 0.0254 },
  ],
  weight: [
    { name: 'Kilograms', ratio: 1 },
    { name: 'Grams', ratio: 0.001 },
    { name: 'Milligrams', ratio: 0.000001 },
    { name: 'Pounds', ratio: 0.453592 },
    { name: 'Ounces', ratio: 0.0283495 },
  ],
  temperature: [
    { name: 'Celsius', ratio: 1 }, // Special handling for temp
    { name: 'Fahrenheit', ratio: 1 },
    { name: 'Kelvin', ratio: 1 },
  ],
};

export const UnitConverter: React.FC = () => {
  const [type, setType] = useState<UnitType>('length');
  const [fromUnit, setFromUnit] = useState(UNITS.length[0].name);
  const [toUnit, setToUnit] = useState(UNITS.length[1].name);
  const [value, setValue] = useState('1');
  const [result, setResult] = useState('0');

  const convert = (val: string, from: string, to: string, unitType: UnitType) => {
    const numVal = parseFloat(val);
    if (isNaN(numVal)) return '0';

    if (unitType === 'temperature') {
      let celsius: number;
      if (from === 'Celsius') celsius = numVal;
      else if (from === 'Fahrenheit') celsius = (numVal - 32) * 5 / 9;
      else if (from === 'Kelvin') celsius = numVal - 273.15;
      else return '0';

      if (to === 'Celsius') return celsius.toFixed(4);
      if (to === 'Fahrenheit') return ((celsius * 9 / 5) + 32).toFixed(4);
      if (to === 'Kelvin') return (celsius + 273.15).toFixed(4);
    }

    const fromRatio = UNITS[unitType].find(u => u.name === from)?.ratio || 1;
    const toRatio = UNITS[unitType].find(u => u.name === to)?.ratio || 1;
    
    return ((numVal * fromRatio) / toRatio).toFixed(4);
  };

  useEffect(() => {
    setResult(convert(value, fromUnit, toUnit, type));
  }, [value, fromUnit, toUnit, type]);

  const handleTypeChange = (newType: UnitType) => {
    setType(newType);
    setFromUnit(UNITS[newType][0].name);
    setToUnit(UNITS[newType][1].name);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Unit Converter</h2>
      
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {(Object.keys(UNITS) as UnitType[]).map((t) => (
          <button 
            key={t}
            onClick={() => handleTypeChange(t)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all capitalize",
              type === t 
                ? "bg-indigo-600 text-white shadow-md" 
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:hover:bg-slate-600"
            )}
          >
            {t.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-600 dark:text-slate-400">From</label>
          <div className="flex flex-col gap-2">
            <input 
              type="number" 
              value={value} 
              onChange={(e) => setValue(e.target.value)}
              className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <select 
              value={fromUnit} 
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {UNITS[type].map(u => <option key={u.name} value={u.name}>{u.name}</option>)}
            </select>
          </div>
        </div>

        <div className="flex justify-center pb-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full">
            <ArrowLeftRight className="w-6 h-6" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-600 dark:text-slate-400">To</label>
          <div className="flex flex-col gap-2">
            <input 
              type="text" 
              readOnly 
              value={result} 
              className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold"
            />
            <select 
              value={toUnit} 
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full p-3 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {UNITS[type].map(u => <option key={u.name} value={u.name}>{u.name}</option>)}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
