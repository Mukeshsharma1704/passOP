import React, { useState } from 'react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 px-4 my-2">
      <nav className="max-w-7xl mx-auto rounded-2xl backdrop-blur-xl bg-linear-to-r from-blue-600/15 via-sky-500/10 to-indigo-600/15 border border-blue-500/30 shadow-lg shadow-blue-900/10">
        <div className="px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <a href="/" className="text-xl font-bold tracking-tight flex items-center gap-2 text-slate-900">
            <span>
              <span className="text-blue-600">&lt;</span>Pass
              <span className="text-blue-600">OP/&gt;</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest bg-blue-600/15 text-blue-700 border border-blue-500/30 px-2.5 py-0.5 rounded-full">
              test
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <a href="#home" className="hover:text-blue-600 transition">Home</a>
            <a href="#about" className="hover:text-blue-600 transition">About</a>
            <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setOpen(!open)} 
            className="md:hidden text-xl text-slate-800 hover:text-blue-600 focus:outline-none"
          >
            {open ? '✕' : '☰'}
          </button>
        </div>

        {/* Curved Mobile Dropdown */}
        {open && (
          <div className="md:hidden px-6 py-4 flex flex-col gap-3 rounded-b-2xl bg-blue-50/95 backdrop-blur-xl border-t border-blue-500/20 text-sm font-semibold text-slate-800">
            <a href="#home" onClick={() => setOpen(false)} className="hover:text-blue-600">Home</a>
            <a href="#about" onClick={() => setOpen(false)} className="hover:text-blue-600">About</a>
            <a href="#contact" onClick={() => setOpen(false)} className="hover:text-blue-600">Contact</a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;