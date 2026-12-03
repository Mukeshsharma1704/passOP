import React from "react";

const Footer = () => {
  return (
    <footer className="px-4 pb-4 mt-auto">
      <div className="max-w-5xl mx-auto rounded-2xl backdrop-blur-xl bg-white/75 border border-blue-500/30 shadow-lg shadow-indigo-950/15 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
        
        {/* Brand Logo */}
        <div className="text-lg font-bold tracking-tight text-slate-900">
          <span className="text-blue-600">&lt;</span>Pass
          <span className="text-blue-600">OP/&gt;</span>
        </div>

        {/* Tagline / Credit */}
        <p className="text-xs font-medium text-slate-700 text-center">
          Created with <span className="text-red-500">♥</span> for secure password management
        </p>

        {/* Copyright */}
        <span className="text-xs font-semibold text-slate-600">
          © {new Date().getFullYear()} PassOP
        </span>
      </div>
    </footer>
  );
};

export default Footer;