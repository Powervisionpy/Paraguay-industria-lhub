import { motion, useScroll, useTransform } from "framer-motion";
import { Globe2, TrendingUp, Map, Users, Lightbulb, ArrowLeft, ShieldCheck, Zap, BarChart3, Rocket, ArrowRight, Award } from "lucide-react";
import logo from "@assets/Paraguay_Industrial_Hub__2_-removebg-preview_1771421469726.png";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { useRef } from "react";
import paraguayNature from "@/assets/paraguay-nature.jpg";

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
      content: [
        "Maquila Regime: Single tax of 1% on the value added in Paraguay.",
        "Law 60/90: Total exemptions for the import of capital goods.",
        "100% Renewable Energy: Access to the cleanest energy matrix in the world.",
        "Energy Costs: Industrial rates between $35-45/MWh."
      ]
    }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-white selection:bg-sky-200 selection:text-slate-900">
      <Navbar />

      <main className="relative">
        {/* Minimalist Parallax Hero */}
        <section className="relative h-[60vh] overflow-hidden flex items-center justify-center bg-slate-900">
          <motion.div 
            style={{ y: y1, opacity }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={paraguayNature} 
              alt="Paraguay Landscape" 
              className="w-full h-full object-cover opacity-40 grayscale"
            />
          </motion.div>
          
          <div className="relative z-10 text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-7xl font-display font-bold text-white mb-6 uppercase tracking-tighter">
                The most Stable <br/><span className="text-sky-400">Macroeconomic Platform in the Region</span>
              </h1>
              <div className="w-24 h-1 bg-sky-500 mx-auto" />
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-24">
          {/* Investment Grade Alert */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 shadow-2xl border border-slate-100 mb-20 grid md:grid-cols-3 gap-12 items-center"
          >
            <div className="col-span-2">
              <div className="flex items-center gap-3 text-sky-600 mb-4">
                <Award className="w-8 h-8" />
                <span className="font-display font-bold uppercase tracking-widest text-sm">Historic Milestone 2025</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 uppercase tracking-tight">
                Paraguay reaches <span className="text-sky-600">Investment Grade</span>
              </h2>
              <p className="text-lg text-slate-600 font-light leading-relaxed">
                In December 2025, <span className="font-bold text-slate-900">Standard & Poor's (S&P) Global Ratings</span> raised Paraguay's sovereign rating to <span className="bg-sky-50 px-2 font-bold text-sky-700">'BBB-'</span> with a stable outlook. Likewise, <span className="font-bold text-slate-900">Moody’s</span> granted the sovereign rating of <span className="bg-slate-100 px-2 font-bold text-slate-900">“Baa3”</span>, consolidating legal certainty and stability for foreign capital.
              </p>
            </div>
            <div className="bg-slate-50 p-8 border border-slate-100 flex flex-col justify-center text-center space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">S&P Global</p>
                <p className="text-4xl font-display font-bold text-sky-600 tracking-tighter">BBB-</p>
                <p className="text-[10px] uppercase tracking-widest text-sky-600/60 font-bold">Stable Outlook</p>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">Moody’s Ratings</p>
                <p className="text-4xl font-display font-bold text-slate-900 tracking-tighter">Baa3</p>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-24">
            {sections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 border border-slate-100 hover:border-sky-200 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center">
                    <section.icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-slate-900 uppercase tracking-tight">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-4">
                  {section.content.map((item, i) => (
                    <li key={i} className="flex gap-3 text-slate-600 leading-relaxed font-light">
                      <div className="mt-1.5 w-1.5 h-1.5 bg-sky-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Special Focus Section */}
          <section className="py-24 border-t border-slate-100">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-6 uppercase">Surplus and Clean Energy</h3>
                <p className="text-slate-600 leading-relaxed mb-8 font-light text-lg">
                  Paraguay is the world's largest exporter of hydroelectric energy per capita. With the Itaipú and Yacyretá dams, we guarantee an uninterrupted and 100% renewable supply for large-scale industrial operations.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="p-6 bg-slate-50 border border-slate-100">
                    <p className="text-4xl font-display font-bold text-sky-600 mb-2">100%</p>
                    <p className="text-sm uppercase tracking-widest text-slate-500 font-bold">Renewable</p>
                  </div>
                  <div className="p-6 bg-slate-50 border border-slate-100">
                    <p className="text-4xl font-display font-bold text-sky-600 mb-2">-$45</p>
                    <p className="text-sm uppercase tracking-widest text-slate-500 font-bold">per MWh</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-slate-900 p-12 text-white relative overflow-hidden"
              >
                <div className="relative z-10">
                  <h3 className="text-3xl font-display font-bold mb-6 uppercase">10-10-10 System</h3>
                  <p className="text-slate-400 leading-relaxed mb-8 font-light">
                    The most competitive standard tax base on the continent: 10% VAT, 10% Corporate Income Tax, and 10% Personal Income Tax. Simplicity that generates profitability.
                  </p>
                  <Link href="/servicios">
                    <a className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 transition-colors uppercase tracking-widest font-bold text-sm">
                      View Execution Services <ArrowRight className="w-4 h-4" />
                    </a>
                  </Link>
                </div>
              </motion.div>
            </div>
          </section>
        </div>
      </main>

      {/* Final CTA */}
      <section className="bg-slate-950 py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 uppercase tracking-tight">Scale your Production</h2>
          <Link href="/#assessment">
            <a className="inline-block bg-sky-600 hover:bg-sky-500 text-white px-10 py-5 uppercase tracking-widest font-bold transition-all">
              Feasibility Assessment
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
