import { motion, useScroll, useTransform } from "framer-motion";
import { SmartQuiz } from "@/components/SmartQuiz";
import { ArrowDown, Battery, TrendingUp, Users, Check, Globe2, Info, Zap, Target, ShieldCheck, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "wouter";
import logo from "@assets/Paraguay_Industrial_Hub__2_-removebg-preview_1771421469726.png";
import heroVideo from "@assets/Diseño_sin_título_(26)_1771080308908.mp4";

import { Navbar } from "@/components/Navbar";

export default function Home() {
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-sky-200 selection:text-slate-900">
      <Navbar />
      {/* Hero Section */}
      <section ref={scrollRef} className="relative h-screen overflow-hidden flex items-center justify-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/60 z-10" />
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-80 grayscale"
          >
            <source src={heroVideo} type="video/mp4" /> 
          </video>
        </div>

        {/* Hero Content */}
        <motion.div 
          style={{ y, opacity }}
          className="relative z-20 text-center px-4 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-sky-400 font-display text-xl md:text-2xl uppercase tracking-[0.2em] mb-4">
              Paraguay Industrial Hub
            </h2>
            <h1 className="md:text-7xl lg:text-8xl font-display font-bold text-white uppercase mb-8 text-[67px]">
              Paraguay Industrial Hub: <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400 text-[33px]">
                Your Unfair Advantage in Global Production
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed mb-12">
              We provide the end-to-end strategy and on-the-ground execution your industry needs to thrive in Paraguay—leveraging Maquila incentives, 100% green energy, and the region’s lowest tax burden.
            </p>
            
            <a href="#assessment" className="inline-block group">
              <div className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 uppercase tracking-widest font-medium transition-all duration-300 flex items-center gap-3">
                Get in Touch
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </div>
            </a>
          </motion.div>
        </motion.div>
      </section>
      {/* Value Props Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: TrendingUp,
                title: "Investment Grade",
                color: "from-blue-500 to-cyan-500",
                desc: "Stable macroeconomics with consistent growth and low inflation rates in the region."
              },
              {
                icon: Battery,
                title: "Clean Energy Surplus",
                color: "from-sky-400 to-blue-600",
                desc: "100% renewable hydroelectric power at one of the lowest industrial rates in the world."
              },
              {
                icon: Users,
                title: "Demographic Bonus",
                color: "from-indigo-500 to-purple-600",
                desc: "Young, trainable workforce with competitive labor costs and high adaptability."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group p-10 rounded-[2.5rem] border border-slate-100 hover:border-sky-200 transition-all duration-500 bg-white hover:shadow-2xl hover:shadow-sky-500/5 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-[0.02] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700`} />
                <div className={`w-16 h-16 bg-gradient-to-br ${item.color} text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-sky-500/20 group-hover:rotate-6 transition-all duration-500`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-black uppercase mb-4 text-slate-900 tracking-tight">{item.title}</h3>
                <p className="text-slate-500 font-light leading-relaxed text-lg">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* About Us Section - Redesigned for High-End UX/UI */}
      <section id="about" className="py-32 bg-white relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            {/* Left Column: Narrative & Identity */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-sky-50 border border-sky-100 text-sky-600 text-[10px] font-black uppercase tracking-[0.3em] mb-8">
                <Globe2 className="w-4 h-4" /> Strategic Partner
              </div>
              
              <h2 className="text-5xl md:text-7xl font-display font-black text-slate-900 mb-10 uppercase tracking-tighter leading-[0.9]">
                Your On-the-Ground <br/>
                <span className="text-sky-600">Strategic Partner</span>
              </h2>

              <div className="space-y-8 pr-8">
                <p className="text-2xl font-light leading-relaxed text-slate-600">
                  We are a high-performance team of multi-disciplinary professionals driven by a single mission: <span className="text-slate-900 font-medium">to make Paraguay the most profitable chapter of your industrial history.</span>
                </p>
                <p className="text-lg font-light leading-relaxed text-slate-500">
                  Combining youthful energy with deep local expertise, we operate as a strategic engine that bridges the gap between global industrial standards and Paraguayan opportunities. We don’t just deliver reports; we deliver operational realities.
                </p>
              </div>

              <div className="mt-16 grid sm:grid-cols-3 gap-8">
                {[
                  { title: "Agility", icon: Zap, color: "text-amber-500", desc: "Moving at the speed of global markets." },
                  { title: "Precision", icon: Target, color: "text-sky-500", desc: "Eliminating friction and bureaucracy." },
                  { title: "Commitment", icon: ShieldCheck, color: "text-emerald-500", desc: "End-to-end operational execution." }
                ].map((stat, i) => (
                  <div key={i} className="group">
                    <stat.icon className={`w-8 h-8 ${stat.color} mb-4 group-hover:scale-110 transition-transform`} />
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-2">{stat.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-light">{stat.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Value Proposition & Social Proof */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 space-y-8"
            >
              <div className="bg-slate-900 p-12 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-sky-500/20 transition-colors duration-700" />
                
                <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-8 relative z-10">
                  Why Choose <br/>Paraguay Industrial Hub?
                </h3>
                
                <div className="space-y-8 relative z-10">
                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:border-sky-500/50 transition-colors">
                      <Users className="w-6 h-6 text-sky-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest mb-2">Direct Execution</h4>
                      <p className="text-sm text-slate-400 font-light leading-relaxed">
                        No junior analysts. You work directly with the strategists who navigate ministries and secure industrial sites.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:border-sky-500/50 transition-colors">
                      <Globe2 className="w-6 h-6 text-sky-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-widest mb-2">The Local Gateway</h4>
                      <p className="text-sm text-slate-400 font-light leading-relaxed">
                        Direct access to government authorities and key industrial partners. We ensure your operation works from day one.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-sky-400 font-black mb-1">Global Standards</p>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-black">Local Realities</p>
                  </div>
                  <div className="w-12 h-1.5 bg-sky-500 rounded-full" />
                </div>
              </div>

              {/* Approach Cards */}
              <div className="grid gap-4">
                {[
                  { title: "End to End Commitment", detail: "Your eyes and ears on the ground until plant startup." },
                  { title: "Result Oriented", detail: "We measure success by your ROI and competitiveness." }
                ].map((item, i) => (
                  <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-sky-200 transition-all flex items-center justify-between group cursor-default">
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-light">{item.detail}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-sky-500 group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Comparison Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sky-400 font-display text-lg uppercase tracking-widest mb-4">Competitive Advantage</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">Why Paraguay?</h3>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                The numbers speak for themselves. Paraguay offers a radically more efficient cost structure for industrial operations compared to regional neighbors.
              </p>
              <ul className="space-y-4 mb-12">
                {[
                  "Lowest tax burden in the region",
                  "Simplified unified tax regimes",
                  "Abundant clean energy availability",
                  "Strategic location in the heart of South America"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <Check className="w-5 h-5 text-sky-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-sm p-8 backdrop-blur-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-4 font-display uppercase text-sm text-slate-400 tracking-wider">Concept</th>
                    <th className="py-4 font-display uppercase text-sm text-slate-400 tracking-wider">Region Avg</th>
                    <th className="py-4 font-display uppercase text-sm text-sky-400 tracking-wider">Paraguay</th>
                  </tr>
                </thead>
                <tbody className="font-light">
                  <tr className="border-b border-white/5">
                    <td className="py-6">Corporate Tax</td>
                    <td className="py-6 text-slate-300">25 - 34%</td>
                    <td className="py-6 text-white font-medium text-lg">10%</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-6">VAT (IVA)</td>
                    <td className="py-6 text-slate-300">18 - 21%</td>
                    <td className="py-6 text-white font-medium text-lg">10%</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-6">Dividends Tax</td>
                    <td className="py-6 text-slate-300">10 - 15%</td>
                    <td className="py-6 text-white font-medium text-lg">8%</td>
                  </tr>
                  <tr>
                    <td className="py-6">Industrial Energy</td>
                    <td className="py-6 text-slate-300">$90+ / MWh</td>
                    <td className="py-6 text-white font-medium text-lg text-sky-400">$35-45 / MWh</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      {/* Smart Quiz Section */}
      <section id="assessment" className="py-32 bg-slate-50 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100 -skew-x-12 translate-x-1/4 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-sky-600 font-display md:text-[clamp(2.5rem,6vw,4.5rem)] uppercase tracking-[0.15em] mb-8 font-black drop-shadow-md text-[40px] leading-tight">
                Start Your <br className="hidden md:block" /> Journey
              </h2>
              <div className="w-24 h-1.5 bg-sky-500 mx-auto mb-10 opacity-80" />
              <p className="text-slate-700 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed pt-8 border-t border-slate-200/60">
                Please complete this form so we can better understand your company and get in touch to advise you on industrial opportunities in Paraguay.
              </p>
            </motion.div>
          </div>

          <SmartQuiz />
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Globe2 className="w-8 h-8 text-sky-500" />
                <span className="text-2xl font-display font-bold text-white uppercase tracking-wider">
                  Paraguay Industrial Hub
                </span>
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
                <li><a href="#about" className="hover:text-sky-400 transition-colors">About Us</a></li>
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
                <li>Asunción, Paraguay</li>
                <li>Paseo la Galeria, Tower 2, Level 25</li>
                <li><a href="mailto:info@paraguayhub.com" className="text-sky-400 hover:underline">info@paraguayhub.com</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
