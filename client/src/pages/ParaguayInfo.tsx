import { motion } from "framer-motion";
import { Globe2, TrendingUp, Map, Users, Lightbulb, ArrowLeft, ShieldCheck, Zap, BarChart3, Rocket } from "lucide-react";
import logo from "@assets/Paraguay_Industrial_Hub-removebg-preview_1771154643609.png";
import { Link } from "wouter";

export default function ParaguayInfo() {
  const sections = [
    {
      title: "Macroeconomía",
      icon: TrendingUp,
      content: [
        "Grado de Inversión: Estabilidad macroeconómica certificada por agencias internacionales.",
        "Sistema Tributario 10-10-10: 10% IVA, 10% Impuesto a la Renta Empresarial, 10% IRP.",
        "Baja Inflación: Historial de estabilidad monetaria único en la región.",
        "Disciplina Fiscal: Bajos niveles de deuda pública en relación al PIB."
      ]
    },
    {
      title: "Geografía Estratégica",
      icon: Map,
      content: [
        "Corazón de Sudamérica: Centro logístico entre los principales mercados del Mercosur.",
        "Hidrovía Paraná-Paraguay: Acceso eficiente al Océano Atlántico para exportaciones masivas.",
        "Conectividad Regional: Proximidad inmediata a los polos industriales de Brasil y Argentina.",
        "Recursos Naturales: Abundancia de agua dulce y tierras fértiles para la industria agro-procesadora."
      ]
    },
    {
      title: "Demografía y Talento",
      icon: Users,
      content: [
        "Bono Demográfico: El 70% de la población tiene menos de 35 años.",
        "Mano de Obra Entrenable: Alta capacidad de aprendizaje y adaptabilidad a procesos tecnológicos.",
        "Costos Competitivos: Carga social y costos laborales más eficientes de la región.",
        "Paz Social: Estabilidad en las relaciones laborales y marco legal pro-empleo."
      ]
    },
    {
      title: "Incentivos Industriales",
      icon: Lightbulb,
      content: [
        "Régimen de Maquila: Impuesto único del 1% sobre el valor agregado.",
        "Ley 60/90: Exenciones totales para la importación de bienes de capital.",
        "Energía 100% Renovable: Acceso a la matriz energética más limpia del mundo.",
        "Costos de Energía: Tarifas industriales entre $35-45/MWh."
      ]
    }
  ];

  const maquilaBenefits = [
    {
      region: "Mercosur (Brasil / Argentina / Uruguay)",
      advantage: "Acceso al mercado regional con 0% de arancel aduanero, aprovechando energía y mano de obra competitiva."
    },
    {
      region: "USA / Europa",
      advantage: "Eficiencia en Nearshoring: Ideal para diversificar cadenas de suministro con costos logísticos reducidos."
    },
    {
      region: "Región Andina (Bolivia / Chile)",
      advantage: "Hub de Exportación: Salida estratégica via Hidrovía con la carga tributaria más baja de la región."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-sky-200 selection:text-slate-900">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 group">
              <ArrowLeft className="w-5 h-5 text-slate-500 group-hover:text-sky-600 transition-colors" />
              <span className="font-display font-bold text-slate-900 uppercase tracking-wider">Volver</span>
            </a>
          </Link>
          <div className="flex items-center gap-2">
            <img src={logo} alt="Paraguay Industrial Hub" className="h-12 w-auto object-contain" />
          </div>
        </div>
      </header>

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6 uppercase tracking-tight">
              Información Estratégica
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
              Descubra por qué Paraguay se ha consolidado como el destino más competitivo para la relocalización industrial en Sudamérica.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {sections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 border border-slate-200 hover:border-sky-200 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center">
                    <section.icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-display font-bold text-slate-900 uppercase tracking-tight">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-3">
                  {section.content.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
                      <div className="mt-1.5 w-1 h-1 bg-sky-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Maquila Section */}
          <motion.section 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900 text-white p-8 md:p-16 relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-sky-400 font-display text-lg uppercase tracking-widest mb-4 text-center">Régimen de Maquila</h2>
              <h3 className="text-3xl md:text-5xl font-display font-bold mb-8 text-center uppercase tracking-tight">
                Your Low-Cost Gateway to Global Markets
              </h3>
              
              <div className="max-w-4xl mx-auto text-center mb-16">
                <p className="text-xl text-slate-300 font-light leading-relaxed">
                  ¿Qué es la Maquila? Es un régimen de incentivo a la inversión donde una empresa en Paraguay produce bienes o servicios para una matriz en el exterior, convirtiendo al país en su centro de producción con costos operativos mínimos.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-16">
                {maquilaBenefits.map((benefit, i) => (
                  <div key={i} className="bg-white/5 p-8 border border-white/10 backdrop-blur-sm">
                    <h4 className="text-sky-400 font-display font-bold uppercase mb-4 text-sm tracking-widest">{benefit.region}</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{benefit.advantage}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h4 className="text-2xl font-display font-bold mb-8 uppercase flex items-center gap-3">
                    <ShieldCheck className="w-8 h-8 text-sky-500" />
                    El "Cheat Code" Industrial
                  </h4>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-sky-500 font-bold">1%</span>
                      </div>
                      <div>
                        <h5 className="font-display font-bold uppercase text-sm mb-1">Impuesto Único del 1%</h5>
                        <p className="text-slate-400 text-sm">Pague solo un tributo del 1% sobre el valor agregado o factura de exportación.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                        <Zap className="w-6 h-6 text-sky-500" />
                      </div>
                      <div>
                        <h5 className="font-display font-bold uppercase text-sm mb-1">Suspensión de Impuestos</h5>
                        <p className="text-slate-400 text-sm">0% de aranceles de importación para maquinaria e insumos bajo compromiso de re-exportación.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                        <BarChart3 className="w-6 h-6 text-sky-500" />
                      </div>
                      <div>
                        <h5 className="font-display font-bold uppercase text-sm mb-1">Recupero de IVA Local</h5>
                        <p className="text-slate-400 text-sm">El IVA pagado en compras locales se devuelve mediante Créditos Fiscales.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 p-8 border border-white/10">
                  <h4 className="text-2xl font-display font-bold mb-8 uppercase flex items-center gap-3">
                    <Rocket className="w-8 h-8 text-sky-500" />
                    Proceso "End-to-End"
                  </h4>
                  <ul className="space-y-6">
                    {[
                      { t: "Viabilidad Técnica", d: "Analizamos el salto arancelario y origen Mercosur." },
                      { t: "Aprobación de Programa", d: "Gestionamos su contrato ante el CNIME." },
                      { t: "Montaje Operativo", d: "Búsqueda de planta y contratación de personal." },
                      { t: "Cumplimiento Mensual", d: "Soporte legal y contable continuo." }
                    ].map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="text-sky-500 font-display font-bold">0{i+1}.</span>
                        <div>
                          <h5 className="font-display font-bold uppercase text-sm mb-1">{step.t}</h5>
                          <p className="text-slate-400 text-xs">{step.d}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </main>

      {/* CTA Footer */}
      <section className="bg-slate-900 py-20 text-white text-center border-t border-white/10">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-8 uppercase">¿Listo para expandirse?</h2>
          <Link href="/#assessment">
            <a className="inline-block bg-sky-600 hover:bg-sky-500 text-white px-10 py-4 uppercase tracking-widest font-medium transition-all">
              Evaluar Factibilidad
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}

