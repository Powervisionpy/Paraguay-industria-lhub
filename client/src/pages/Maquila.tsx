import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Check, ShieldCheck, Zap, BarChart3, Rocket, ArrowRight, Globe2 } from "lucide-react";
import { Link } from "wouter";

export default function Maquila() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-32">
        {/* Hero Section */}
        <section className="py-24 bg-slate-50 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6 uppercase tracking-tight">
                Maquila: Production with <span className="text-sky-600">1% Single Tax</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-12">
                Substitute the general regime with the most powerful export benefit in Mercosur. Turn Paraguay into your global production center with minimal operating costs.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Comparison Table Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sky-600 font-display text-lg uppercase tracking-widest mb-4">Fiscal Efficiency</h2>
                <h3 className="text-4xl font-display font-bold text-slate-900 mb-8 uppercase">The Power of 1% vs 10%</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 font-light">
                  Under the Maquila Regime, Paraguay's standard tax structure (already the lowest in the region) is reduced to its minimum expression to encourage industrial export.
                </p>
                <div className="space-y-4">
                  {[
                    "Single tax on the value added in Paraguay",
                    "Ideal for companies with a parent company abroad",
                    "Mercosur certificate of origin included",
                    "No limits on profit remittances"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-sky-100 flex items-center justify-center">
                        <Check className="w-3 h-3 text-sky-600" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 p-8 md:p-12 shadow-2xl">
                <table className="w-full text-left text-white">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="py-4 font-display uppercase text-xs text-slate-400 tracking-wider">Concept</th>
                      <th className="py-4 font-display uppercase text-xs text-slate-400 tracking-wider">General Regime</th>
                      <th className="py-4 font-display uppercase text-xs text-sky-400 tracking-wider">Maquila</th>
                    </tr>
                  </thead>
                  <tbody className="font-light">
                    <tr className="border-b border-white/5">
                      <td className="py-6 text-sm">Income Tax (IRE)</td>
                      <td className="py-6 text-slate-300">10%</td>
                      <td className="py-6 text-sky-400 font-bold text-lg">1%</td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-6 text-sm">Raw Material Import Tariffs</td>
                      <td className="py-6 text-slate-300">Variable</td>
                      <td className="py-6 text-white font-medium">0% (Suspension)</td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-6 text-sm">VAT on Import</td>
                      <td className="py-6 text-slate-300">10%</td>
                      <td className="py-6 text-white font-medium">Suspended</td>
                    </tr>
                    <tr>
                      <td className="py-6 text-sm">Profit Remittance</td>
                      <td className="py-6 text-slate-300">8 - 15%</td>
                      <td className="py-6 text-white font-medium">Exempt</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-3xl md:text-4xl font-display font-bold text-slate-900 mb-16 uppercase">Comprehensive Strategic Benefits</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Tax Suspension",
                  desc: "Import machinery, supplies, and raw materials with 0% tariffs and total VAT suspension."
                },
                {
                  icon: BarChart3,
                  title: "VAT Recovery",
                  desc: "VAT paid on local purchases is returned through Tax Credits for use in other taxes."
                },
                {
                  icon: Globe2,
                  title: "Mercosur Origin",
                  desc: "Access the markets of Brazil, Argentina, and Uruguay with 0% tariff by complying with origin rules."
                }
              ].map((benefit, i) => (
                <div key={i} className="bg-white p-10 border border-slate-100 hover:shadow-xl transition-all group">
                  <div className="w-12 h-12 bg-sky-600 text-white flex items-center justify-center mb-6">
                    <benefit.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-display font-bold text-slate-900 mb-4 uppercase">{benefit.title}</h4>
                  <p className="text-slate-600 leading-relaxed font-light">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-sky-600 text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 uppercase">Is your industry eligible?</h2>
            <p className="text-xl text-sky-100 mb-12 font-light">
              Conduct our technical assessment to determine the feasibility of your project under the Maquila regime.
            </p>
            <Link href="/#assessment">
              <a className="inline-flex items-center gap-3 bg-white text-sky-600 px-10 py-5 uppercase tracking-widest font-bold hover:bg-slate-100 transition-all">
                Start Feasibility Assessment
                <ArrowRight className="w-5 h-5" />
              </a>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
