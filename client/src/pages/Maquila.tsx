import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Check, ShieldCheck, Zap, BarChart3, Rocket, ArrowRight, Globe2, Calculator, Percent, Factory } from "lucide-react";
import { Link } from "wouter";
import { useRef } from "react";
import logo from "@assets/Paraguay_Industrial_Hub__2_-removebg-preview_1772213139729.png";

export default function Maquila() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -50]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div ref={containerRef} className="min-h-screen bg-white selection:bg-sky-200 selection:text-slate-900">
      <Navbar />
      
      <main className="relative">
        {/* Cinematic Hero */}
        <section className="relative h-[80vh] flex items-center justify-center bg-slate-950 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/80 to-slate-950 z-10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0ea5e920_0%,transparent_50%)]" />
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale" />
          </div>

          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="relative z-20 text-center px-4 max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block px-4 py-1.5 mb-8 text-[10px] font-black tracking-[0.4em] uppercase bg-sky-500/10 text-sky-400 border border-sky-500/20 backdrop-blur-md rounded-full">
                Industrial Optimization
              </span>
              <h1 className="text-5xl md:text-8xl font-display font-black text-white mb-8 uppercase tracking-tighter leading-[0.9]">
                Maquila <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">1% Single Tax</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed mb-12">
                Replace traditional complexity with the most powerful industrial incentive in Mercosur. Turn Paraguay into your global production engine.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <div className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
                  <Percent className="w-5 h-5 text-sky-400" />
                  <span className="text-white font-display font-bold uppercase tracking-widest text-xs">1% Income Tax</span>
                </div>
                <div className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
                  <Factory className="w-5 h-5 text-sky-400" />
                  <span className="text-white font-display font-bold uppercase tracking-widest text-xs">Duty Free Imports</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Fiscal Efficiency - Dark Mode Aesthetics */}
        <section className="py-32 bg-slate-950 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="p-3 bg-sky-500/10 border border-sky-500/20 rounded-2xl inline-block mb-6">
                  <Calculator className="w-8 h-8 text-sky-400" />
                </div>
                <h2 className="text-sky-400 font-display text-sm uppercase tracking-[0.3em] mb-4 font-black">Unrivaled Profitability</h2>
                <h3 className="text-4xl md:text-6xl font-display font-black mb-8 uppercase tracking-tighter leading-tight">
                  The Power <br/>of 1% vs 10%
                </h3>
                <p className="text-slate-400 text-xl leading-relaxed mb-12 font-light">
                  The Maquila Regime reduces Paraguay's already competitive tax structure to its absolute minimum. This isn't just a benefit; it's a strategic weapon for global exporters.
                </p>
                <div className="space-y-6">
                  {[
                    "Single 1% tax on added value",
                    "Infinite raw material import suspension",
                    "Full Mercosur certificate of origin",
                    "Exemption from dividend remittance taxes"
                  ].map((item, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-sky-500 transition-colors duration-500">
                        <Check className="w-5 h-5 text-sky-400 group-hover:text-white" />
                      </div>
                      <span className="text-slate-300 font-light text-lg">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-sky-500/20 blur-[120px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity" />
                <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 p-8 md:p-16 rounded-[2.5rem] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] relative z-10">
                  <div className="flex items-center justify-between mb-12">
                    <h4 className="text-white font-display font-black uppercase tracking-widest text-sm">Fiscal Comparison</h4>
                    <div className="px-3 py-1 bg-sky-500 rounded-full text-[10px] font-black uppercase text-slate-950">Active Benefit</div>
                  </div>
                  <div className="space-y-8">
                    {[
                      { label: "Income Tax (IRE)", general: "10%", maquila: "1%", highlight: true },
                      { label: "Raw Material Import", general: "Variable", maquila: "0%", highlight: false },
                      { label: "VAT on Imports", general: "10%", maquila: "Suspended", highlight: false },
                      { label: "Profit Remittance", general: "8-15%", maquila: "Exempt", highlight: true }
                    ].map((row, i) => (
                      <div key={i} className="flex items-center justify-between py-6 border-b border-white/5 group/row">
                        <div>
                          <p className="text-slate-400 text-[10px] uppercase tracking-widest font-black mb-1">{row.label}</p>
                          <p className="text-slate-500 text-sm font-light">General: {row.general}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-display font-black ${row.highlight ? 'text-sky-400' : 'text-white'}`}>
                            {row.maquila}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits Grid - Clean & Minimalist */}
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-24">
              <span className="text-sky-600 font-display font-bold uppercase tracking-[0.3em] text-xs mb-4 inline-block">Strategic Edge</span>
              <h2 className="text-4xl md:text-6xl font-display font-black text-slate-900 uppercase tracking-tighter">Competitive <span className="text-sky-600">Dynamics</span></h2>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                {
                  icon: Zap,
                  title: "Tax Suspension",
                  desc: "Import machinery, capital goods, and raw materials with absolute 0% tariffs and perpetual VAT suspension."
                },
                {
                  icon: BarChart3,
                  title: "VAT Recovery",
                  desc: "Local purchase VAT is fully converted into Tax Credits, injecting liquidity back into your operational cash flow."
                },
                {
                  icon: Globe2,
                  title: "Mercosur Origin",
                  desc: "Bypass regional barriers. Access Brazil and Argentina with 0% tariff by leveraging Paraguayan certificate of origin."
                }
              ].map((benefit, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-slate-50 p-12 rounded-3xl border border-slate-100 hover:border-sky-200 hover:bg-white hover:shadow-[0_20px_40px_-15px_rgba(14,165,233,0.1)] transition-all duration-500"
                >
                  <div className="w-16 h-16 bg-white shadow-sm border border-slate-100 rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 group-hover:bg-sky-600 group-hover:text-white transition-all duration-500">
                    <benefit.icon className="w-8 h-8 text-sky-600 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-2xl font-display font-black text-slate-900 mb-6 uppercase tracking-tight">{benefit.title}</h4>
                  <p className="text-slate-500 leading-relaxed font-light text-lg">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={logo} 
                  alt="Paraguay Industrial Hub" 
                  className="h-16 w-auto object-contain" 
                />
              </div>
              <p className="max-w-md leading-relaxed mb-6 font-light">
                Your strategic partner for industrial relocation. We close the gap between global capital and Paraguay's competitive advantages.
              </p>
              <div className="text-sm font-light">
                &copy; {new Date().getFullYear()} Paraguay Industrial Hub. All rights reserved.
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-display uppercase tracking-widest mb-6 text-sm font-bold">Knowledge</h4>
              <ul className="space-y-4 font-light">
                <li><a href="/#about" className="hover:text-sky-400 transition-colors">About Us</a></li>
                <li><Link href="/paraguay-info" className="hover:text-sky-400 transition-colors cursor-pointer">Country Information</Link></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Success Stories</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Legal Framework</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-display uppercase tracking-widest mb-6 text-sm font-bold">Services</h4>
              <ul className="space-y-4 font-light">
                <li><Link href="/servicios" className="hover:text-sky-400 transition-colors cursor-pointer">Soft Landing</Link></li>
                <li><Link href="/maquila" className="hover:text-sky-400 transition-colors cursor-pointer">Maquila Regime</Link></li>
                <li><Link href="/servicios" className="hover:text-sky-400 transition-colors cursor-pointer">Legal & Banking Advisory</Link></li>
                <li><Link href="/servicios" className="hover:text-sky-400 transition-colors cursor-pointer">Back Office Management</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-display uppercase tracking-widest mb-6 text-sm font-bold">Contact</h4>
              <ul className="space-y-4 font-light">
                <li>San blas 2339 Asuncion Paraguay</li>
                <li>contacto +595972114811</li>
                <li><a href="mailto:info@netwall.com.py" className="text-sky-400 hover:underline">info@netwall.com.py</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
      </main>
    </div>
  );
}
