import { motion, useScroll, useTransform } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Globe2, Landmark, Hammer, Users, ArrowRight, ShieldCheck, Zap, BarChart3, Rocket, HeartHandshake, Briefcase, Building2, UserCheck, CreditCard, Sparkles, Target, Layers } from "lucide-react";
import { Link } from "wouter";
import { useRef } from "react";

export default function Servicios() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const heroY = useTransform(scrollYProgress, [0, 0.4], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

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
    <div ref={containerRef} className="min-h-screen bg-slate-50 selection:bg-sky-200 selection:text-slate-900">
      <Navbar />
      
      <main className="relative">
        {/* Modern Hero with Dynamic Gradients */}
        <section className="relative h-[60vh] flex items-center justify-center bg-slate-950 overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/80 to-slate-950 z-10" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-500/10 blur-[120px] rounded-full -mr-64 -mt-64" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full -ml-64 -mb-64" />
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
              <div className="flex items-center justify-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-sky-400" />
                <span className="text-sky-400 font-display font-bold uppercase tracking-[0.4em] text-[10px]">Solutions Architecture</span>
              </div>
              <h1 className="text-6xl md:text-9xl font-display font-black text-white mb-8 uppercase tracking-tighter leading-none">
                360° <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">Execution</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                We bridge the gap between global industrial standards and Paraguayan operational reality.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* Services High-End Grid */}
        <section className="py-32 -mt-24 relative z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {serviceCategories.map((category, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  className="group bg-white p-12 rounded-[2.5rem] border border-slate-100 hover:border-sky-200 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-20px_rgba(14,165,233,0.1)] transition-all duration-700 flex flex-col h-full relative overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} opacity-[0.02] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700`} />
                  
                  <div className="flex items-start gap-8 mb-12">
                    <div className={`w-20 h-20 bg-gradient-to-br ${category.color} text-white flex items-center justify-center rounded-2xl shadow-xl shadow-sky-500/20 group-hover:rotate-6 transition-transform duration-500`}>
                      <category.icon className="w-10 h-10" />
                    </div>
                    <div>
                      <p className="text-sky-600 font-display font-bold uppercase tracking-widest text-[10px] mb-2">{category.subtitle}</p>
                      <h3 className="text-3xl font-display font-black text-slate-900 mb-4 uppercase tracking-tight">{category.title}</h3>
                      <p className="text-slate-500 font-light leading-relaxed text-lg max-w-sm">{category.description}</p>
                    </div>
                  </div>
                  
                  <div className="mt-auto grid gap-4">
                    {category.items.map((item, j) => (
                      <div key={j} className="group/item flex items-center gap-6 p-6 rounded-2xl bg-slate-50/50 border border-slate-100/50 hover:bg-white hover:border-sky-100 transition-all duration-300">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color} shadow-sm group-hover/item:scale-150 transition-transform`} />
                        <div>
                          <p className="font-display font-black text-slate-900 uppercase text-xs tracking-widest mb-1">{item.label}</p>
                          <p className="text-slate-500 text-sm font-light leading-relaxed">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology - Precision Engineered */}
        <section className="py-40 bg-slate-950 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#38bdf8_0%,transparent_50%)]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-32 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
                  <Target className="w-4 h-4" /> Operational Methodology
                </div>
                <h3 className="text-5xl md:text-7xl font-display font-black mb-10 uppercase tracking-tighter leading-[0.9]">
                  Results-Driven <br/><span className="text-sky-500">Execution</span>
                </h3>
                <div className="space-y-8 text-slate-400 font-light leading-relaxed text-xl max-w-xl">
                  <p>
                    We don’t deliver passive advice. We deliver operational reality. Our role is to be your <span className="text-white font-medium">on-the-ground technical arm</span>.
                  </p>
                  <p>
                    From securing industrial land to navigating complex tax approvals, we handle the friction so your leadership can focus on what matters: <span className="text-white font-medium">Production and ROI</span>.
                  </p>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "Radical Transparency", icon: ShieldCheck, detail: "Direct pipeline to status" },
                  { label: "Zero Friction", icon: Zap, detail: "Bureaucracy eliminated" },
                  { label: "Strategic Network", icon: Globe2, detail: "Direct ministerial access" },
                  { label: "Rapid Deployment", icon: Rocket, detail: "Market entry in record time" }
                ].map((stat, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-10 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group text-left"
                  >
                    <stat.icon className="w-10 h-10 text-sky-500 mb-6 group-hover:scale-110 transition-transform" />
                    <p className="text-xs font-black uppercase tracking-widest text-white mb-2">{stat.label}</p>
                    <p className="text-xs text-slate-500 font-light">{stat.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Premium Final CTA */}
        <section className="py-40 bg-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <Layers className="w-12 h-12 text-sky-600 mx-auto mb-10" />
            <h2 className="text-5xl md:text-8xl font-display font-black text-slate-900 mb-10 uppercase tracking-tighter leading-none">
              Deploy your <br/><span className="text-sky-600">Vision</span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-500 mb-16 font-light max-w-2xl mx-auto">
              Schedule a strategic briefing to receive an initial industrial feasibility report.
            </p>
            <Link href="/#assessment">
              <a className="inline-flex items-center gap-6 bg-slate-900 hover:bg-sky-600 text-white px-16 py-8 rounded-full uppercase tracking-[0.2em] font-black text-sm transition-all hover:scale-105 active:scale-95 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.3)]">
                Connect with a Specialist
                <ArrowRight className="w-6 h-6" />
              </a>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
