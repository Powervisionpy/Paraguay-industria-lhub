import { motion } from "framer-motion";
import { Globe2, TrendingUp, Map, Users, Lightbulb, ArrowLeft, ShieldCheck, Zap, BarChart3, Rocket, ArrowRight } from "lucide-react";
import logo from "@assets/Paraguay_Industrial_Hub__2_-removebg-preview_1771421469726.png";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";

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

  return (
    <div className="min-h-screen bg-white selection:bg-sky-200 selection:text-slate-900">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-slate-900 mb-6 uppercase tracking-tight">
              La Plataforma Macroeconómica <br/><span className="text-sky-600">más Estable de la Región</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
              El Sistema 10-10-10 es la base impositiva estándar que posiciona a Paraguay como el hub de inversión más competitivo de Sudamérica.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-24">
            {sections.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 p-10 border border-slate-100 hover:border-sky-200 transition-all duration-300 shadow-sm"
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
              <div>
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-6 uppercase">Energía Excedente y Limpia</h3>
                <p className="text-slate-600 leading-relaxed mb-8 font-light text-lg">
                  Paraguay es el mayor exportador de energía hidroeléctrica per cápita del mundo. Con las represas de Itaipú y Yacyretá, garantizamos un suministro ininterrumpido y 100% renovable para operaciones industriales de gran escala.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="p-6 bg-slate-50 border border-slate-100">
                    <p className="text-4xl font-display font-bold text-sky-600 mb-2">100%</p>
                    <p className="text-sm uppercase tracking-widest text-slate-500 font-bold">Renovable</p>
                  </div>
                  <div className="p-6 bg-slate-50 border border-slate-100">
                    <p className="text-4xl font-display font-bold text-sky-600 mb-2">-$45</p>
                    <p className="text-sm uppercase tracking-widest text-slate-500 font-bold">por MWh</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-900 p-12 text-white">
                <h3 className="text-3xl font-display font-bold mb-6 uppercase">Grado de Inversión</h3>
                <p className="text-slate-400 leading-relaxed mb-8 font-light">
                  Recientemente alcanzado, el Grado de Inversión refleja décadas de disciplina fiscal y una apertura económica sin precedentes. Es la garantía de seguridad jurídica para sus activos.
                </p>
                <Link href="/servicios">
                  <a className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 transition-colors uppercase tracking-widest font-bold text-sm">
                    Ver Servicios de Ejecución <ArrowRight className="w-4 h-4" />
                  </a>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Final CTA */}
      <section className="bg-slate-950 py-24 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 uppercase tracking-tight">Escale su Producción</h2>
          <Link href="/#assessment">
            <a className="inline-block bg-sky-600 hover:bg-sky-500 text-white px-10 py-5 uppercase tracking-widest font-bold transition-all">
              Evaluación de Factibilidad
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}

