import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Globe2, Landmark, Hammer, Users, ArrowRight, ShieldCheck, Zap, BarChart3, Rocket, HeartHandshake, Briefcase, Building2, UserCheck, CreditCard } from "lucide-react";
import { Link } from "wouter";

export default function Servicios() {
  const serviceCategories = [
    {
      title: "1. Estrategia de Desembarco (Soft Landing)",
      icon: HeartHandshake,
      description: "Analizamos tu negocio para que entres al mercado paraguayo con el pie derecho.",
      items: [
        { label: "Diagnóstico Industrial", detail: "Definimos si tu empresa encaja en Maquila o Régimen General." },
        { label: "Business Plan Local", detail: "Proyecciones de costos, impuestos y logística." },
        { label: "Ubicación Estratégica", detail: "Buscamos la nave industrial ideal (compra o alquiler)." }
      ]
    },
    {
      title: "2. Régimen de Maquila y Beneficios Fiscales",
      icon: Zap,
      description: "Maximizamos tu rentabilidad aprovechando los incentivos legales de Paraguay.",
      items: [
        { label: "Gestión de Programa de Maquila", detail: "Aprobación completa ante el CNIME." },
        { label: "Exoneraciones Ley 60/90", detail: "Cero aranceles para importar tu maquinaria." },
        { label: "Contratos de Energía (ANDE)", detail: "Aseguramos potencia y tarifas preferenciales." }
      ]
    },
    {
      title: "3. Legal, Residencia y Banca",
      icon: Landmark,
      description: "Hacemos que tu estancia y la de tus socios sea legal y operativa desde el día 1.",
      items: [
        { label: "Residencia y Cédula Paraguaya", detail: "Gestión integral para socios y directivos." },
        { label: "Apertura de Cuentas Bancarias", detail: "Armamos tu legajo de Compliance para bancos locales." },
        { label: "Constitución de Sociedades", detail: "Tu empresa lista para facturar en tiempo récord." }
      ]
    },
    {
      title: "4. Gestión Operativa (Back Office)",
      icon: Briefcase,
      description: "Tú produces, nosotros nos encargamos de la burocracia.",
      items: [
        { label: "Contabilidad y Auditoría", detail: "Cumplimiento tributario bajo normas paraguayas." },
        { label: "Gestión de RR.HH.", detail: "Contratos laborales y registro en IPS/MTESS." },
        { label: "Comercio Exterior", detail: "Soporte en importaciones y exportaciones." }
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
              <h2 className="text-sky-500 font-display text-lg uppercase tracking-widest mb-4">Nuestros Servicios</h2>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 uppercase tracking-tight">
                Soluciones <span className="text-sky-500">360°</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
                Acompañamiento integral para inversores industriales. Desde el primer análisis de mercado hasta la gestión operativa diaria.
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
                <h3 className="text-4xl font-display font-bold mb-8 uppercase tracking-tight">Compromiso de Ejecución</h3>
                <div className="space-y-6 text-slate-400 font-light leading-relaxed text-lg">
                  <p>
                    No nos limitamos a entregar informes de consultoría. Operamos como su brazo ejecutor en Paraguay, gestionando la burocracia para que su equipo se enfoque en el núcleo de su negocio: la producción.
                  </p>
                  <p>
                    Nuestra metodología "On-The-Ground" garantiza que cada hito regulatorio y operativo se cumpla en tiempo récord, minimizando el riesgo país y optimizando el ROI de su inversión.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Transparencia Total", icon: Zap },
                  { label: "Cero Burocracia", icon: BarChart3 },
                  { label: "Red Local Directa", icon: Globe2 },
                  { label: "Soporte 24/7", icon: Users }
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
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8 uppercase tracking-tight">¿Listos para desembarcar?</h2>
            <p className="text-xl text-sky-100 mb-12 font-light">
              Agenda una sesión estratégica hoy mismo y recibe un análisis preliminar de factibilidad para tu industria.
            </p>
            <Link href="/#assessment">
              <a className="inline-flex items-center gap-3 bg-white text-sky-600 px-10 py-5 uppercase tracking-widest font-bold hover:bg-slate-100 transition-all shadow-2xl shadow-sky-900/40">
                Contactar con un Especialista
                <ArrowRight className="w-5 h-5" />
              </a>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

