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
                La Plataforma Macroeconómica <br/><span className="text-sky-400">más Estable de la Región</span>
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
                <span className="font-display font-bold uppercase tracking-widest text-sm">Hito Histórico 2025</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 uppercase tracking-tight">
                Paraguay alcanza el <span className="text-sky-600">Grado de Inversión</span>
              </h2>
              <p className="text-lg text-slate-600 font-light leading-relaxed">
                En diciembre de 2025, <span className="font-bold text-slate-900">Standard & Poor's (S&P) Global Ratings</span> elevó la calificación soberana de Paraguay a <span className="bg-sky-50 px-2 font-bold text-sky-700">'BBB-'</span> con perspectiva estable. Asimismo, <span className="font-bold text-slate-900">Moody’s</span> otorgó la calificación soberana de <span className="bg-slate-100 px-2 font-bold text-slate-900">“Baa3”</span>, consolidando la seguridad jurídica y estabilidad para el capital extranjero.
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
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-slate-900 p-12 text-white relative overflow-hidden"
              >
                <div className="relative z-10">
                  <h3 className="text-3xl font-display font-bold mb-6 uppercase">Sistema 10-10-10</h3>
                  <p className="text-slate-400 leading-relaxed mb-8 font-light">
                    La base impositiva estándar más competitiva del continente: 10% IVA, 10% Impuesto a la Renta Empresarial y 10% Impuesto a la Renta Personal. Simplicidad que genera rentabilidad.
                  </p>
                  <Link href="/servicios">
                    <a className="inline-flex items-center gap-2 text-sky-400 hover:text-sky-300 transition-colors uppercase tracking-widest font-bold text-sm">
                      Ver Servicios de Ejecución <ArrowRight className="w-4 h-4" />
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

