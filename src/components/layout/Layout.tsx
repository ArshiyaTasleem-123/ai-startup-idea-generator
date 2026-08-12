import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Toast } from '../ui/Toast';
import { ToastMessage } from '../../types';

interface LayoutProps {
  children: React.ReactNode;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  toasts: ToastMessage[];
  onRemoveToast: (id: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  theme,
  onToggleTheme,
  toasts,
  onRemoveToast,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
      <Toast toasts={toasts} onRemove={onRemoveToast} />
    </div>
  );
};
