"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// IMPORTAMOS TUS COMPONENTES
import Navbar from "../components/Navbar"; 
import Footer from "../components/Footer";

// COMPONENTE DE FONDO DINÁMICO EVOLUCIONADO (CORREGIDO Y SOBRIO)
const AnimatedBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050505]">
    
    {/* CAPA 1: Imágenes de Lujo Vacacional (Paralaje Fijo) */}
    <div className="absolute inset-0 opacity-[0.03] mix-blend-luminosity">
      {/* Imagen 1: Edificio Moderno/Urbano - Superior Izquierda */}
      <div className="absolute top-0 left-0 w-full h-full">
        <Image 
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2000" 
          alt="Edificio de lujo"
          fill
          className="object-cover scale-110 blur-[2px]"
          priority // Carga rápida para el fondo
        />
      </div>
      
      {/* Imagen 2: Villa en la Selva - Centro Derecha */}
      <div className="absolute top-[30%] right-[-10%] w-1/2 h-1/2 rounded-full overflow-hidden blur-sm"> {/* Corrección de blur-xs */}
        <Image 
          src="https://images.unsplash.com/photo-1596194819194-e35f492a5433?q=80&w=2000" 
          alt="Villa vacacional"
          fill
          className="object-cover"
        />
      </div>
      
      {/* Imagen 3: Playa Tropical - Inferior Izquierda */}
      <div className="absolute bottom-[-10%] left-[-10%] w-3/4 h-3/4 rounded-full overflow-hidden blur-[3px]">
        <Image 
          src="https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2000" 
          alt="Playa Costa Rica"
          fill
          className="object-cover"
        />
      </div>
    </div>

    {/* CAPA 2: Manchas de Luz Dorada (Fijas y Sutiles) */}
    {/* Eliminado 'animate-pulse' para mantener la seriedad */}
    <div className="absolute top-[-10%] right-[-10%] w-125 h-125 bg-[#C5A059] opacity-[0.06] blur-[120px] rounded-full"></div>
    {/* Mantenemos el movimiento de 'float' que es muy lento y orgánico */}
    <div className="absolute bottom-[10%] left-[-5%] w-150 h-150 bg-[#C5A059] opacity-[0.04] blur-[150px] rounded-full animate-[float_30s_infinite_alternate]"></div>
    
    {/* CAPA 3: Textura de Grano Cinematográfico */}
    <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    
    <style jsx>{`
      @keyframes float {
        0% { transform: translate(0, 0); }
        100% { transform: translate(30px, -40px); } /* Movimiento más reducido */
      }
    `}</style>
  </div>
);

const RevealOnScroll = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
    >
      {children}
    </div>
  );
};

const servicesData = [
  {
    id: "01",
    title: "Gestión Integral de Plataformas",
    subtitle: "Visibilidad máxima, reservas constantes.",
    description: "No nos limitamos a subir unas fotos. Creamos anuncios optimizados con algoritmos de precios dinámicos para asegurar que tu propiedad esté siempre por delante de la competencia en Airbnb, VRBO y Booking.com.",
    features: [
      "Optimización SEO en motores de búsqueda de viajes.",
      "Ajuste diario de tarifas basado en demanda y temporada.",
      "Gestión de reseñas y reputación digital (Superhost).",
    ],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "Mantenimiento y Limpieza Premium",
    subtitle: "Cuidado obsesivo por los detalles.",
    description: "Una propiedad impecable es sinónimo de huéspedes felices y reseñas de 5 estrellas. Nuestro equipo especializado realiza protocolos de limpieza hotelera y mantenimiento preventivo continuo.",
    features: [
      "Limpieza profunda con estándares de hotelería de lujo.",
      "Inspección detallada antes y después de cada reserva.",
      "Mantenimiento preventivo de aires, piscinas y electrodomésticos.",
    ],
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "Experiencia del Huésped 24/7",
    subtitle: "Atención que genera lealtad.",
    description: "Nos convertimos en el anfitrión perfecto. Desde el momento de la reserva hasta el check-out, brindamos comunicación inmediata, recomendaciones locales y asistencia de emergencia a cualquier hora.",
    features: [
      "Check-in automatizado o presencial según requerimiento.",
      "Concierge digital: recomendaciones de tours, restaurantes y transporte.",
      "Línea de atención de emergencias disponible 24/7.",
    ],
    image: "https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "Marketing Visual y Fotografía",
    subtitle: "Enamorando a primera vista.",
    description: "El 80% de las reservas se deciden por las fotos. Realizamos sesiones fotográficas arquitectónicas y de estilo de vida para capturar la esencia y el lujo de tu propiedad.",
    features: [
      "Fotografía profesional con iluminación arquitectónica.",
      "Tomas aéreas con drone para destacar la ubicación.",
      "Redacción persuasiva (copywriting) para el perfil de la propiedad.",
    ],
    image: "/fotografia-para-hoteles.webp", // Mantenemos tu imagen local
  }
];

