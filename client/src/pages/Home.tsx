import { motion, useScroll, useTransform } from "framer-motion";
import { SmartQuiz } from "@/components/SmartQuiz";
import { ArrowDown, Battery, TrendingUp, Users, Check, Globe2, Info } from "lucide-react";
import { useRef } from "react";
import { Link } from "wouter";
import logo from "@assets/Paraguay_Industrial_Hub-removebg-preview_1771154643609.png";
import heroVideo from "@assets/Diseño_sin_título_(26)_1771080308908.mp4";

export default function Home() {
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-sky-200 selection:text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Paraguay Industrial Hub" className="h-20 w-auto object-contain" />
        </div>
        <div className="flex items-center gap-6">
          <a href="#about" className="text-white/80 hover:text-white text-xs uppercase tracking-[0.2em] transition-colors border-b border-transparent hover:border-sky-500 pb-1">
            Sobre Nosotros
          </a>
          <Link href="/paraguay-info">
            <a className="text-white/80 hover:text-white flex items-center gap-2 text-xs uppercase tracking-[0.2em] transition-colors border-b border-transparent hover:border-sky-500 pb-1">
              <Info className="w-4 h-4" />
              Información País
            </a>
          </Link>
          <a href="#assessment" className="bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 text-xs uppercase tracking-widest transition-all">
            Evaluación
          </a>
        </div>
      </nav>
      {/* Hero Section */}
      <section ref={scrollRef} className="relative h-screen overflow-hidden flex items-center justify-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/60 z-10" />
          {/* Industrial Video Placeholder */}
          {/* https://www.pexels.com/video/aerial-view-of-cargo-ship-853866/ */}
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover opacity-80 grayscale"
          >
            <source src={heroVideo} type="video/mp4" /> 
          </video>
        </div>

        {/* Hero Content */}
        <motion.div 
          style={{ y, opacity }}
          className="relative z-20 text-center px-4 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-sky-400 font-display text-xl md:text-2xl uppercase tracking-[0.2em] mb-4">
              Paraguay Industrial Hub
            </h2>
            <h1 className="md:text-7xl lg:text-8xl font-display font-bold text-white uppercase mb-8 text-[67px]">
              Paraguay Industrial Hub: <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 to-slate-400 text-[33px]">
                Your Unfair Advantage in Global Production
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed mb-12">
              We provide the end-to-end strategy and on-the-ground execution your industry needs to thrive in Paraguay—leveraging Maquila incentives, 100% green energy, and the region’s lowest tax burden.
            </p>
            
            <a href="#assessment" className="inline-block group">
              <div className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 uppercase tracking-widest font-medium transition-all duration-300 flex items-center gap-3">
                Begin Feasibility Assessment
                <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </div>
            </a>
          </motion.div>
        </motion.div>
      </section>
      {/* Value Props Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: TrendingUp,
                title: "Investment Grade",
                desc: "Stable macroeconomics with consistent growth and low inflation rates in the region."
              },
              {
                icon: Battery,
                title: "Clean Energy Surplus",
                desc: "100% renewable hydroelectric power at one of the lowest industrial rates in the world."
              },
              {
                icon: Users,
                title: "Demographic Bonus",
                desc: "Young, trainable workforce with competitive labor costs and high adaptability."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group p-8 border border-slate-100 hover:border-sky-100 hover:shadow-xl hover:shadow-sky-900/5 transition-all duration-300 bg-slate-50 hover:bg-white"
              >
                <div className="w-14 h-14 bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-sky-600 transition-colors">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display uppercase font-semibold mb-4 text-slate-900">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sky-600 font-display text-lg uppercase tracking-widest mb-4">About Us</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-8 uppercase leading-tight">
                Your On the Ground Strategic Partner
              </h3>
              
              <div className="space-y-8 text-slate-600">
                <div>
                  <h4 className="text-slate-900 font-display uppercase font-bold mb-4 tracking-tight">Who We Are</h4>
                  <p className="text-lg font-light leading-relaxed">
                    We are a high performance team of multi-disciplinary professionals driven by a single mission: to make Paraguay the most profitable chapter of your industrial history. Combining youthful energy with deep local expertise, we operate as a strategic engine that bridges the gap between global industrial standards and Paraguayan opportunities. We don’t just deliver reports; we deliver operational realities.
                  </p>
                </div>

                <div className="grid sm:grid-cols-1 gap-6">
                  {[
                    { title: "Agility & Precision", desc: "In a rapidly shifting global market, we move at the speed of your business, eliminating the friction of traditional bureaucracy." },
                    { title: "End to End Commitment", desc: "From the first feasibility study to the day your plant starts production, we are your eyes and ears on the ground." },
                    { title: "Result Oriented", desc: "We measure our success by your ROI. Our job isn't finished until your operation is the most competitive in your global network." }
                  ].map((approach, i) => (
                    <div key={i} className="pl-6 border-l-2 border-sky-500">
                      <h5 className="text-slate-900 font-display uppercase font-bold mb-2 text-sm">{approach.title}</h5>
                      <p className="text-slate-600 text-sm leading-relaxed">{approach.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 shadow-2xl shadow-slate-200 border border-slate-100"
            >
              <h4 className="text-slate-900 font-display uppercase font-bold mb-6 tracking-tight">Why Choose Paraguay Industrial Hub?</h4>
              <div className="space-y-6 text-slate-600 leading-relaxed font-light">
                <p>
                  Unlike large, rigid consulting firms, we offer radical transparency and direct execution. You won't be talking to a junior analyst, you’ll be working directly with the strategists who navigate the ministries, secure the sites, and hire your future workforce.
                </p>
                <p>
                  We are your ultimate local gateway. We don't just advise we connect. Paraguay Industrial Hub ensures you are plugged into the right ecosystem, providing direct access to any relevant stakeholder in your industry, from government authorities to key industrial partners, ensuring your operation works from day one.
                </p>
                
                <div className="pt-8 border-t border-slate-100">
                  <div className="flex items-center gap-4 text-slate-900">
                    <Globe2 className="w-10 h-10 text-sky-600" />
                    <div>
                      <p className="font-display uppercase font-bold text-sm tracking-widest">Global Standards</p>
                      <p className="text-xs uppercase tracking-widest text-slate-400">Local Realities</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Comparison Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sky-400 font-display text-lg uppercase tracking-widest mb-4">Competitive Advantage</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">Why Paraguay?</h3>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                The numbers speak for themselves. Paraguay offers a radically more efficient cost structure for industrial operations compared to regional neighbors.
              </p>
              <ul className="space-y-4 mb-12">
                {[
                  "Lowest tax burden in the region",
                  "Simplified unified tax regimes",
                  "Abundant clean energy availability",
                  "Strategic location in the heart of South America"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <Check className="w-5 h-5 text-sky-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-sm p-8 backdrop-blur-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="py-4 font-display uppercase text-sm text-slate-400 tracking-wider">Concept</th>
                    <th className="py-4 font-display uppercase text-sm text-slate-400 tracking-wider">Region Avg</th>
                    <th className="py-4 font-display uppercase text-sm text-sky-400 tracking-wider">Paraguay</th>
                  </tr>
                </thead>
                <tbody className="font-light">
                  <tr className="border-b border-white/5">
                    <td className="py-6">Corporate Tax</td>
                    <td className="py-6 text-slate-300">25 - 34%</td>
                    <td className="py-6 text-white font-medium text-lg">10%</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-6">VAT (IVA)</td>
                    <td className="py-6 text-slate-300">18 - 21%</td>
                    <td className="py-6 text-white font-medium text-lg">10%</td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="py-6">Dividends Tax</td>
                    <td className="py-6 text-slate-300">10 - 15%</td>
                    <td className="py-6 text-white font-medium text-lg">8%</td>
                  </tr>
                  <tr>
                    <td className="py-6">Industrial Energy</td>
                    <td className="py-6 text-slate-300">$90+ / MWh</td>
                    <td className="py-6 text-white font-medium text-lg text-sky-400">$35-45 / MWh</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      {/* Smart Quiz Section */}
      <section id="assessment" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100 -skew-x-12 translate-x-1/4 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-sky-600 font-display text-lg uppercase tracking-widest mb-4">Start Your Journey</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">Industrial Feasibility Assessment</h3>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Complete our smart diagnostic tool to receive a customized report on how your industry can thrive in Paraguay.
            </p>
          </div>

          <SmartQuiz />
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Globe2 className="w-8 h-8 text-sky-500" />
                <span className="text-2xl font-display font-bold text-white uppercase tracking-wider">
                  Paraguay Industrial Hub
                </span>
              </div>
              <p className="max-w-md leading-relaxed mb-6">
                Your strategic partner for industrial relocation. We bridge the gap between global capital and Paraguay's competitive advantages.
              </p>
              <div className="text-sm">
                &copy; {new Date().getFullYear()} Paraguay Industrial Hub. All rights reserved.
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-display uppercase tracking-widest mb-6">Knowledge</h4>
              <ul className="space-y-4">
                <li><a href="#about" className="hover:text-sky-400 transition-colors">Sobre Nosotros</a></li>
                <li><Link href="/paraguay-info"><a className="hover:text-sky-400 transition-colors">Información País</a></Link></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Casos de Éxito</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Marco Legal</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-display uppercase tracking-widest mb-6">Services</h4>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-sky-400 transition-colors">Site Selection</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Legal & Fiscal Advisory</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Construction Management</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Talent Acquisition</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-display uppercase tracking-widest mb-6">Contact</h4>
              <ul className="space-y-4">
                <li>Asunción, Paraguay</li>
                <li>World Trade Center, Tower 2</li>
                <li><a href="mailto:info@paraguayhub.com" className="text-sky-400 hover:underline">info@paraguayhub.com</a></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
