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
                Maquila: Producción con <span className="text-sky-600">Tributo Único del 1%</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed mb-12">
                Sustituya el régimen general por el beneficio de exportación más potente del Mercosur. Convierta a Paraguay en su centro de producción global con costos operativos mínimos.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Comparison Table Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sky-600 font-display text-lg uppercase tracking-widest mb-4">Eficiencia Fiscal</h2>
                <h3 className="text-4xl font-display font-bold text-slate-900 mb-8 uppercase">El Poder del 1% vs 10%</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 font-light">
                  Bajo el Régimen de Maquila, la estructura impositiva estándar de Paraguay (que ya es la más baja de la región) se reduce a su mínima expresión para fomentar la exportación industrial.
                </p>
                <div className="space-y-4">
                  {[
                    "Impuesto único sobre el valor agregado en Paraguay",
                    "Ideal para empresas con matriz en el exterior",
                    "Certificación de origen Mercosur incluida",
                    "Sin límites a la remesa de utilidades"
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
                      <th className="py-4 font-display uppercase text-xs text-slate-400 tracking-wider">Concepto</th>
                      <th className="py-4 font-display uppercase text-xs text-slate-400 tracking-wider">Régimen General</th>
                      <th className="py-4 font-display uppercase text-xs text-sky-400 tracking-wider">Maquila</th>
                    </tr>
                  </thead>
                  <tbody className="font-light">
                    <tr className="border-b border-white/5">
                      <td className="py-6 text-sm">Impuesto a la Renta (IRE)</td>
                      <td className="py-6 text-slate-300">10%</td>
                      <td className="py-6 text-sky-400 font-bold text-lg">1%</td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-6 text-sm">Aranceles Importación MP</td>
                      <td className="py-6 text-slate-300">Variables</td>
                      <td className="py-6 text-white font-medium">0% (Suspensión)</td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="py-6 text-sm">IVA s/ Importación</td>
                      <td className="py-6 text-slate-300">10%</td>
                      <td className="py-6 text-white font-medium">Suspendido</td>
                    </tr>
                    <tr>
                      <td className="py-6 text-sm">Remesa de Utilidades</td>
                      <td className="py-6 text-slate-300">8 - 15%</td>
                      <td className="py-6 text-white font-medium">Exento</td>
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
            <h2 className="text-center text-3xl md:text-4xl font-display font-bold text-slate-900 mb-16 uppercase">Beneficios Estratégicos Integrales</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Suspensión de Impuestos",
                  desc: "Importe maquinaria, insumos y materias primas con 0% de aranceles y suspensión total de IVA."
                },
                {
                  icon: BarChart3,
                  title: "Recupero de IVA",
                  desc: "El IVA pagado en compras locales se devuelve mediante Créditos Fiscales para su uso en otros tributos."
                },
                {
                  icon: Globe2,
                  title: "Origen Mercosur",
                  desc: "Acceda a los mercados de Brasil, Argentina y Uruguay con 0% de arancel cumpliendo reglas de origen."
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
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 uppercase">¿Es su industria elegible?</h2>
            <p className="text-xl text-sky-100 mb-12 font-light">
              Realice nuestra evaluación técnica para determinar la factibilidad de su proyecto bajo el régimen de Maquila.
            </p>
            <Link href="/#assessment">
              <a className="inline-flex items-center gap-3 bg-white text-sky-600 px-10 py-5 uppercase tracking-widest font-bold hover:bg-slate-100 transition-all">
                Iniciar Evaluación de Factibilidad
                <ArrowRight className="w-5 h-5" />
              </a>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
