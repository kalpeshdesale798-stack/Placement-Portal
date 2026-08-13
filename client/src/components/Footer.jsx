import React from 'react';

export const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-950/80 py-4 px-6 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© 2026 Training & Placement Cell. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span>Production Portfolio Edition</span>
          <span className="h-1 w-1 rounded-full bg-slate-700"></span>
          <span>Node.js • Express • React • MongoDB</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
