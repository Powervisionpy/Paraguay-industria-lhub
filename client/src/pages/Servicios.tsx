import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Globe2, Landmark, Hammer, Users, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

export default function Servicios() {
  const services = [
    {
      icon: Globe2,
      title: "Site Selection",
      desc: "Localización estratégica de plantas industriales basada en logística, acceso a energía y disponibilidad de talento local."
    },
    {
      icon: Landmark,
      title: "Asesoría Legal & Fiscal",
      desc: "Estructuración de programas de Maquila, Ley 60/90 y regímenes de Zona Franca ante los ministerios correspondientes."
    },
    {
      icon: Hammer,
      title: "Gestión de Infraestructura",
      desc: "Supervisión de obras civiles y montaje industrial asegurando estándares internacionales de construcción."
    },
    {
      icon: Users,
      title: "Adquisición de Talento",
      desc: "Reclutamiento y capacitación de equipos operativos y gerenciales bajo el marco laboral paraguayo."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-32">
        {/* Hero Section */}
        <section className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 uppercase tracking-tight">
                Ejecución <span className="text-sky-500">On-The-Ground</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed mb-12">
                No somos consultores de oficina. Somos sus ejecutores en el terreno, eliminando la fricción burocrática y acelerando su puesta en marcha.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              {services.map((service, i) => (
                <div key={i} className="flex gap-8 p-10 border border-slate-100 hover:border-sky-200 hover:bg-slate-50 transition-all duration-300">
                  <div className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-4 uppercase tracking-tight">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed font-light">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="bg-white p-12 shadow-xl">
                <ShieldCheck className="w-12 h-12 text-sky-600 mb-6" />
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-6 uppercase">Compromiso de Resultados</h3>
                <div className="space-y-6 text-slate-600 font-light leading-relaxed">
                  <p>
                    Nuestro enfoque es radicalmente transparente. Gestionamos directamente con ministerios, administraciones portuarias y proveedores industriales para asegurar que su cronograma de inversión se cumpla sin sorpresas.
                  </p>
                  <p>
                    Desde la primera palada hasta la primera exportación, operamos como una extensión de su equipo corporativo en Paraguay.
                  </p>
                </div>
              </div>
              <div>
                <h2 className="text-sky-600 font-display text-lg uppercase tracking-widest mb-4">Nuestra Ventaja</h2>
                <h3 className="text-4xl font-display font-bold text-slate-900 mb-8 uppercase">Cero Fricción</h3>
                <ul className="space-y-6">
                  {[
                    "Reducción de tiempos de aprobación hasta en un 40%",
                    "Acceso directo a stakeholders gubernamentales",
                    "Transparencia total en costos operativos",
                    "Reporte diario de avances operativos"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 text-slate-800">
                      <div className="w-2 h-2 bg-sky-500" />
                      <span className="text-lg font-light tracking-tight">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-slate-900 text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8 uppercase tracking-widest">Inicie su Operación Hoy</h2>
            <Link href="/#assessment">
              <a className="inline-flex items-center gap-3 bg-sky-600 text-white px-10 py-5 uppercase tracking-widest font-bold hover:bg-sky-500 transition-all">
                Agenda una Sesión de Estrategia
                <ArrowRight className="w-5 h-5" />
              </a>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
