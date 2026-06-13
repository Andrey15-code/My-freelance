import { useState } from 'react';
import { LuMenu, LuX, LuMail } from 'react-icons/lu';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center bg-zinc-900/50 backdrop-blur-md border border-zinc-800 rounded-3xl px-6 py-4">
        <p className="font-bold italic bg-linear-to-r from-red-500 to-red-900 bg-clip-text text-transparent text-xl">
          Andrii T.
        </p>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-zinc-300 font-medium">
          <a href="#main" className="hover:text-red-400 transition">Main</a>
          <a href="#projects" className="hover:text-red-400 transition">Projects</a>
          <a href="#contact" className="hover:text-red-400 transition">Contact</a>
        </nav>

        <a href="#contact" className="hidden md:flex gap-2 items-center bg-red-600 px-4 py-2 rounded-xl text-white font-medium hover:bg-red-700 transition">
          Order <LuMail size={16} />
        </a>

        {/* Mobile Button */}
        <button className="md:hidden text-zinc-300" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <LuX size={24} /> : <LuMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden mt-2 flex flex-col gap-4 bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 rounded-3xl p-6 text-center text-zinc-300">
          <a href="#main" onClick={() => setIsOpen(false)}>Main</a>
          <a href="#projects" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </nav>
      )}
    </header>
  );
};