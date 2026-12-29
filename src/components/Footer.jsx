import React from 'react';
import { siteData } from '../data/siteData';

export default function Footer({ navigateTo }) {
  return (
    <footer className="bg-[#242424] text-[#F7F3EF] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-serif text-3xl">{siteData.fullName}</p>
          <p className="text-sm text-[#F7F3EF]/70 mt-3 max-w-xs">{siteData.tagline}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-[#F7F3EF]/80">
          <p className="text-xs uppercase tracking-[0.18em] text-[#C5A77D] mb-2">Pages</p>
          {['home', 'about', 'work', 'services', 'process', 'testimonials', 'contact'].map((page) => (
            <button
              key={page}
              onClick={() => navigateTo(page)}
              className="text-left capitalize hover:text-[#C81770] transition-colors"
            >
              {page === 'work' ? 'Selected Work' : page}
            </button>
          ))}
        </div>
        <div className="text-sm text-[#F7F3EF]/80 space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] text-[#C5A77D] mb-2">Contact</p>
          <p>{siteData.email}</p>
          <p>{siteData.phone}</p>
          <p>{siteData.location}</p>
          <a
            href={siteData.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-block pt-2 text-[#C81770] hover:underline"
          >
            Instagram ({siteData.instagramHandle})
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-[#F7F3EF]/50">
        © {new Date().getFullYear()} {siteData.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
