import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteData } from '../data/siteData';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Selected Work' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, navigateTo }) {
  const [open, setOpen] = useState(false);

  const handleNav = (id) => {
    navigateTo(id);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#242424] text-[#F7F3EF] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button
          onClick={() => handleNav('home')}
          className="font-serif text-2xl tracking-wide text-[#F7F3EF]"
        >
          {siteData.brandName}<span className="text-[#C81770]">.</span>
        </button>

        <nav className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.18em]">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`transition-colors ${
                activePage === link.id ? 'text-[#C81770]' : 'text-[#F7F3EF]/80 hover:text-[#F7F3EF]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          className="md:hidden p-2 text-[#F7F3EF]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#242424] border-t border-white/10 px-6 py-4 flex flex-col gap-3">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`text-left text-xs uppercase tracking-[0.18em] py-2 ${
                activePage === link.id ? 'text-[#C81770]' : 'text-[#F7F3EF]/80'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
