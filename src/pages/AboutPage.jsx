import React from 'react';
import { siteData } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-[#242424]">
            <ImageWithFallback
              src={siteData.portraits.aboutPrimary}
              alt="Ifeoluwa Akinwale portrait"
              className="w-full h-full object-cover object-top"
              fallbackText="Place about-primary.jpg in public/portraits/"
            />
          </div>
        </div>
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">About</p>
          <h1 className="font-display text-4xl md:text-6xl uppercase">{siteData.fullName}</h1>
          <p className="text-base text-[#242424]/80 leading-relaxed">
            I am Bavi, an independent creative professional based in Lagos, Nigeria. I work across
            content strategy, creative planning, and short-form video editing to help brands communicate
            with more clarity and consistency.
          </p>
          <p className="text-base text-[#242424]/80 leading-relaxed">
            My approach starts with listening and research. I look at who you are trying to reach,
            what questions they care about, and how your brand can show up naturally without chasing
            every passing trend.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <div className="bg-white rounded-xl p-6 border border-[#242424]/10">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C8177D]">Core Focus</p>
              <p className="text-sm mt-2 text-[#242424]/80">
                Content Strategy, Content Calendars, Brand Audits, Short-Form Video Editing.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-[#242424]/10">
              <p className="text-xs uppercase tracking-[0.18em] text-[#C8177D]">Tools I Use</p>
              <p className="text-sm mt-2 text-[#242424]/80">
                Canva Pro, CapCut Pro, AI Tools (ChatGPT, Gemini), Notion, Google Workspace, Spreadsheets, and social analytics platforms.
              </p>

              {siteData.certifications && siteData.certifications.length > 0 && (
  <section className="space-y-4 pt-6 border-t border-[#242424]/10">
    <p className="text-xs uppercase tracking-[0.18em] text-[#C81770]">
      Certifications
    </p>
    <div className="flex flex-wrap gap-6">
      {siteData.certifications.map((cert) => (
        <div
          key={cert.credentialId}
          className="w-full max-w-[360px] bg-white rounded-2xl p-4 border border-[#242424]/10 space-y-3"
        >
          <div className="w-full rounded-xl overflow-hidden border border-[#242424]/10 bg-[#F7F3EF]">
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-auto block"
            />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-medium text-[#242424] leading-snug">
              {cert.title}
            </h3>
            <p className="text-xs text-[#242424]/75 leading-relaxed">
              {cert.issuer}
            </p>
            <p className="text-[11px] text-[#242424]/50">
              Issued {cert.date} · ID: {cert.credentialId}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
