import React from "react";

const Header = () => (
  <header className="flex items-center justify-between py-4 px-6 bg-white dark:bg-black border-b border-gray-200 dark:border-zinc-800">
    <h1 className="text-xl font-bold text-gray-900 dark:text-zinc-50">Smithson Legal Consulting</h1>
    <nav className="flex space-x-4">
      <a href="#services" className="text-gray-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-50 transition-colors">Services</a>
      <a href="#about" className="text-gray-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-50 transition-colors">About</a>
      <a href="#contact" className="text-gray-700 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-50 transition-colors">Contact</a>
    </nav>
  </header>
);

export default Header;
