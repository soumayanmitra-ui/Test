import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import ToastBanner from './ToastBanner';

export default function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar
        showSidebarButton
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
      />
      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 min-w-0 flex flex-col">
          <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
          <Footer />
        </main>
      </div>
      <ToastBanner />
    </div>
  );
}
