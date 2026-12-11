import React from 'react';
import { SettingsProvider } from './contexts/SettingsContext';
import { CookingGuardProvider } from './contexts/CookingGuardContext';
import CookingGuardView from './components/CookingGuardView';

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <CookingGuardProvider>
        <main className="h-screen supports-[height:100dvh]:h-dvh w-full bg-background text-content overflow-hidden relative flex flex-col">
          <div className="fixed inset-0 pointer-events-none z-0 opacity-35">
            <div className="absolute top-[-12%] left-[-10%] w-[420px] h-[420px] bg-amber-600/15 rounded-full blur-[100px]" />
            <div className="absolute bottom-[-12%] right-[-10%] w-[420px] h-[420px] bg-red-600/10 rounded-full blur-[100px]" />
          </div>
          <div className="relative z-10 flex-1 min-h-0 flex flex-col">
            <CookingGuardView />
          </div>
        </main>
      </CookingGuardProvider>
    </SettingsProvider>
  );
};

export default App;
