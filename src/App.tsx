
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AsLuxuryPackagingSite from './pages/Home';




const NotFoundPage = () => <div className="p-20 text-center text-xl text-amber-500">404 - Page introuvable</div>;

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 dark:bg-zinc-950 light:bg-zinc-50 transition-colors duration-300">
      
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<AsLuxuryPackagingSite />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default function App() {
  return (
    // <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    // </ThemeProvider>
  );
}