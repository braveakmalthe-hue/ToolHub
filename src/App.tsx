import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar, ToolId } from './components/layout/Sidebar';
import { Dashboard } from './components/tools/Dashboard';
import { UnitConverter } from './components/tools/UnitConverter';
import { ColorPicker } from './components/tools/ColorPicker';
import { PasswordGenerator } from './components/tools/PasswordGenerator';
import { TextUtilities } from './components/tools/TextUtilities';
import { QRCodeGenerator } from './components/tools/QRCodeGenerator';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [activeTool, setActiveTool] = useState<ToolId>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderTool = () => {
    switch (activeTool) {
      case 'dashboard':
        return <Dashboard setActiveTool={setActiveTool} />;
      case 'unit-converter':
        return <UnitConverter />;
      case 'color-picker':
        return <ColorPicker />;
      case 'password-generator':
        return <PasswordGenerator />;
      case 'text-utils':
        return <TextUtilities />;
      case 'qr-generator':
        return <QRCodeGenerator />;
      default:
        return <Dashboard setActiveTool={setActiveTool} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <div className="flex">
          <Sidebar 
            activeTool={activeTool} 
            setActiveTool={(id) => {
              setActiveTool(id);
              setIsSidebarOpen(false);
            }} 
            isOpen={isSidebarOpen} 
          />
          
          <main className="flex-1 pt-20 px-4 pb-12 lg:pl-72 transition-all duration-300">
            <div className="max-w-5xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTool}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderTool()}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
