import { motion } from "framer-motion";
import { Globe2, TrendingUp, Map, Users, Lightbulb, ArrowLeft } from "lucide-react";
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
      title: "Utilidades para el Negocio",
      icon: Lightbulb,
      content: [
        "Régimen de Maquila: Impuesto único del 1% sobre el valor agregado en territorio nacional.",
        "Ley 60/90: Exenciones impositivas totales para la importación de bienes de capital.",
        "Energía 100% Renovable: Acceso a la matriz energética más limpia del mundo (Itaipú y Yacyretá).",
        "Costos de Energía: Las tarifas industriales más bajas del Mercosur ($35-45/MWh)."
      ]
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

          <div className="grid md:grid-cols-2 gap-8">
            {sections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 border border-slate-200 hover:border-sky-200 transition-all duration-300 shadow-sm hover:shadow-md"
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
                    <li key={i} className="flex gap-3 text-slate-600 leading-relaxed">
                      <div className="mt-1.5 w-1.5 h-1.5 bg-sky-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* CTA Footer */}
      <section className="bg-slate-900 py-20 text-white text-center">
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
