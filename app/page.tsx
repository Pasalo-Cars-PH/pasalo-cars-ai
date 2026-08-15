"use client";

import { useMemo, useState } from "react";

const brands = ["All brands", "Toyota", "Mitsubishi", "Nissan", "Ford", "BYD", "Hyundai", "MG", "Geely", "Chery"];
const budgets = ["Any monthly", "≤ ₱15k", "≤ ₱25k", "≤ ₱35k", "≤ ₱50k"];

export default function Home() {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("All brands");
  const [budget, setBudget] = useState("Any monthly");
  const [aiMessage, setAiMessage] = useState("Tell me your ideal car and I’ll turn it into a smart search brief.");
  const [price, setPrice] = useState(1200000);
  const [cashOut, setCashOut] = useState(200000);
  const [term, setTerm] = useState(60);
  const monthly = useMemo(() => Math.max(price - cashOut, 0) / Math.max(term, 1), [price, cashOut, term]);

  function runMatch(text = query) {
    const brief = [text, brand !== "All brands" ? brand : "", budget !== "Any monthly" ? budget : ""].filter(Boolean).join(" · ");
    setAiMessage(brief ? `Smart search brief: ${brief}. The live marketplace below remains the source of truth for current units, details, testimonials and reviews.` : "Try: Toyota SUV around ₱25k/month in Cavite with low cash-out.");
    document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-[#050b14] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050b14]/85 backdrop-blur-xl"><div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#top" className="flex items-center gap-3 font-black tracking-tight"><span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-yellow-300 to-orange-400 text-sm text-slate-950 shadow-lg shadow-yellow-400/10">PC</span><span>Pasalo Cars <span className="text-yellow-300">PH</span></span></a>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-300 md:flex"><a href="#ai" className="hover:text-white">AI Match</a><a href="#inventory" className="hover:text-white">Inventory</a><a href="#tools" className="hover:text-white">Buyer Tools</a><a href="#trust" className="hover:text-white">Reviews</a></nav>
        <a href="#inventory" className="rounded-xl bg-white px-4 py-2.5 text-sm font-black text-slate-950 hover:bg-yellow-300">Browse Units</a>
      </div></header>

      <main id="top">
        <section className="relative overflow-hidden px-5 pb-10 pt-16 lg:px-8 lg:pt-24"><div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl"/><div className="relative mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-300/20 bg-yellow-300/10 px-3 py-2 text-xs font-black uppercase tracking-wider text-yellow-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/> AI-powered PH car marketplace</div>
          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-[.95] tracking-[-.04em] sm:text-6xl lg:text-8xl">Find the right car.<br/><span className="text-yellow-300">Without the usual hassle.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">A smarter front door for Pasalo, Assume Balance and available vehicle opportunities. Search by budget, brand or simply describe what you need.</p>
          <div className="mt-8 grid gap-2 rounded-2xl border border-white/10 bg-[#0a1727]/90 p-2 shadow-2xl md:grid-cols-[1.6fr_.75fr_.75fr_auto]">
            <input value={query} onChange={(e)=>setQuery(e.target.value)} onKeyDown={(e)=>e.key === "Enter" && runMatch()} placeholder="Try: Toyota SUV under ₱25k/month, Cavite..." className="min-w-0 rounded-xl bg-[#102238] px-4 py-4 text-sm text-white outline-none placeholder:text-slate-500"/>
            <select value={brand} onChange={(e)=>setBrand(e.target.value)} className="rounded-xl bg-[#102238] px-4 py-4 text-sm text-white outline-none">{brands.map(x=><option key={x}>{x}</option>)}</select>
            <select value={budget} onChange={(e)=>setBudget(e.target.value)} className="rounded-xl bg-[#102238] px-4 py-4 text-sm text-white outline-none">{budgets.map(x=><option key={x}>{x}</option>)}</select>
            <button onClick={()=>runMatch()} className="rounded-xl bg-yellow-300 px-6 py-4 text-sm font-black text-slate-950 hover:bg-yellow-200">AI Search</button>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4">{[["Live","Available opportunities"],["PH","Local marketplace focus"],["AI","Smart matching experience"],["24/7","Browse anytime"]].map(([a,b])=><div key={a} className="rounded-2xl border border-white/10 bg-[#0b1726]/80 p-4"><div className="text-xl font-black">{a}</div><div className="mt-1 text-xs text-slate-400">{b}</div></div>)}</div>
        </div></section>

        <section id="ai" className="px-5 py-10 lg:px-8 lg:py-16"><div className="mx-auto max-w-7xl"><div className="mb-5 text-xs font-black uppercase tracking-[.18em] text-yellow-300">AI Concierge</div><div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#102238] to-[#091522] p-7 shadow-2xl"><div className="inline-flex rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-2 text-xs font-black text-blue-200">✦ Smart Match</div><h2 className="mt-4 text-3xl font-black tracking-tight">Tell us what you want.</h2><p className="mt-2 max-w-2xl text-slate-300">{aiMessage}</p><div className="mt-6 flex gap-2 rounded-2xl border border-white/10 bg-[#050b14] p-2"><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Describe your ideal car..." className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none"/><button onClick={()=>runMatch()} className="rounded-xl bg-blue-400 px-4 py-2 text-sm font-black text-slate-950">Match</button></div><div className="mt-3 flex flex-wrap gap-2">{["SUV around ₱25k/month","Toyota under ₱30k","Brand new EV / hybrid","Lowest cash-out"].map(x=><button key={x} onClick={()=>{setQuery(x);runMatch(x)}} className="rounded-xl border border-[#244462] bg-[#112943] px-3 py-2 text-xs font-bold text-slate-200 hover:border-yellow-300/50">{x}</button>)}</div></div>
          <div className="rounded-3xl border border-white/10 bg-[#0b1726] p-6">{[["⌕","Smart discovery","Search by needs, not just model."],["₱","Payment-first browsing","Think monthly budget before badge."],["♡","Shortlist","Keep promising units in one place."],["✓","Human handoff","Move from browsing to inquiry fast."]].map(([i,t,d])=><div key={t} className="flex gap-3 border-b border-white/10 py-4 last:border-0"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#152e49] text-lg">{i}</span><div><b className="text-sm">{t}</b><p className="mt-1 text-xs text-slate-400">{d}</p></div></div>)}</div>
        </div></div></section>

        <section id="inventory" className="px-5 py-10 lg:px-8 lg:py-16"><div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="text-xs font-black uppercase tracking-[.18em] text-yellow-300">Current Marketplace</div><h2 className="mt-2 text-3xl font-black tracking-tight">Available units & existing reviews</h2><p className="mt-2 text-sm text-slate-400">The original inventory, testimonials and reviews are intentionally preserved below.</p></div><a href="https://pasalo-cars-ph.vercel.app" target="_blank" rel="noreferrer" className="w-fit rounded-xl border border-yellow-300/30 bg-yellow-300/10 px-4 py-3 text-xs font-black text-yellow-300">Open original marketplace ↗</a></div>
          <div className="mt-5 overflow-hidden rounded-3xl border border-yellow-300/15 bg-[#07111f] shadow-2xl"><div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div><b className="text-sm">Live listings</b><div className="mt-1 text-xs text-slate-500">Existing units, details, testimonials and reviews stay intact.</div></div><span className="text-xs font-black text-emerald-400">LIVE</span></div><iframe title="Pasalo Cars PH existing marketplace" src="https://pasalo-cars-ph.vercel.app" className="h-[1100px] w-full border-0 bg-black" loading="lazy"/></div>
        </div></section>

        <section id="tools" className="px-5 py-10 lg:px-8 lg:py-16"><div className="mx-auto max-w-7xl"><div className="text-xs font-black uppercase tracking-[.18em] text-yellow-300">Buyer Tools</div><h2 className="mt-2 text-3xl font-black tracking-tight">Make a better decision faster.</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{[["▣","Payment calculator","Estimate a target monthly payment before you inquire."],["↔","Compare shortlist","Keep the strongest opportunities in one decision set."],["⚡","Fast inquiry","Turn your budget and preferences into a concise buyer brief."]].map(([i,t,d])=><div key={t} className="rounded-3xl border border-white/10 bg-[#0b1726] p-6"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#152e49]">{i}</span><h3 className="mt-4 font-black">{t}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{d}</p></div>)}</div>
          <div className="mt-4 grid gap-5 rounded-3xl border border-white/10 bg-gradient-to-b from-[#102238] to-[#091522] p-6 md:grid-cols-2"><div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1"><label className="text-xs font-bold text-slate-400">Vehicle price / loan amount<input type="number" value={price} onChange={(e)=>setPrice(Number(e.target.value))} className="mt-2 w-full rounded-xl border border-white/10 bg-[#07111f] px-3 py-3 text-white outline-none"/></label><label className="text-xs font-bold text-slate-400">Down payment / cash-out<input type="number" value={cashOut} onChange={(e)=>setCashOut(Number(e.target.value))} className="mt-2 w-full rounded-xl border border-white/10 bg-[#07111f] px-3 py-3 text-white outline-none"/></label><label className="text-xs font-bold text-slate-400">Term (months)<input type="number" value={term} onChange={(e)=>setTerm(Number(e.target.value))} className="mt-2 w-full rounded-xl border border-white/10 bg-[#07111f] px-3 py-3 text-white outline-none"/></label></div><div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#07111f] p-6"><span className="text-xs text-slate-500">Simple principal estimate · interest excluded</span><strong className="my-2 text-4xl font-black text-emerald-400">₱{Math.round(monthly).toLocaleString("en-PH")}</strong><span className="text-xs text-slate-500">Use actual bank / seller terms for final figures.</span></div></div>
        </div></section>

        <section id="trust" className="px-5 py-10 lg:px-8 lg:py-16"><div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-[#0b1726] p-7"><div className="text-xs font-black uppercase tracking-[.18em] text-yellow-300">Trust & Social Proof</div><h2 className="mt-2 text-3xl font-black tracking-tight">Your existing testimonials stay.</h2><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">We are not deleting or replacing your current customer reviews. They remain in the original marketplace embedded above, so the new AI experience sits on top of the existing proof instead of starting over.</p></div></section>
      </main>
      <footer className="border-t border-white/10 px-5 py-12 text-center text-xs text-slate-500">© Pasalo Cars PH · AI marketplace experience · Existing listings and reviews preserved.</footer>
    </div>
  );
}
