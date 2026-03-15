import Image from 'next/image';
import Navbar from "./components/Navbar";
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#050505] text-white selection:bg-brand-gold selection:text-black">
      <Navbar />

      {/* --- HERO SECTION: CINEMATIC & BOLD --- */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/20 to-[#050505] z-10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070')] bg-cover bg-center scale-105 animate-slow-zoom opacity-40" />
        </div>

        <div className="relative z-20 container mx-auto px-6 pt-20 text-center">
          <span className="inline-block py-1 px-4 rounded-full border border-brand-gold/30 bg-brand-gold/10 text-brand-gold text-[10px] font-black uppercase tracking-[0.4em] mb-8 animate-fade-in">
            PrimeStay Rentals | Costa Rica
          </span>
          
          <h1 className="text-5xl md:text-8xl font-serif leading-[1.1] mb-8 tracking-tighter">
            Tu propiedad, <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-gold via-[#F2D091] to-brand-gold italic">
              en su máximo rendimiento.
            </span>
          </h1>
          
          <p className="max-w-3xl mx-auto text-slate-300 text-lg md:text-xl font-light leading-relaxed mb-12">
            Ayudamos a propietarios e inversionistas a generar ingresos pasivos. Nos encargamos de toda la operación, maximizando tu rentabilidad sin que tengas que involucrarte en el día a día.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="bg-amber-300 group relative px-10 py-4 bg-brand-gold text-black font-black uppercase text-xs tracking-[0.2em] rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(197,160,89,0.2)]">
              <span className="relative z-10">Maximizar mis ingresos</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button className="text-white font-bold uppercase text-xs tracking-[0.2em] flex items-center gap-3 hover:text-brand-gold transition-colors">
              Conocer el modelo <i className="lni lni-arrow-right"></i>
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <i className="lni lni-chevron-down text-2xl"></i>
        </div>
      </section>

      {/* --- NUEVA SECCIÓN: EL MODELO PRIMESTAY --- */}
      <section className="py-32 px-6 border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <h2 className="text-brand-gold font-black uppercase tracking-[0.4em] text-[10px] mb-6 italic">Hospitalidad & Tecnología</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight tracking-tighter">
              El Operador Especializado <br /> que su Inversión Necesita.
            </h3>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              PrimeStay funciona como un aliado estratégico. Combinamos <strong>tecnología, marketing digital y revenue management</strong> para posicionar su casa o apartamento urbano en los principales canales de reserva como Airbnb.
            </p>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Nuestro enfoque le permite disfrutar de sus ingresos mientras nosotros garantizamos una experiencia de alta calidad, desde la limpieza impecable hasta la comunicación 24/7 con el huésped.
            </p>
            
            <div className="flex gap-12 border-t border-white/10 pt-8">
              <div>
                <span className="text-4xl font-serif text-white block mb-2">+</span>
                <p className="text-[10px] text-brand-gold uppercase font-black tracking-widest">Ocupación Mensual</p>
              </div>
              <div>
                <span className="text-4xl font-serif text-white block mb-2">0</span>
                <p className="text-[10px] text-brand-gold uppercase font-black tracking-widest">Dolores de Cabeza</p>
              </div>
            </div>
          </div>
          
          <div className="relative aspect-4/5 rounded-4xl overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 bg-brand-gold/20 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-700 z-10" />
            <Image 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075" 
              alt="Propiedad administrada por PrimeStay" 
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
          </div>
        </div>
      </section>

      {/* --- SECCIÓN DE SERVICIOS: 6 PILARES --- */}
      <section className="relative py-32 px-6 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-gold mb-4 italic">Plataforma de Servicios</h2>
            <h3 className="text-4xl md:text-6xl font-serif leading-none tracking-tighter mb-6">
              Gestión Operativa 360°
            </h3>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Nos encargamos absolutamente de todo el proceso. Transparencia, profesionalismo y generación de valor en cada etapa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10 rounded-4xl overflow-hidden shadow-2xl">
            {[
              { icon: 'home', title: 'Administración Corta Estancia', desc: 'Gestión completa en Airbnb y otras plataformas para apartamentos urbanos y casas vacacionales.' },
              { icon: 'stats-up', title: 'Pricing Dinámico', desc: 'Estrategias de revenue management para optimizar los precios diarios y maximizar ingresos.' },
              { icon: 'megaphone', title: 'Optimización de Anuncios', desc: 'Posicionamiento estratégico en canales de reserva para asegurar visibilidad constante.' },
              { icon: 'broom', title: 'Limpieza y Mantenimiento', desc: 'Coordinación operativa total con estándares hoteleros para un cuidado impecable.' },
              { icon: 'users', title: 'Atención a Huéspedes', desc: 'Comunicación 24/7 y gestión de reseñas para asegurar calificaciones de 5 estrellas.' },
              { icon: 'briefcase', title: 'Consultoría a Inversionistas', desc: 'Asesoría experta para adquirir propiedades con alto potencial de rentabilidad vacacional.' }
            ].map((service, idx) => (
              <div key={idx} className="bg-[#0a0a0a] p-12 hover:bg-[#111] transition-all duration-500 group border-white/5 border-b md:border-b-0">
                <i className={`lni lni-${service.icon} text-4xl text-brand-gold mb-8 block opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all`}></i>
                <h4 className="text-xl font-serif mb-4 text-white">{service.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECCIÓN VIVA: TESTIMONIOS & CASOS DE ÉXITO --- */}
      <section className="py-32 px-6 bg-[#050505] relative overflow-hidden border-t border-white/5">
        {/* Orbes de luz decorativos */}
        <div className="absolute top-0 right-0 w-150 h-150 bg-brand-gold/5 rounded-full blur-[140px] translate-x-1/2 -translate-y-1/2 opacity-50" />
        <div className="absolute bottom-0 left-0 w-100 h-100 bg-brand-gold/5 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2 opacity-30" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Casos de Éxito con estilo "Glass" */}
            <div className="lg:col-span-4 space-y-8">
              <div className="space-y-2">
                <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-gold italic">Resultados Comprobados</h2>
                <h3 className="text-4xl md:text-5xl font-serif tracking-tighter">Impacto PrimeStay</h3>
              </div>
              
              <div className="space-y-6">
                {[
                  { val: '+45%', label: 'Ingresos Mensuales', sub: 'Optimización de precios por IA.' },
                  { val: '4.98 ★', label: 'Rating Huéspedes', sub: 'Excelencia operativa continua.' }
                ].map((stat, i) => (
                  <div key={i} className="group p-8 rounded-3xl bg-white/3 backdrop-blur-md border border-white/10 transition-all duration-500 hover:border-brand-gold/30 hover:bg-white/5">
                    <span className="text-brand-gold font-bold text-4xl block mb-2 group-hover:scale-105 transition-transform">{stat.val}</span>
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black mb-1">{stat.label}</p>
                    <p className="text-sm text-slate-600 italic leading-tight">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonios Elevados */}
            <div className="lg:col-span-8 flex flex-col justify-center">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {[
                  { 
                    text: "PrimeStay transformó mi propiedad en Guanacaste de un gasto a una fuente constante de ingresos. Su equipo de limpieza es simplemente impecable.",
                    name: "Ricardo Méndez",
                    role: "Inversionista Real Estate",
                    initials: "RM"
                  },
                  { 
                    text: "La transparencia en los reportes y la rapidez con la que responden a los huéspedes es lo que los hace líderes en el mercado de Costa Rica.",
                    name: "Lucía Salazar",
                    role: "Propietaria de Lujo",
                    initials: "LS"
                  }
                ].map((testi, i) => (
                  <div key={i} className="group relative p-12 rounded-[2.5rem] bg-linear-to-b from-white/[0.07] to-transparent border border-white/10 transition-all duration-700 hover:-translate-y-2">
                    <i className="lni lni-quotation text-5xl text-brand-gold/20 absolute top-10 right-10 group-hover:text-brand-gold/40 transition-colors"></i>
                    <div className="flex gap-1 mb-8">
                      {[...Array(5)].map((_, star) => (
                        <i key={star} className="lni lni-star-filled text-[10px] text-brand-gold"></i>
                      ))}
                    </div>
                    <p className="text-lg text-slate-200 mb-10 italic leading-relaxed relative z-10">
                      "{testi.text}"
                    </p>
                    <div className="flex items-center gap-5 border-t border-white/5 pt-8">
                      <div className="w-14 h-14 rounded-full bg-linear-to-br from-brand-gold/20 to-transparent border border-brand-gold/40 flex items-center justify-center font-serif text-brand-gold text-xl">
                        {testi.initials}
                      </div>
                      <div>
                        <p className="text-sm font-black uppercase tracking-[0.15em] text-white group-hover:text-brand-gold transition-colors">{testi.name}</p>
                        <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mt-1">{testi.role}</p>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- LLAMADO A LA ACCIÓN FINAL --- */}
      <section className="relative py-32 md:py-40 bg-black border-t border-brand-gold/20 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <Image 
            src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=2070" 
            alt="Fondo arquitectura" 
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <i className="lni lni-diamond text-5xl text-brand-gold mb-8 block animate-pulse"></i>
          <h2 className="text-4xl md:text-7xl font-serif mb-8 tracking-tighter leading-tight text-white">
            Convierta su propiedad en un <span className="text-brand-gold italic">activo imparable.</span>
          </h2>
          <p className="text-slate-300 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto">
            Únase a los propietarios que ya están maximizando sus ingresos en Costa Rica con la transparencia y el profesionalismo de PrimeStay.
          </p>
          
          <a 
            href="https://api.whatsapp.com/send?phone=50660482545" 
            target="_blank"
            rel="noopener noreferrer"
            className="bg-amber-300 inline-flex items-center gap-4 bg-brand-gold text-black px-12 py-5 rounded-full font-black uppercase text-xs tracking-[0.2em] hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_50px_rgba(197,160,89,0.4)]"
          >
            Agendar Consultoría Gratuita
            <i className="lni lni-arrow-right text-lg"></i>
          </a>
          <p className="mt-8 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
            Evaluación de rentabilidad sin compromiso
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}