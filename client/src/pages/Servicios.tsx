import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Globe2, Landmark, Hammer, Users, ArrowRight, ShieldCheck, Zap, BarChart3, Rocket, HeartHandshake, Briefcase, Building2, UserCheck, CreditCard } from "lucide-react";
import { Link } from "wouter";

export default function Servicios() {
  const serviceCategories = [
    {
      title: "1. Landing Strategy (Soft Landing)",
      icon: HeartHandshake,
      description: "We analyze your business so you enter the Paraguayan market on the right foot.",
      items: [
        { label: "Industrial Diagnosis", detail: "We define whether your company fits in Maquila or General Regime." },
        { label: "Local Business Plan", detail: "Projections of costs, taxes, and logistics." },
        { label: "Strategic Location", detail: "We look for the ideal industrial warehouse (purchase or rent)." }
      ]
    },
    {
      title: "2. Maquila Regime and Tax Benefits",
      icon: Zap,
      description: "We maximize your profitability by taking advantage of Paraguay's legal incentives.",
      items: [
        { label: "Maquila Program Management", detail: "Full approval before CNIME." },
        { label: "Law 60/90 Exemptions", detail: "Zero tariffs to import your machinery." },
        { label: "Energy Contracts (ANDE)", detail: "We ensure power and preferential rates." }
      ]
    },
    {
      title: "3. Legal, Residency, and Banking",
      icon: Landmark,
      description: "We make your stay and that of your partners legal and operational from day 1.",
      items: [
        { label: "Residency and Paraguayan ID", detail: "Comprehensive management for partners and directors." },
        { label: "Opening Bank Accounts", detail: "We assemble your Compliance file for local banks." },
        { label: "Incorporation of Companies", detail: "Your company ready to invoice in record time." }
      ]
    },
    {
      title: "4. Back Office Management",
      icon: Briefcase,
      description: "You produce, we handle the bureaucracy.",
      items: [
        { label: "Accounting and Auditing", detail: "Tax compliance under Paraguayan standards." },
        { label: "HR Management", detail: "Labor contracts and registration in IPS/MTESS." },
        { label: "Foreign Trade", detail: "Support in imports and exports." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-32">
        {/* Hero Section */}
        <section className="py-24 bg-slate-900 text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-sky-500 font-display text-lg uppercase tracking-widest mb-4">Our Services</h2>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 uppercase tracking-tight">
                <span className="text-sky-500">360°</span> Solutions
              </h1>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
                Comprehensive support for industrial investors. From the first market analysis to daily operational management.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {serviceCategories.map((category, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-10 border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 flex flex-col h-full"
                >
                  <div className="flex items-start gap-6 mb-8">
                    <div className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center flex-shrink-0 group-hover:bg-sky-600 transition-colors duration-500">
                      <category.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-display font-bold text-slate-900 mb-2 uppercase tracking-tight">{category.title}</h3>
                      <p className="text-slate-500 font-light leading-relaxed">{category.description}</p>
                    </div>
                  </div>
                  
                  <div className="mt-auto space-y-6">
                    {category.items.map((item, j) => (
                      <div key={j} className="flex gap-4 p-4 bg-white border border-slate-100 group-hover:border-sky-100 transition-all">
                        <div className="mt-1.5 w-1.5 h-1.5 bg-sky-500 flex-shrink-0" />
                        <div>
                          <p className="font-display font-bold text-slate-900 uppercase text-sm tracking-wide mb-1">{item.label}</p>
                          <p className="text-slate-600 text-sm font-light leading-relaxed">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology / Commitment */}
        <section className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-sky-600/20 rounded-full blur-2xl" />
                <ShieldCheck className="w-16 h-16 text-sky-500 mb-8 relative z-10" />
                <h3 className="text-4xl font-display font-bold mb-8 uppercase tracking-tight">Execution Commitment</h3>
                <div className="space-y-6 text-slate-400 font-light leading-relaxed text-lg">
                  <p>
                    We do not limit ourselves to delivering consulting reports. We operate as your executing arm in Paraguay, managing bureaucracy so your team focuses on the core of your business: production.
                  </p>
                  <p>
                    Our "On-The-Ground" methodology ensures that each regulatory and operational milestone is met in record time, minimizing country risk and optimizing your investment ROI.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Total Transparency", icon: Zap },
                  { label: "Zero Bureaucracy", icon: BarChart3 },
                  { label: "Direct Local Network", icon: Globe2 },
                  { label: "24/7 Support", icon: Users }
                ].map((stat, i) => (
                  <div key={i} className="p-8 bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-center">
                    <stat.icon className="w-8 h-8 text-sky-500 mx-auto mb-4" />
                    <p className="text-xs uppercase tracking-widest font-bold text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-sky-600 text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 uppercase tracking-tight">Ready to land?</h2>
            <p className="text-xl text-sky-100 mb-12 font-light">
              Schedule a strategic session today and receive a preliminary feasibility analysis for your industry.
            </p>
            <Link href="/#assessment">
              <a className="inline-flex items-center gap-3 bg-white text-sky-600 px-10 py-5 uppercase tracking-widest font-bold hover:bg-slate-100 transition-all shadow-2xl shadow-sky-900/40">
                Contact a Specialist
                <ArrowRight className="w-5 h-5" />
              </a>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
