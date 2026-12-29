import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function CaseStudyPage({ slug, navigateTo }) {
  const project = siteData.projects.find((p) => p.slug === slug) || siteData.projects[0];

  return (
    <div className="max-w-5xl mx-auto px-6 py-16 space-y-10">
      <button
        onClick={() => navigateTo('work')}
        className="text-xs uppercase tracking-[0.18em] text-[#242424]/70 hover:text-[#C81770] inline-flex items-center gap-2"
      >
        <ArrowLeft size={14} /> Back to Selected Work
      </button>

      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">{project.category}</p>
        <h1 className="font-display text-4xl md:text-6xl uppercase mt-2">{project.title}</h1>
        <p className="font-serif text-2xl text-[#242424]/75 mt-2">{project.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-[#242424]/10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">Overview</p>
          <p className="text-sm text-[#242424]/80 mt-3 leading-relaxed">{project.overview}</p>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-[#242424]/10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">Objective & Role</p>
          <p className="text-sm text-[#242424]/80 mt-3 leading-relaxed">{project.objective}</p>
          <p className="text-xs font-medium mt-4 text-[#242424]">Role: {project.role}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-[#242424]/10">
        <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">Selected Deliverables</p>
        <ul className="grid sm:grid-cols-2 gap-3 mt-4 text-sm text-[#242424]/80">
          {project.deliverables.map((item) => (
            <li key={item} className="bg-[#F7F3EF] rounded-lg px-4 py-3">{item}</li>
          ))}
        </ul>
      </div>
      
      {project.instagramLinks && project.instagramLinks.length > 0 && (
  <div className="bg-white rounded-2xl p-6 border border-[#242424]/10 space-y-4">
    <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">Featured Instagram Links</p>
    <div className="flex flex-wrap gap-3">
      {project.instagramLinks.map((item) => (
        <a
          key={item.url}
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="px-5 py-2.5 bg-[#F7F3EF] border border-[#242424]/10 rounded-full text-xs uppercase tracking-[0.14em] text-[#242424] hover:bg-[#242424] hover:text-[#F7F3EF] transition-colors"
        >
          {item.title} ↗
        </a>
      ))}
    </div>
  </div>
)}

{!project.spotlight && project.gridImages && project.gridImages.length > 0 && (
  <div className="bg-white rounded-2xl p-6 border border-[#242424]/10 space-y-4">
    <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">
      {project.gridImages.length === 1 ? 'Content Calendar & Strategy' : 'Design Showcase'}
    </p>
    {project.gridImages.length === 1 ? (
      <div className="rounded-xl overflow-hidden border border-[#242424]/10 bg-[#F7F3EF]">
        <img
          src={project.gridImages[0].src}
          alt={project.gridImages[0].alt}
          className="w-full h-auto block"
        />
      </div>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
        {project.gridImages.map((img) => (
          <div
            key={img.src}
            className="rounded-xl overflow-hidden border border-[#242424]/10 bg-[#F7F3EF]"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-auto block"
            />
          </div>
        ))}
      </div>
    )}
  </div>
)}


      {project.videos && project.videos.length > 0 && (
  <div className="bg-white rounded-2xl p-6 border border-[#242424]/10 space-y-4">
    <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">Edited Video Work</p>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {project.videos.map((video) => (
        <div key={video.embedUrl} className="space-y-2">
          <div className="w-full aspect-[9/16] max-w-[320px] rounded-xl overflow-hidden bg-[#242424]">
            <iframe
              src={video.embedUrl}
              title={video.title}
              className="w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
          
          <p className="text-xs font-medium text-[#242424]/80">{video.title}</p>
        </div>
      ))}
    </div>
  </div>
)}

{project.calendarUrl && (
  <div className="bg-white rounded-2xl p-6 border border-[#242424]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">Full Content Calendar</p>
      <p className="text-sm text-[#242424]/80 mt-1">
        View the structured content calendar, posting dates, and execution notes in Google Sheets.
      </p>
    </div>
    <a
      href={project.calendarUrl}
      target="_blank"
      rel="noreferrer"
      className="px-6 py-3 bg-[#242424] text-[#F7F3EF] rounded-full text-xs uppercase tracking-[0.16em] hover:bg-[#C81770] transition-colors shrink-0 text-center"
    >
      Open Google Sheet
    </a>
  </div>
)}

      {project.spotlight && (
        <div className="grid md:grid-cols-2 gap-6 items-start">
  {/* Left: Quarterly Narrative Arc */}
  <div className="bg-white rounded-2xl p-6 border border-[#242424]/10 space-y-4">
    <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">Quarterly Narrative Arc</p>
    <div className="space-y-3">
      {project.spotlight.phases.map((phase) => (
        <div key={phase.month} className="p-4 rounded-xl bg-[#F7F3EF]">
          <p className="text-xs uppercase tracking-[0.14em] text-[#C81770]">{phase.month}</p>
          <p className="font-medium text-[#242424] mt-1">{phase.theme}</p>
          <p className="text-sm text-[#242424]/70 mt-1">{phase.focus}</p>
        </div>
              ))}
            </div>
          </div>

          {/* Right: Live Feed Grid */}
  {project.gridImages && project.gridImages.length > 0 && (
    <div className="bg-white rounded-2xl p-6 border border-[#242424]/10 space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">From Strategy to Live Feed</p>
        <p className="text-xs text-[#242424]/50">Final Instagram Grid</p>
      </div>
      <div className="max-w-[340px] mx-auto rounded-2xl overflow-hidden border border-[#242424]/10 shadow-sm bg-[#F7F3EF]">
        <img
          src={project.gridImages[0].src}
          alt={project.gridImages[0].alt}
          className="w-full h-auto block"
        />
      </div>
    </div>
  )}
          <div className="bg-white rounded-2xl p-8 border border-[#242424]/10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">Content Pillar Mix</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-5">
              {project.spotlight.pillars.map((pillar) => (
                <div key={pillar.name} className="bg-[#F7F3EF] rounded-xl p-4">
                  <p className="font-display text-3xl text-[#242424]">{pillar.share}</p>
                  <p className="text-xs uppercase tracking-wider text-[#242424]/70 mt-1">{pillar.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-[#242424]/10 overflow-x-auto">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C81770] mb-4">Weekly Posting Workflow</p>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#242424]/10 text-xs uppercase tracking-wider text-[#242424]/60">
                  <th className="py-2 pr-4">Day</th>
                  <th className="py-2 pr-4">Content Type</th>
                  <th className="py-2">Execution Note</th>
                </tr>
              </thead>
              <tbody>
                {project.spotlight.workflow.map((row) => (
                  <tr key={row.day} className="border-b border-[#242424]/5">
                    <td className="py-3 pr-4 font-medium">{row.day}</td>
                    <td className="py-3 pr-4 text-[#C81770]">{row.type}</td>
                    <td className="py-3 text-[#242424]/75">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
