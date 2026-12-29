import React, { useState } from 'react';
import { siteData } from '../data/siteData';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    brand: '',
    service: 'Content Strategy & Planning',
    description: '',
    budget: '',
    timeline: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5 space-y-5">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C81770]">Enquiries</p>
        <h1 className="font-display text-4xl md:text-6xl uppercase">Work With Me</h1>
        <p className="text-sm text-[#242424]/75 leading-relaxed">
          Share a few details about your brand and what you need help with. I typically respond within 1 to 2 business days.
        </p>
        <div className="pt-4 space-y-2 text-sm">
          <p><strong>Email:</strong> {siteData.email}</p>
          <p><strong>Phone:</strong> {siteData.phone}</p>
          <p><strong>Location:</strong> {siteData.location}</p>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white rounded-2xl p-8 border border-[#242424]/10">
        {submitted ? (
          <div className="py-12 text-center space-y-3">
            <h2 className="font-serif text-3xl text-[#C81770]">Enquiry Received</h2>
            <p className="text-sm text-[#242424]/75">
              Thank you, {form.name}. Connect a Formspree or Web3Forms endpoint to deliver submissions directly to your inbox.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 px-5 py-2 border border-[#242424] rounded-full text-xs uppercase tracking-wider"
            >
              Send Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input required placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[#242424]/15 bg-[#F7F3EF]/50 text-sm" />
              <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[#242424]/15 bg-[#F7F3EF]/50 text-sm" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input placeholder="Brand / Business Name" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[#242424]/15 bg-[#F7F3EF]/50 text-sm" />
              <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[#242424]/15 bg-[#F7F3EF]/50 text-sm">
                <option>Content Strategy & Planning</option>
                <option>Short-Form Video Editing</option>
                <option>Creative Partner Package</option>
                <option>Brand Audit / Add-on Service</option>
              </select>
            </div>
            <textarea required rows="4" placeholder="Tell me about your project" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[#242424]/15 bg-[#F7F3EF]/50 text-sm" />
            <div className="grid sm:grid-cols-2 gap-4">
              <input placeholder="Budget (optional)" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[#242424]/15 bg-[#F7F3EF]/50 text-sm" />
              <input placeholder="Timeline (optional)" value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-[#242424]/15 bg-[#F7F3EF]/50 text-sm" />
            </div>
            <button type="submit" className="w-full py-3.5 bg-[#242424] text-[#F7F3EF] rounded-full text-xs uppercase tracking-[0.18em] hover:bg-[#C81770] transition-colors">
              Send Enquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
