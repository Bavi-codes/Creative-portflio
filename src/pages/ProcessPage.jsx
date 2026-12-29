import React from 'react';
import { siteData } from '../data/siteData';

export default function ProcessPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">Workflow</p>
        <h1 className="font-display text-4xl md:text-6xl uppercase mt-2">My Process</h1>
      </div>
      <div className="space-y-4">
        {siteData.process.map((stage) => (
          <div key={stage.step} className="bg-white rounded-2xl p-7 border border-[#242424]/10 flex flex-col sm:flex-row gap-6">
            <span className="font-display text-4xl text-[#C81770] shrink-0">{stage.step}</span>
            <div>
              <h2 className="font-serif text-2xl font-semibold">{stage.title}</h2>
              <p className="text-sm text-[#242424]/75 mt-2 leading-relaxed">{stage.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
