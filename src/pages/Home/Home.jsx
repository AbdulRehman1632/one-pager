import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Wrench, ShieldCheck, Headphones, MapPin, Phone, MessageCircle, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.22),transparent_34%),radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_32%)]" />

      <header className="relative z-10 max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-blue-500 shadow-lg shadow-emerald-500/25 flex items-center justify-center">
            <Smartphone className="w-7 h-7 text-white" />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-slate-950 rounded-full flex items-center justify-center text-[10px] font-black text-emerald-300 border border-emerald-300">A</div>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight">Al-Noor Umer</h1>
            <p className="text-xs uppercase tracking-[0.28em] text-emerald-300">Mobile</p>
          </div>
        </div>
        <a href="tel:+923000000000" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 px-5 py-2 text-sm font-semibold transition">
          <Phone className="w-4 h-4" /> Call Now
        </a>
      </header>

      <main className="relative z-10">
        <section className="max-w-7xl mx-auto px-6 pt-12 pb-16 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 border border-emerald-300/20 px-4 py-2 text-sm text-emerald-200 mb-6">
              <Star className="w-4 h-4" /> Trusted Mobile Sales & Repair Shop
            </div>
            <h2 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6">
              Your Mobile,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-blue-400">Our Care.</span>
            </h2>
            <p className="text-lg text-slate-300 leading-8 max-w-xl mb-8">
              Buy, sell, repair, and accessorize your smartphone with confidence. Al-Noor Umer Mobile offers reliable service, genuine accessories, quick repairs, and honest guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/923000000000" className="inline-flex justify-center items-center gap-2 rounded-2xl bg-emerald-400 text-slate-950 px-7 py-4 font-black hover:bg-emerald-300 transition shadow-lg shadow-emerald-500/25">
                <MessageCircle className="w-5 h-5" /> WhatsApp Us
              </a>
              <a href="#services" className="inline-flex justify-center items-center gap-2 rounded-2xl bg-white/10 border border-white/15 px-7 py-4 font-bold hover:bg-white/15 transition">
                View Services
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="rounded-[2.5rem] bg-white/10 border border-white/15 p-6 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[2rem] bg-slate-900 border border-white/10 p-5">
                <div className="aspect-[4/5] rounded-[1.7rem] bg-gradient-to-br from-slate-800 via-slate-950 to-emerald-950 border border-white/10 flex flex-col justify-between p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-slate-400">Premium Deals</p>
                      <h3 className="text-3xl font-black mt-1">Latest Phones</h3>
                    </div>
                    <Smartphone className="w-10 h-10 text-emerald-300" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      "New Mobiles",
                      "Used Phones",
                      "Accessories",
                      "Fast Repair"
                    ].map((item) => (
                      <div key={item} className="rounded-2xl bg-white/10 border border-white/10 p-4 text-center font-bold text-sm">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="rounded-3xl bg-emerald-400 text-slate-950 p-5">
                    <p className="text-sm font-bold opacity-80">Special Offer</p>
                    <p className="text-2xl font-black">Screen Protector + Cover Deals</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="services" className="max-w-7xl mx-auto px-6 py-14">
          <div className="text-center mb-10">
            <p className="text-emerald-300 font-bold uppercase tracking-[0.25em] text-sm">What We Offer</p>
            <h2 className="text-4xl md:text-5xl font-black mt-3">Complete Mobile Solutions</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { icon: Smartphone, title: "Buy & Sell", text: "New and used smartphones at fair prices." },
              { icon: Wrench, title: "Repair Service", text: "Screen, charging, battery and software fixes." },
              { icon: ShieldCheck, title: "Accessories", text: "Covers, protectors, chargers and handsfree." },
              { icon: Headphones, title: "Customer Support", text: "Friendly guidance before and after purchase." }
            ].map((service) => (
              <div key={service.title} className="rounded-3xl bg-white/10 border border-white/10 p-6 hover:bg-white/15 transition">
                <service.icon className="w-10 h-10 text-emerald-300 mb-5" />
                <h3 className="text-xl font-black mb-3">{service.title}</h3>
                <p className="text-slate-300 leading-7">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div className="rounded-[2rem] bg-gradient-to-r from-emerald-400 to-blue-500 p-1 shadow-2xl shadow-emerald-500/20">
            <div className="rounded-[1.8rem] bg-slate-950 p-8 md:p-10 grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-2">
                <h2 className="text-3xl md:text-4xl font-black mb-4">Visit Al-Noor Umer Mobile Today</h2>
                <p className="text-slate-300 leading-7">For mobile phones, accessories, repairs, and trusted advice, contact us or visit our shop.</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-200"><Phone className="w-5 h-5 text-emerald-300" /> +92 300 0000000</div>
                <div className="flex items-center gap-3 text-slate-200"><MapPin className="w-5 h-5 text-emerald-300" /> Your Shop Address Here</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-slate-400 text-sm">
        © 2026 Al-Noor Umer Mobile. All rights reserved.
      </footer>
    </div>
  );
}
