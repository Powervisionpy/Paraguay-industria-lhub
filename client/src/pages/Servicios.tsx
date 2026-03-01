import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Globe2, Landmark, Hammer, Users, ArrowRight, ShieldCheck, Zap, BarChart3, Rocket, HeartHandshake, Briefcase, Building2, UserCheck, CreditCard, Sparkles, Target, Layers, Award } from "lucide-react";
import { Link } from "wouter";
import { useRef } from "react";
import paraguayNature from "@assets/oZ78EzSOklYrWRTjLw54gW9kNRAKUFH6AoefZZFS_1772312336671.jpg";
import logo from "@assets/Paraguay_Industrial_Hub__2_-removebg-preview_1772213139729.png";

export default function Servicios() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const serviceCategories = [
    {
      title: "Landing Strategy",
      subtitle: "Soft Landing",
      icon: HeartHandshake,
      color: "from-sky-400 to-blue-600",
      description: "We analyze your business so you enter the Paraguayan market with a bulletproof strategy.",
      items: [
        { label: "Industrial Diagnosis", detail: "Maquila vs General Regime optimization." },
        { label: "Local Business Plan", detail: "Full cost, tax, and logistics projections." },
        { label: "Strategic Location", detail: "Real estate sourcing for industrial plants." }
      ]
    },
    {
      title: "Fiscal Incentives",
      subtitle: "Maquila & Benefits",
      icon: Zap,
      color: "from-amber-400 to-orange-600",
      description: "Maximizing profitability by leveraging Paraguay's unique legal and fiscal framework.",
      items: [
        { label: "Maquila Approval", detail: "End-to-end CNIME program management." },
        { label: "Law 60/90 Exemptions", detail: "Zero-tariff machinery import management." },
        { label: "Energy Contracts", detail: "Preferential high-voltage industrial rates." }
      ]
    },
    {
      title: "Legal & Corporate",
      subtitle: "Residency & Banking",
      icon: Landmark,
      color: "from-emerald-400 to-teal-600",
      description: "Making your operation legal, banking-compliant, and residency-ready from day one.",
      items: [
        { label: "Corporate ID & Residency", detail: "For international partners and directors." },
        { label: "Banking Compliance", detail: "High-level profile assembly for local banks." },
        { label: "Company Formation", detail: "Record-time incorporation and tax ID." }
      ]
    },
    {
      title: "Managed Operations",
      subtitle: "Back Office Hub",
      icon: Briefcase,
      color: "from-purple-400 to-indigo-600",
      description: "You focus on production. We handle the local administrative complexity.",
      items: [
        { label: "Accounting & Audit", detail: "Full tax compliance and reporting." },
        { label: "Human Resources", detail: "Labor contracts and social security (IPS)." },
        { label: "Customs & Logistics", detail: "Import/Export operational support." }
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
            style={{ y: heroY, opacity }}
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
                Solutions Architecture
              </span>
              <h1 className="text-5xl md:text-8xl font-display font-black text-white mb-8 uppercase tracking-tighter leading-[0.9]">
                360° <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">Execution</span>
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-sky-500 to-blue-600 mx-auto rounded-full shadow-lg shadow-sky-500/20" />
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-30 pb-32">
          {/* Methodology Card - Luxury Treatment */}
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
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="font-display font-bold uppercase tracking-[0.2em] text-[10px]">Operational Methodology</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-black text-slate-900 mb-8 uppercase tracking-tight leading-tight">
                  Results-Driven <br/><span className="text-sky-600">Execution</span>
                </h2>
                <p className="text-xl text-slate-500 font-light leading-relaxed max-w-2xl">
                  We don’t deliver passive advice. We deliver operational reality. Our role is to be your <span className="font-semibold text-slate-900 underline decoration-sky-500/30 decoration-4 underline-offset-4">on-the-ground technical arm</span>. From securing industrial land to navigating complex tax approvals, we handle the friction.
                </p>
              </div>
              <div className="bg-slate-50/50 p-12 flex flex-col justify-center space-y-10">
                <div className="relative">
                  <div className="absolute -left-4 top-0 w-1 h-full bg-sky-500/20" />
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-bold">Market Entry</p>
                  <p className="text-4xl font-display font-black text-sky-600 tracking-tighter uppercase">Rapid Deployment</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-4 top-0 w-1 h-full bg-slate-200" />
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 font-bold">Accountability</p>
                  <p className="text-4xl font-display font-black text-slate-900 tracking-tighter uppercase">Radical Transparency</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 mb-32">
            {serviceCategories.map((category, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="group bg-white p-12 rounded-2xl border border-slate-100 hover:border-sky-200 shadow-sm hover:shadow-xl hover:shadow-sky-500/5 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} opacity-[0.03] -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform duration-700`} />
                
                <div className="flex items-center gap-5 mb-8">
                  <div className={`w-14 h-14 bg-gradient-to-br ${category.color} text-white rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/20`}>
                    <category.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sky-600 font-display font-bold uppercase tracking-widest text-[10px] mb-1">{category.subtitle}</p>
                    <h2 className="text-2xl font-display font-black text-slate-900 uppercase tracking-tight">
                      {category.title}
                    </h2>
                  </div>
                </div>
                <p className="text-slate-500 font-light leading-relaxed mb-8 group-hover:text-slate-700 transition-colors">{category.description}</p>
                <div className="grid gap-4">
                  {category.items.map((item, j) => (
                    <div key={j} className="flex gap-4 text-slate-500 leading-relaxed font-light">
                      <div className={`mt-2 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.color} flex-shrink-0 shadow-sm`} />
                      <div>
                        <p className="font-display font-black text-slate-900 uppercase text-[10px] tracking-widest mb-0.5">{item.label}</p>
                        <p className="text-sm">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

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
      </main>
    </div>
  );
}
