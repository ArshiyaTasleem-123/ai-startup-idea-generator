import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout';
import {
  HomePage,
  GeneratorPage,
  DashboardPage,
  SavedIdeasPage,
  AboutPage,
  ContactPage,
} from './pages';
import { useTheme } from './hooks/useTheme';
import { useToast } from './hooks/useToast';

const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { toasts, removeToast } = useToast();

  return (
    <BrowserRouter>
      <Layout
        theme={theme}
        onToggleTheme={toggleTheme}
        toasts={toasts}
        onRemoveToast={removeToast}
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/generator" element={<GeneratorPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/saved" element={<SavedIdeasPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;   