export default function ServiciosPage() {
  return (
    <>
      <Navbar />
      
      <AnimatedBackground />

      <main className="relative min-h-screen text-slate-300 pt-48 pb-20 selection:bg-[#C5A059] selection:text-black">
        
        {/* HEADER SECTION */}
        <div className="max-w-7xl mx-auto px-6 mb-24 text-center">
          <RevealOnScroll>
            <span className="text-[#C5A059] font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">
              Nuestra Experiencia
            </span>
            <h1 className="text-4xl md:text-7xl font-serif italic text-white mb-6 tracking-tight">
              Servicios de Élite
            </h1>
            <p className="max-w-2xl mx-auto text-slate-400 leading-relaxed text-lg">
              Transformamos propiedades excepcionales en negocios altamente rentables. 
              Tú disfrutas de los ingresos, nosotros nos encargamos absolutamente de todo lo demás.
            </p>
          </RevealOnScroll>
        </div>

        {/* SERVICES LIST */}
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-40">
          {servicesData.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={service.id} 
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16 lg:gap-24`}
              >
                <div className="w-full lg:w-1/2">
                  <RevealOnScroll delay={100}>
                    <div className="relative aspect-4/5 md:aspect-video lg:aspect-4/5 w-full rounded-2xl overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-all duration-700 z-10"></div>
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                      />
                      <div className="absolute bottom-6 right-6 z-20 text-7xl font-serif italic text-white/10 font-black pointer-events-none">
                        {service.id}
                      </div>
                    </div>
                  </RevealOnScroll>
                </div>

                <div className="w-full lg:w-1/2 flex flex-col">
                  <RevealOnScroll delay={300}>
                    <div className="w-12 h-px bg-[#C5A059] mb-6"></div>
                    <h3 className="text-[#C5A059] text-xs font-bold uppercase tracking-[0.3em] mb-4">
                      {service.subtitle}
                    </h3>
                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-8 leading-tight">
                      {service.title}
                    </h2>
                    <p className="text-slate-400 leading-relaxed mb-10 text-lg">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-1 gap-5">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-4 group/item">
                          <div className="w-2 h-2 rounded-full bg-[#C5A059] shadow-[0_0_10px_#C5A059] transition-transform group-hover/item:scale-125"></div>
                          <span className="text-slate-300 text-sm md:text-base font-medium tracking-wide">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </RevealOnScroll>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA SECTION */}
        <div className="max-w-5xl mx-auto px-6 mt-48">
          <RevealOnScroll>
            <div className="relative rounded-[40px] overflow-hidden bg-[#0a0a0a] border border-white/5 p-12 md:p-24 text-center shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
              
              <h2 className="text-3xl md:text-6xl font-serif italic text-white mb-8 relative z-10 leading-tight">
                ¿Listo para maximizar el potencial de su propiedad?
              </h2>
              <p className="text-slate-400 max-w-xl mx-auto mb-14 relative z-10 text-lg">
                Únase a nuestro exclusivo portafolio y experimente la tranquilidad de una gestión profesional en Costa Rica.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-8 relative z-10">
                <Link 
                  href="https://api.whatsapp.com/send?phone=50660482545" 
                  target="_blank"
                  className="group relative inline-flex items-center justify-center px-10 py-5 bg-[#C5A059] text-black rounded-full font-black uppercase tracking-widest text-xs transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(197,160,89,0.4)]"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Solicitar Asesoría <i className="lni lni-whatsapp text-xl"></i>
                  </span>
                </Link>
                
                <Link 
                  href="/propiedades" 
                  className="px-10 py-5 bg-transparent border border-white/10 text-white rounded-full font-bold uppercase tracking-widest text-[10px] transition-all hover:bg-white hover:text-black"
                >
                  Ver Portafolio
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </main>

      <Footer />
    </>
  );
}