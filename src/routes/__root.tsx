import React from 'react';
import { Dock } from '../components/site/Dock';
import { ScrollProgress } from '../components/site/motion';

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white flex flex-col font-body">
      {/* Fixed top progress bar */}
      <ScrollProgress />

      {/* Floating navigation dock */}
      <Dock />

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>
    </div>
  );
}
