import { motion, useScroll, useTransform } from "framer-motion";
import { Globe2, TrendingUp, Map, Users, Lightbulb, ArrowLeft, ShieldCheck, Zap, BarChart3, Rocket, ArrowRight, Award } from "lucide-react";
import logo from "@assets/Paraguay_Industrial_Hub__2_-removebg-preview_1772213139729.png";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { useRef } from "react";
import paraguayNature from "@assets/oZ78EzSOklYrWRTjLw54gW9kNRAKUFH6AoefZZFS_1772312336671.jpg";

export default function ParaguayInfo() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const sections = [
    {
      title: "Macroeconomics",
      icon: TrendingUp,
      color: "from-blue-500 to-cyan-500",
      content: [
        "Investment Grade: Macroeconomic stability certified by international agencies.",
        "10-10-10 Tax System: 10% VAT, 10% Corporate Income Tax, 10% Personal Income Tax.",
        "Low Inflation: A history of monetary stability unique in the region.",
        "Fiscal Discipline: Low levels of public debt relative to GDP."
      ]
    },
    {
      title: "Strategic Geography",
      icon: Map,
      color: "from-emerald-500 to-teal-500",
      content: [
        "Heart of South America: Logistics hub between the main Mercosur markets.",
        "Paraná-Paraguay Waterway: Efficient access to the Atlantic Ocean for mass exports.",
        "Regional Connectivity: Immediate proximity to the industrial poles of Brazil and Argentina.",
        "Natural Resources: Abundance of fresh water and fertile land for the agro-processing industry."
      ]
    },
    {
      title: "Demographics and Talent",
      icon: Users,
      color: "from-orange-500 to-amber-500",
      content: [
        "Demographic Bonus: 70% of the population is under 35 years old.",
        "Trainable Workforce: High learning capacity and adaptability to technological processes.",
        "Competitive Costs: Region's most efficient social security and labor costs.",
        "Social Peace: Stability in labor relations and pro-employment legal framework."
      ]
    },
    {
      title: "Industrial Incentives",
      icon: Lightbulb,
      color: "from-purple-500 to-indigo-500",
      content: [
        "Maquila Regime: Single tax of 1% on the value added in Paraguay.",
        "Law 60/90: Total exemptions for the import of capital goods.",
        "100% Renewable Energy: Access to the cleanest energy matrix in the world.",
        "Energy Costs: Industrial rates between $35-45/MWh."
      ]
    }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-50/50 selection:bg-sky-200 selection:text-slate-900">
      <Navbar />

      <main className="relative">
        {/* Modern Hero with Glassmorphism */}
        <section className="relative h-[70vh] overflow-hidden flex items-center justify-center bg-slate-950">
          <motion.div 
            style={{ y: y1, opacity }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950 z-10" />
            <img 
              src={paraguayNature} 
              alt="Paraguay Landscape" 
              className="w-full h-full object-cover grayscale brightness-75 scale-110"
            />
          </motion.div>
          
          <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.3em] uppercase bg-sky-500/10 text-sky-400 border border-sky-500/20 backdrop-blur-md">
                Economic Resilience
              </span>
              <h1 className="text-5xl md:text-8xl font-display font-black text-white mb-8 uppercase tracking-tighter leading-[0.9]">
                Global <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">Stability Hub</span>
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-sky-500 to-blue-600 mx-auto rounded-full shadow-lg shadow-sky-500/20" />
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-30 pb-32">
          {/* Investment Grade Card - Luxury Treatment */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100 mb-24"
          >
            <div className="grid lg:grid-cols-3 gap-0">
              <div className="lg:col-span-2 p-8 md:p-16 border-r border-slate-50">
                <div className="flex items-center gap-3 text-sky-600 mb-6">
                  <div className="p-2 bg-sky-50 rounded-lg">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="font-display font-bold uppercase tracking-[0.2em] text-[10px]">Historic Milestone 2025</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-8 uppercase tracking-tight leading-tight">
                  Paraguay reaches <br/><span className="text-sky-600">Investment Grade</span>
                </h2>
                <p className="text-xl text-slate-500 font-light leading-relaxed max-w-2xl">
                  In December 2025, <span className="font-semibold text-slate-900 underline decoration-sky-500/30 decoration-4 underline-offset-4">Standard & Poor's (S&P)</span> raised Paraguay's sovereign rating to <span className="text-sky-700 font-bold">'BBB-'</span>. This confirms our position as a premier destination for secure, long-term industrial capital.
                </p>
              </div>
              <div className="bg-slate-50/50 p-12 flex flex-col justify-center space-y-10">
                <div className="relative">
                  <div className="absolute -left-4 top-0 w-1 h-full bg-sky-500/20" />
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-bold">S&P Global Ratings</p>
                  <p className="text-6xl font-display font-black text-sky-600 tracking-tighter">BBB-</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-[10px] uppercase tracking-widest text-emerald-600 font-black">Stable Outlook</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -left-4 top-0 w-1 h-full bg-slate-200" />
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-bold">Moody’s Investors Service</p>
                  <p className="text-6xl font-display font-black text-slate-900 tracking-tighter">Baa3</p>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-2">Investment Grade</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-32">
            {sections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white p-12 rounded-2xl border border-slate-100 hover:border-sky-200 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-sky-500/5 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${section.color} opacity-[0.03] -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform duration-700`} />
                
                <div className="flex items-center gap-5 mb-8">
                  <div className={`w-14 h-14 bg-gradient-to-br ${section.color} text-white rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20`}>
                    <section.icon className="w-7 h-7" />
                  </div>
                  <h2 className="text-2xl font-display font-black text-slate-900 uppercase tracking-tight">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-5">
                  {section.content.map((item, i) => (
                    <li key={i} className="flex gap-4 text-slate-500 leading-relaxed font-light group-hover:text-slate-700 transition-colors">
                      <div className={`mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${section.color} flex-shrink-0 shadow-sm`} />
                      <span className="text-[15px]">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Clean Energy Section - High Contrast */}
          <section className="relative py-32 rounded-[2rem] overflow-hidden bg-slate-900">
            <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#38bdf8_0%,transparent_50%)]" />
            </div>
            
            <div className="relative z-10 px-8 md:px-20">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center gap-3 text-sky-400 mb-6">
                    <Zap className="w-6 h-6" />
                    <span className="font-display font-bold uppercase tracking-[0.2em] text-xs">Energy Matrix</span>
                  </div>
                  <h3 className="text-4xl md:text-5xl font-display font-black text-white mb-8 uppercase leading-[1.1]">
                    Surplus and <br/><span className="text-sky-400">100% Clean Energy</span>
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-10 font-light text-xl">
                    Paraguay is the world's largest exporter of hydroelectric energy per capita. We guarantee an uninterrupted, 100% renewable supply for large-scale industrial operations at the most competitive rates globally.
                  </p>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                      <p className="text-5xl font-display font-black text-white mb-2">100%</p>
                      <p className="text-[10px] uppercase tracking-widest text-sky-400 font-black">Renewable Origin</p>
                    </div>
                    <div className="p-8 bg-sky-500 border border-sky-400 rounded-2xl shadow-xl shadow-sky-500/20">
                      <p className="text-5xl font-display font-black text-slate-950 mb-2">-$45</p>
                      <p className="text-[10px] uppercase tracking-widest text-slate-900 font-black">per MWh / Industrial</p>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-12 rounded-3xl border border-white/5 shadow-2xl relative z-10">
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-sky-500/10 blur-[80px]" />
                    <h3 className="text-3xl font-display font-black text-white mb-8 uppercase tracking-tight">10-10-10 System</h3>
                    <div className="space-y-6 mb-10">
                      {[
                        { label: "Value Added Tax", value: "10%" },
                        { label: "Corporate Income Tax", value: "10%" },
                        { label: "Personal Income Tax", value: "10%" }
                      ].map((tax, i) => (
                        <div key={i} className="flex justify-between items-center py-4 border-b border-white/5">
                          <span className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">{tax.label}</span>
                          <span className="text-2xl font-display font-black text-sky-400">{tax.value}</span>
                        </div>
                      ))}
                    </div>
                    <Link href="/servicios" className="group flex items-center justify-center gap-3 bg-white text-slate-900 w-full py-5 rounded-xl uppercase tracking-widest font-black text-xs transition-all hover:bg-sky-500 hover:text-white cursor-pointer">
                      Explore Execution Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <img 
                  src={logo} 
                  alt="Paraguay Industrial Hub" 
                  className="h-24 w-auto object-contain" 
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
    </div>
  );
}
