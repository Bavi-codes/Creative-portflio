import React from 'react';
import { siteData } from '../data/siteData';

export default function ServicesPage({ navigateTo }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">2027 Rate Card</p>
        <h1 className="font-display text-4xl md:text-6xl uppercase mt-2">Creative Services</h1>
      </div>

      {siteData.services.map((section) => (
        <section key={section.group} className="space-y-5">
          <h2 className="font-serif text-3xl text-[#242424]">{section.group}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {section.items.map((item) => (
              <div key={item.name} className="bg-white rounded-2xl p-7 border border-[#242424]/10 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#C81770]">{item.billing}</p>
                  <h3 className="font-serif text-2xl font-semibold mt-1">{item.name}</h3>
                  <p className="font-display text-3xl mt-3">{item.price}</p>
                  <p className="text-sm text-[#242424]/75 mt-3">{item.summary}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-[#242424]/80 list-disc pl-4">
                    {item.included.map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-[#242424]/60 mt-4 pt-3 border-t border-[#242424]/10">
                    Not included: {item.notIncluded}
                  </p>
                </div>
                <button
                  onClick={() => navigateTo('contact')}
                  className="mt-6 w-full py-2.5 bg-[#242424] text-[#F7F3EF] rounded-full text-xs uppercase tracking-[0.16em] hover:bg-[#C81770] transition-colors"
                >
                  Enquire
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="bg-[#242424] text-[#F7F3EF] rounded-2xl p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C5A77D]">04. Additional Services</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {siteData.addOns.map((addon) => (
            <div key={addon.name} className="border border-white/10 rounded-xl p-4 flex justify-between items-center gap-4">
              <span className="text-sm">{addon.name}</span>
              <span className="text-xs text-[#C5A77D] shrink-0">{addon.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
