import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { siteData } from '../data/siteData';
import ImageWithFallback from '../components/ImageWithFallback';

export default function HomePage({ navigateTo, openCaseStudy }) {
  const featured = siteData.projects.filter((p) => p.featured);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-6">
      {/* Row 1: Hero Bento */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#242424] rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:min-h-[480px]">
          <ImageWithFallback
            src={siteData.portraits.hero}
            alt="Ifeoluwa Akinwale studio portrait"
            className="w-full h-full object-cover object-top"
            fallbackText="Place hero.jpg inside public/portraits/"
          />
        </div>
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#242424]/10 p-8 md:p-14 flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#C81770] font-medium">
              {siteData.tagline}
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-[#242424] mt-4 leading-[0.95]">
              {siteData.fullName}
            </h1>
            <p className="font-serif italic text-2xl md:text-3xl text-[#242424]/80 mt-4">
              {siteData.headline}
            </p>
            <p className="text-sm md:text-base text-[#242424]/75 mt-6 max-w-xl leading-relaxed">
              I help brands turn ideas into intentional content through research, clear planning,
              storytelling, and clean short-form video execution.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 pt-10">
            <button
              onClick={() => navigateTo('work')}
              className="px-6 py-3 bg-[#242424] text-[#F7F3EF] text-xs uppercase tracking-[0.18em] rounded-full hover:bg-[#C81770] transition-colors inline-flex items-center gap-2"
            >
              Explore My Work <ArrowRight size={14} />
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className="px-6 py-3 border border-[#242424] text-[#242424] text-xs uppercase tracking-[0.18em] rounded-full hover:border-[#C81770] hover:text-[#C81770] transition-colors"
            >
              Work With Me
            </button>
          </div>
        </div>
      </section>

      {/* Row 2: About + Brands */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#242424] text-[#F7F3EF] rounded-2xl p-8 md:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A77D]">About Me</p>
            <h2 className="font-display text-3xl md:text-4xl uppercase mt-2">Hey, I am Bavi</h2>
            <p className="text-sm text-[#F7F3EF]/75 mt-4 leading-relaxed">
              Based in Lagos, Nigeria, I work across content strategy, creative planning, and
              short-form video editing for growing businesses, creators, and purpose-driven organizations.
            </p>
          </div>
          <button
            onClick={() => navigateTo('about')}
            className="mt-8 text-xs uppercase tracking-[0.18em] text-[#C5A77D] hover:text-[#F7F3EF] inline-flex items-center gap-2"
          >
            Read More <ArrowRight size={14} />
          </button>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#242424]/10 p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">Brands I Have Worked With</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
            {siteData.brands.map((brand) => (
              <div
                key={brand.name}
                className="border border-[#242424]/10 rounded-xl p-4 flex flex-col items-center justify-center bg-[#F7F3EF]/50"
              >
                <div className="w-20 h-20 aspect-square shrink-0 bg-white rounded-full overflow-hidden border border-[#242424]/10">
  <ImageWithFallback
    src={brand.logo}
    alt={brand.name}
    className="w-full h-full object-cover object-[50%_42%] scale-[1.84]"
    fallbackText={brand.initials}
  />
</div>
                <span className="text-xs font-medium text-[#242424] mt-3 text-center">{brand.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Row 3: Featured Case Studies */}
      <section className="bg-white rounded-2xl border border-[#242424]/10 p-8 md:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">Selected Work</p>
            <h2 className="font-display text-3xl md:text-4xl uppercase mt-1">Featured Case Studies</h2>
          </div>
          <a
            href={siteData.featuredReelUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs uppercase tracking-[0.16em] text-[#242424] hover:text-[#C81770] inline-flex items-center gap-1.5"
          >
            Watch Edited Work Reel <ExternalLink size={14} />
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((project) => (
            <button
              key={project.slug}
              onClick={() => openCaseStudy(project.slug)}
              className="text-left group bg-[#F7F3EF] rounded-xl p-6 border border-[#242424]/10 hover:border-[#C81770] transition-all flex flex-col justify-between min-h-[220px]"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C81770]">{project.category}</p>
                <h3 className="font-serif text-2xl font-semibold mt-2 group-hover:text-[#C81770] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#242424]/70 mt-2">{project.subtitle}</p>
              </div>
              <span className="text-xs uppercase tracking-[0.16em] mt-6 inline-flex items-center gap-2 text-[#242424]">
                View Case Study <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Row 4: Performance Insights + Testimonials */}
      <section className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#242424] text-[#F7F3EF] rounded-2xl p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C5A77D]">Performance Insights</p>
          <h2 className="font-display text-3xl uppercase mt-2">Verified Snapshots</h2>
          <div className="space-y-6 mt-6">
            {siteData.performanceInsights.map((item) => (
              <div key={item.label} className="border-t border-white/10 pt-4">
                <p className="text-xs text-[#F7F3EF]/60 uppercase tracking-wider">{item.label}</p>
                <p className="font-display text-4xl text-[#C81770] mt-1">{item.views} Views</p>
                <p className="text-xs text-[#F7F3EF]/75 mt-2">
                  Followers: {item.followers} · Non-followers: {item.nonFollowers}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#242424]/10 p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">Testimonials</p>
          <div className="grid gap-5 mt-6">
            {siteData.testimonials.map((t) => (
              <div key={t.client} className="bg-[#F7F3EF] rounded-xl p-5 border border-[#242424]/5">
                <p className="font-serif text-lg italic text-[#242424]">"{t.quote}"</p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#C81770] mt-3">{t.client}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Row 5: Closing CTA */}
      <section className="bg-[#242424] text-[#F7F3EF] rounded-2xl p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C5A77D]">Let's Work Together</p>
          <h2 className="font-serif text-3xl md:text-5xl mt-2">
            Ready to bring structure and clarity to your content?
          </h2>
        </div>
        <button
          onClick={() => navigateTo('contact')}
          className="px-7 py-3.5 bg-[#C81770] text-[#F7F3EF] text-xs uppercase tracking-[0.18em] rounded-full hover:bg-[#F7F3EF] hover:text-[#242424] transition-colors shrink-0"
        >
          Start a Conversation
        </button>
      </section>
    </div>
  );
}
