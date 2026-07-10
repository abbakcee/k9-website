import React from 'react';

export function Footer() {
  return (
    <footer className="theme-bg py-12 border-t theme-border text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center space-x-2 mb-6">
          <span className="text-2xl font-bold tracking-tight theme-text">
            K<span className="theme-text-brand">-</span>9
          </span>
        </div>
        <p className="theme-text-muted text-sm uppercase tracking-widest mb-6">
          Smarter Business. Stronger Future.
        </p>
        <p className="theme-text-muted text-xs opacity-60">
          &copy; {new Date().getFullYear()} K-9 Digital Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
