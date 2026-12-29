import React from 'react';
import { siteData } from '../data/siteData';

export default function TestimonialsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">Kind Words</p>
        <h1 className="font-display text-4xl md:text-6xl uppercase mt-2">Testimonials</h1>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {siteData.testimonials.map((t) => (
          <div key={t.client} className="bg-white rounded-2xl p-8 border border-[#242424]/10 flex flex-col justify-between">
            <p className="font-serif text-xl italic text-[#242424] leading-relaxed">"{t.quote}"</p>
            <p className="text-xs uppercase tracking-[0.18em] text-[#C81770] mt-6">{t.client}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
