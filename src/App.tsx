import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { PrototypePage } from './views/prototype/PrototypePage';
import { EmpathizePage } from './views/phases/EmpathizePage';
import { DefinePage } from './views/phases/DefinePage';
import { IdeatePage } from './views/phases/IdeatePage';
import { TestPlaceholderPage } from './views/phases/TestPlaceholderPage';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 flex flex-col font-sans">
      <Navbar />
      <Routes>
        <Route path="/" element={<PrototypePage />} />
        <Route path="/prototype" element={<PrototypePage />} />
        <Route path="/empathize" element={<EmpathizePage />} />
        <Route path="/define" element={<DefinePage />} />
        <Route path="/ideate" element={<IdeatePage />} />
        <Route path="/test" element={<TestPlaceholderPage />} />
        <Route path="*" element={<Navigate to="/prototype" replace />} />
      </Routes>
    </div>
  );
};

export default App;
