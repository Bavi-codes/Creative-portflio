import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { siteData } from '../data/siteData';

const categories = [
  'All',
  'Content Strategy',
  'Campaign Development',
  'Short-Form Video Editing',
  'Brand Research and Audits',
  'Social Media Content',
];

export default function WorkPage({ openCaseStudy }) {
  const [selected, setSelected] = useState('All');
  const filtered = selected === 'All' ? siteData.projects : siteData.projects.filter((p) => p.category === selected);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">Portfolio</p>
        <h1 className="font-display text-4xl md:text-6xl uppercase mt-2">Selected Work</h1>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] transition-colors ${
              selected === cat
                ? 'bg-[#242424] text-[#F7F3EF]'
                : 'bg-white border border-[#242424]/15 text-[#242424] hover:border-[#C81770]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <button
            key={project.slug}
            onClick={() => openCaseStudy(project.slug)}
            className="text-left bg-white rounded-2xl p-7 border border-[#242424]/10 hover:border-[#C81770] transition-all flex flex-col justify-between min-h-[240px]"
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C81770]">{project.category}</p>
              <h2 className="font-serif text-2xl font-semibold mt-2">{project.title}</h2>
              <p className="text-sm text-[#242424]/70 mt-2">{project.subtitle}</p>
            </div>
            <span className="text-xs uppercase tracking-[0.16em] mt-6 inline-flex items-center gap-2">
              Open Case Study <ArrowRight size={14} />
            </span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#242424]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
  <div className="space-y-2 max-w-xl">
    <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">
      Short-Form Editing Showcase
    </p>
    <h3 className="text-xl sm:text-2xl font-medium text-[#242424]">
      See My Editing &amp; Storytelling in Action
    </h3>
    <p className="text-sm text-[#242424]/75">
      A live look at my short-form pacing, hooks, talking-head edits, and visual storytelling, filmed and edited on my personal page.
    </p>
  </div>
  <a
    href={siteData.featuredReelUrl}
    target="_blank"
    rel="noreferrer"
    className="px-6 py-3 bg-[#242424] text-[#F7F3EF] rounded-full text-xs uppercase tracking-[0.16em] hover:bg-[#C81770] transition-colors shrink-0 text-center"
  >
    Watch Reels on Instagram ↗
  </a>
</div>
    </div>
  );
}
