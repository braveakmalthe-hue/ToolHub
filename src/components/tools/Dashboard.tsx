import React from 'react';
import { 
  ArrowLeftRight, 
  Palette, 
  Settings, 
  Type, 
  QrCode, 
  ChevronRight 
} from 'lucide-react';
import { ToolId } from '../layout/Sidebar';

interface ToolCardProps {
  id: ToolId;
  title: string;
  description: string;
  icon: React.ElementType;
  onClick: (id: ToolId) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ title, description, icon: Icon, onClick, id }) => {
  return (
    <div 
      onClick={() => onClick(id)}
      className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl cursor-pointer hover:border-indigo-500 dark:hover:border-indigo-500 transition-all group shadow-sm hover:shadow-md"
    >
      <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2 flex items-center justify-between">
        {title}
        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export const Dashboard: React.FC<{ setActiveTool: (id: ToolId) => void }> = ({ setActiveTool }) => {
  const tools: { id: ToolId; title: string; description: string; icon: React.ElementType }[] = [
    { 
      id: 'unit-converter', 
      title: 'Unit Converter', 
      description: 'Easily convert between different units of length, weight, and temperature.', 
      icon: ArrowLeftRight 
    },
    { 
      id: 'color-picker', 
      title: 'Color Picker', 
      description: 'Visual color selection tool with Hex and RGB support for designers.', 
      icon: Palette 
    },
    { 
      id: 'password-generator', 
      title: 'Password Generator', 
      description: 'Create strong, secure passwords with custom character requirements.', 
      icon: Settings 
    },
    { 
      id: 'text-utils', 
      title: 'Text Utilities', 
      description: 'Convert case, count words and characters, and clean up your text.', 
      icon: Type 
    },
    { 
      id: 'qr-generator', 
      title: 'QR Generator', 
      description: 'Generate high-quality QR codes for URLs, text, or contact info.', 
      icon: QrCode 
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          The Swiss Army Knife for <span className="text-indigo-600">the Web</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          A collection of practical, free, and browser-based utilities to speed up your workflow.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <ToolCard key={tool.id} {...tool} onClick={setActiveTool} />
        ))}
      </div>
    </div>
  );
};
