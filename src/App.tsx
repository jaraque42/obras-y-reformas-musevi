/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X, 
  ShieldCheck,
  Timer,
  Settings,
  Target,
  Quote,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import logo from './assets/logo.png';

const REVIEWS = [
  {
    name: "Francisco López",
    tag: "Local Guide",
    text: "Llevamos ya 3 obras con ellos. Son muy profesionales con los detalles y Constan siempre soluciona cualquier contratiempo.",
    rating: 5,
    focus: "Reforma Integral / Recurrencia"
  },
  {
    name: "Aitoryo",
    tag: "Local Guide",
    text: "Encantados con el aire acondicionado por conductos. La calidad y acabados han sido de 10. Empresa seria y responsable.",
    rating: 5,
    focus: "Aerotermia / Climatización"
  },
  {
    name: "Jose Manuel Carvajal",
    text: "Empresa muy seria y de calidad. Muy contento con el acabado, Sergio, Cipri, Constantin y Cándido son grandes profesionales.",
    rating: 5,
    focus: "Profesionalidad / Solvencia"
  }
];

const FACTORS = [
  {
    title: "Cero Preocupaciones",
    description: "Nos encargamos de todo, de principio a fin, sin apenas intervenciones por su parte. Gestión integral real.",
    icon: <ShieldCheck className="w-8 h-8" />,
    source: "Basado en reseña de Manoli Mcc"
  },
  {
    title: "Cumplimiento Estricto de Plazos",
    description: "Respetamos los tiempos acordados. Hacemos fácil lo difícil.",
    icon: <Timer className="w-8 h-8" />,
    source: "Basado en reseña de Jaime Martin"
  },
  {
    title: "Solvencia Técnica Avanzada",
    description: "Instalación experta de Aerotermia y Suelo Radiante. Resolvemos anomalías complejas rápidamente.",
    icon: <Settings className="w-8 h-8" />,
    source: "Basado en reseñas de Javier Marin y Omar Suarez"
  },
  {
    title: "Atención al Detalle",
    description: "Acabados de alta calidad y un trato exquisito. Volvemos si aparece algún problema.",
    icon: <Target className="w-8 h-8" />,
    source: "Basado en reseñas de Guillermo Menendez y Maripe Menendez"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Check for cookie consent
    const consent = localStorage.getItem('musevi_cookie_consent');
    if (!consent) {
      setTimeout(() => setShowCookieBanner(true), 1500);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem('musevi_cookie_consent', 'true');
    setShowCookieBanner(false);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-brand-gold/20 selection:text-brand-navy">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="h-14 w-auto overflow-hidden rounded-lg">
              <img src={logo} alt="MUSEVI Logo" className="h-full w-auto object-contain" />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-10 font-bold text-[11px] uppercase tracking-[0.2em]">
            <button onClick={() => scrollToSection('factores')} className="hover:text-brand-gold transition-colors text-brand-navy">El Factor Musevi</button>
            <button onClick={() => scrollToSection('testimonios')} className="hover:text-brand-gold transition-colors text-brand-navy">Opiniones</button>
            <button onClick={() => scrollToSection('nosotros')} className="hover:text-brand-gold transition-colors text-brand-navy">Nosotros</button>
            <button 
              onClick={() => scrollToSection('contacto')}
              className="bg-brand-navy text-white px-8 py-3.5 rounded-lg hover:bg-slate-800 transition-all shadow-xl hover:shadow-brand-navy/20 active:scale-95 border border-white/10"
            >
              Solicitar Presupuesto
            </button>
          </div>

          <button className="md:hidden text-brand-navy p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-brand-navy pt-32 px-10 md:hidden"
          >
            <div className="flex flex-col gap-8 text-3xl font-display font-bold text-white">
              <button onClick={() => scrollToSection('factores')} className="text-left hover:text-brand-gold">El Factor Musevi</button>
              <button onClick={() => scrollToSection('testimonios')} className="text-left hover:text-brand-gold">Opiniones</button>
              <button onClick={() => scrollToSection('nosotros')} className="text-left hover:text-brand-gold">Nosotros</button>
              <button 
                onClick={() => scrollToSection('contacto')}
                className="bg-brand-gold text-brand-navy px-8 py-5 rounded-xl text-center text-xl mt-4"
              >
                Solicitar Presupuesto
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-navy">
        {/* Background Video/Image Placeholder */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-brand-navy/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
            alt="Interior moderno"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-20 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 bg-brand-gold/20 backdrop-blur-sm border border-brand-gold/30 text-brand-gold-light px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
                <Star className="w-4 h-4 fill-brand-gold" />
                <span>4.8/5 Estrellas en Google (47 Reseñas Reales)</span>
              </div>
              
              <h1 className="font-display text-5xl md:text-8xl font-bold text-white leading-[1.05] mb-8 tracking-tight">
                Reformas Integrales y <span className="text-brand-gold">Climatización</span> de Vanguardia.
              </h1>
              
              <p className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed font-light max-w-2xl">
                Convertimos su vivienda en un hogar eficiente y de diseño. Especialistas en <span className="text-white font-medium">Aerotermia</span>, <span className="text-white font-medium">Suelo Radiante</span> y reformas de alta calidad con acabados de 10.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <button 
                  onClick={() => scrollToSection('contacto')}
                  className="bg-brand-gold text-brand-navy px-10 py-5 rounded-lg font-bold text-lg flex items-center justify-center gap-3 hover:bg-brand-gold-light transition-all shadow-2xl shadow-brand-gold/20 active:scale-95"
                >
                  Solicitar Presupuesto Gratuito
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => scrollToSection('factores')}
                  className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-white/20 transition-all active:scale-95"
                >
                  Ver Soluciones
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce text-white/40">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Section 2: El Factor Musevi */}
      <section id="factores" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-sm mb-4">El Factor Musevi</h2>
            <p className="font-display text-4xl md:text-6xl font-bold text-brand-navy tracking-tight">Por qué nuestros clientes nos recomiendan una y otra vez.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {FACTORS.map((factor, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-10 rounded-2xl bg-white border border-slate-200 hover:border-brand-gold/50 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200/50"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-16 h-16 bg-slate-100 text-brand-navy rounded-xl flex items-center justify-center group-hover:bg-brand-navy group-hover:text-brand-gold transition-colors duration-500 shrink-0">
                    {factor.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold mb-4 text-brand-navy">{factor.title}</h3>
                    <p className="text-slate-600 text-lg mb-6 leading-relaxed">"{factor.description}"</p>
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                      <Quote size={12} className="text-brand-gold" />
                      {factor.source}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Testimonios Seleccionados */}
      <section id="testimonios" className="py-32 bg-brand-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-sm mb-4">Prueba Social</h2>
            <p className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight">La opinión de quienes ya viven en una casa Musevi.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="p-10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex text-brand-gold mb-6">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} className="fill-current" />)}
                  </div>
                  <p className="text-slate-300 text-xl italic mb-8 leading-relaxed">"{review.text}"</p>
                </div>
                <div className="pt-8 border-t border-white/10">
                  <div className="flex justify-between items-center mb-2">
                    <p className="font-bold text-white text-lg">{review.name}</p>
                    {review.tag && <span className="text-[10px] bg-brand-gold/20 text-brand-gold-light px-2 py-1 rounded font-bold uppercase tracking-widest">{review.tag}</span>}
                  </div>
                  <p className="text-brand-gold text-xs font-bold uppercase tracking-widest">{review.focus}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <a 
              href="https://www.google.com/maps" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brand-gold hover:text-brand-gold-light font-bold uppercase tracking-widest text-sm transition-colors"
            >
              Ver todas las reseñas en Google Maps
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Section 4: Sobre Nosotros */}
      <section id="nosotros" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000" 
                alt="Equipo Musevi en obra"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-navy p-10 rounded-2xl shadow-2xl border border-white/10 hidden md:block max-w-xs">
              <p className="text-brand-gold font-bold text-5xl mb-2 font-display">20+</p>
              <p className="text-white font-bold uppercase tracking-widest text-xs leading-relaxed">Años de excelencia ejecutada a la perfección en Madrid.</p>
            </div>
          </div>

          <div>
            <h2 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-sm mb-6">Nuestra Historia</h2>
            <h3 className="font-display text-4xl md:text-6xl font-bold text-brand-navy mb-10 tracking-tight leading-tight">Décadas de Excelencia en Madrid.</h3>
            
            <div className="space-y-8 text-slate-600 text-lg leading-relaxed">
              <p>
                Liderados por <span className="text-brand-navy font-bold">Constantin</span>, hemos consolidado un equipo propio de profesionales (electricistas, fontaneros, albañiles, técnicos de climatización) comprometidos con la calidad.
              </p>
              <p>
                No somos intermediarios. Nuestro éxito se basa en el boca a boca generado durante años de obras ejecutadas a la perfección en las zonas más exigentes de Madrid.
              </p>
              <p className="bg-slate-50 p-6 rounded-xl border-l-4 border-brand-gold italic">
                "En Musevi, la seriedad no es una opción, es nuestra política de empresa: desde la reserva inicial hasta el último remate."
              </p>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-14 h-14 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/150?u=musevi${i}`} alt="Equipo" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold text-brand-navy uppercase tracking-widest">Equipo liderado por Constantin, Cándido y José Luis</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Captación de Leads */}
      <section id="contacto" className="py-32 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592dec5832f2?auto=format&fit=crop&q=80&w=2000" 
            alt="Planos técnicos"
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            <div className="bg-brand-navy p-12 text-white md:w-2/5 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold mb-6 text-brand-gold">Cuéntenos su proyecto.</h2>
                <p className="text-slate-400 mb-10 leading-relaxed">Especialistas en reformas integrales, cocinas, baños, aerotermia y suelo radiante.</p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Phone size={20} className="text-brand-gold" />
                    <span className="font-bold">912 28 99 99</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail size={20} className="text-brand-gold" />
                    <span className="font-bold">info@musevi.es</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 pt-12 border-t border-white/10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-2">Respuesta en</p>
                <p className="text-xl font-bold text-white">Menos de 24h</p>
              </div>
            </div>

            <div className="p-12 md:w-3/5">
              <h3 className="font-display text-2xl font-bold mb-8 text-brand-navy">Solicitar Valoración Profesional</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Nombre Completo</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-gold outline-none transition-all" placeholder="Juan Pérez" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Teléfono (Obligatorio)</label>
                    <input type="tel" required className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-gold outline-none transition-all" placeholder="+34 600 000 000" />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Código Postal</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-gold outline-none transition-all" placeholder="28001" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tipo de Proyecto</label>
                    <select className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-gold outline-none transition-all appearance-none">
                      <option>Reforma Integral</option>
                      <option>Cocina / Baño</option>
                      <option>Climatización / Aerotermia</option>
                      <option>Otros</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Presupuesto Estimado (Opcional)</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-gold outline-none transition-all appearance-none">
                    <option>&lt; 20.000€</option>
                    <option>20.000€ - 50.000€</option>
                    <option>&gt; 50.000€</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Cuéntenos qué necesita</label>
                  <textarea rows={3} className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-gold outline-none transition-all resize-none" placeholder="Breve descripción de su idea..."></textarea>
                </div>

                <button className="w-full bg-brand-gold text-brand-navy py-5 rounded-lg font-bold text-lg hover:bg-brand-gold-light transition-all shadow-xl shadow-brand-gold/10 active:scale-95 mt-4">
                  Solicitar Valoración Profesional
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Footer */}
      <footer className="bg-brand-navy text-white pt-24 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-16 w-auto overflow-hidden rounded-xl bg-white p-1">
                  <img src={logo} alt="MUSEVI Logo" className="h-full w-auto object-contain" />
                </div>
              </div>
              <p className="text-slate-500 max-w-sm text-lg leading-relaxed mb-8">
                Líderes en reformas integrales y climatización técnica en Madrid. Calidad de 10 garantizada por décadas de experiencia.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all">
                  <ExternalLink size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center hover:bg-brand-gold hover:text-brand-navy transition-all">
                  <MapPin size={20} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-brand-gold">Contacto</h4>
              <ul className="space-y-6 text-slate-400 font-medium">
                <li className="flex items-center gap-3"><Phone size={16} className="text-brand-gold" /> 912 28 99 99</li>
                <li className="flex items-center gap-3"><Mail size={16} className="text-brand-gold" /> info@musevi.es</li>
                <li className="flex items-center gap-3"><MapPin size={16} className="text-brand-gold" /> Av. Salvador Allende, 28918 Leganés, Madrid</li>
                <li className="flex items-center gap-3 text-[10px] text-slate-500 uppercase tracking-widest mt-4">
                  <Timer size={14} className="text-brand-gold" />
                  Apertura: 08:30 (Lun - Vie)
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-brand-gold">Legal</h4>
              <ul className="space-y-6 text-slate-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Aviso Legal</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-600 text-xs font-bold uppercase tracking-widest">
            <p>© 2026 Obras y Reformas Musevi. Excelencia en cada remate.</p>
            <div className="flex items-center gap-2">
              <Star size={12} className="text-brand-gold fill-current" />
              <span>4.8/5 en Google Reviews</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Cookie Banner */}
      <AnimatePresence>
        {showCookieBanner && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-md z-[100]"
          >
            <div className="bg-brand-navy border border-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-brand-gold/20 rounded-xl flex items-center justify-center text-brand-gold shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-2">Privacidad y Cookies</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Utilizamos cookies propias y de terceros para mejorar su experiencia y analizar el tráfico. Al continuar navegando, acepta nuestra política de privacidad.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleAcceptCookies}
                  className="flex-1 bg-brand-gold text-brand-navy py-3 rounded-lg font-bold text-sm hover:bg-brand-gold-light transition-all active:scale-95"
                >
                  Aceptar Todo
                </button>
                <button
                  onClick={() => setShowCookieBanner(false)}
                  className="px-4 py-3 rounded-lg text-slate-400 font-bold text-sm hover:text-white transition-colors"
                >
                  Configurar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
