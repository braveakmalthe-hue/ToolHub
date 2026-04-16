import React from 'react';
import { 
  Settings, 
  Hash, 
  Type, 
  Palette, 
  QrCode, 
  ArrowLeftRight,
  LayoutDashboard
} from 'lucide-react';
import { cn } from '../../lib/utils';

export type ToolId = 'dashboard' | 'unit-converter' | 'color-picker' | 'password-generator' | 'text-utils' | 'qr-generator';

interface ToolItemProps {
  id: ToolId;
  label: string;
  icon: React.ElementType;
  active: boolean;
  onClick: (id: ToolId) => void;
}

const ToolItem: React.FC<ToolItemProps> = ({ id, label, icon: Icon, active, onClick }) => {
  return (
    <button
      onClick={() => onClick(id)}
      className={cn(
        "flex items-center w-full p-3 text-sm font-medium transition-all rounded-lg group",
        "hover:bg-slate-100 dark:hover:bg-slate-800",
        active 
          ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400" 
          : "text-slate-600 dark:text-slate-400"
      )}
    >
      <Icon className={cn(
        "w-5 h-5 me-3 transition-colors",
        active ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300"
      )} />
      {label}
    </button>
  );
};

interface SidebarProps {
  activeTool: ToolId;
  setActiveTool: (id: ToolId) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTool, setActiveTool, isOpen }) => {
  const tools: { id: ToolId; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'unit-converter', label: 'Unit Converter', icon: ArrowLeftRight },
    { id: 'color-picker', label: 'Color Picker', icon: Palette },
    { id: 'password-generator', label: 'Password Gen', icon: Settings },
    { id: 'text-utils', label: 'Text Utilities', icon: Type },
    { id: 'qr-generator', label: 'QR Generator', icon: QrCode },
  ];

  return (
    <aside className={cn(
      "fixed left-0 z-30 w-64 h-screen pt-20 transition-transform -translate-x-full bg-white border-r border-slate-200 dark:bg-slate-900 dark:border-slate-800",
      isOpen && "translate-x-0"
    )}>
      <div className="h-full px-3 pb-4 overflow-y-auto bg-white dark:bg-slate-900">
        <ul className="space-y-2 font-medium">
          {tools.map((tool) => (
            <ToolItem 
              key={tool.id} 
              {...tool} 
              active={activeTool === tool.id} 
              onClick={setActiveTool} 
            />
          ))}
        </ul>
      </div>
    </aside>
  );
};
