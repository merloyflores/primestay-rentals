"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar"; 
import Footer from "../components/Footer";

// --- INTERFACES PARA TYPESCRIPT ---
interface LightboxProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

interface LightboxState {
  isOpen: boolean;
  images: string[];
  index: number;
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  className?: string; // Añadido para poder inyectar clases (como w-full)
}

// --- COMPONENTE LIGHTBOX OPTIMIZADO ---
const Lightbox = ({ images, currentIndex, isOpen, onClose, onPrev, onNext }: LightboxProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-9999 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
      {/* Botón Cerrar */}
      <button 
        onClick={onClose} 
        title="Cerrar"
        className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#C5A059] text-white hover:text-black transition-all duration-300 z-10001 border border-white/20"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.31395 14.6855L14.685 9.31452M9.31395 9.31445L14.685 14.6855M21.25 12C21.25 17.1086 17.1086 21.25 12 21.25C6.89137 21.25 2.75 17.1086 2.75 12C2.75 6.89137 6.89137 2.75 12 2.75C17.1086 2.75 21.25 6.89137 21.25 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Navegación Anterior */}
      <button 
        onClick={onPrev} 
        title="Anterior"
        className="absolute left-4 md:left-10 w-12 h-12 flex items-center justify-center text-white/50 hover:text-[#C5A059] transition-all z-10001"
      >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M11.9996 3.50098C7.30561 3.50098 3.5 7.30619 3.5 12C3.5 16.6939 7.30561 20.4991 11.9996 20.4991C16.6935 20.4991 20.4991 16.6939 20.4991 12C20.4991 7.30619 16.6935 3.50098 11.9996 3.50098ZM2 12C2 6.47766 6.47729 2.00098 11.9996 2.00098C17.5218 2.00098 21.9991 6.47766 21.9991 12C21.9991 17.5224 17.5218 21.9991 11.9996 21.9991C6.47729 21.9991 2 17.5224 2 12ZM11.7414 8.81722C12.0344 9.11002 12.0345 9.58489 11.7417 9.87788L10.3698 11.2507L15.4402 11.2507C15.8544 11.2507 16.1902 11.5865 16.1902 12.0007C16.1902 12.415 15.8544 12.7507 15.4402 12.7507L10.3721 12.7507L11.7418 14.1214C12.0346 14.4144 12.0344 14.8893 11.7414 15.1821C11.4484 15.4748 10.9735 15.4747 10.6807 15.1817L8.06867 12.5678C7.90996 12.4303 7.80957 12.2272 7.80957 12.0007C7.80957 11.7869 7.89904 11.594 8.04258 11.4574L10.6808 8.81756C10.9736 8.52457 11.4484 8.52442 11.7414 8.81722Z" fill="currentColor"/>
          </svg>
      </button>

      {/* Imagen Principal */}
      <div className="relative w-full h-[60vh] md:h-full flex items-center justify-center">
        <Image 
          src={images[currentIndex]} 
          alt="Propiedad" 
          fill 
          className="object-contain animate-in fade-in zoom-in duration-300"
          priority
        />
      </div>

      {/* Navegación Siguiente */}
      <button 
        onClick={onNext} 
        title="Siguiente"
        className="absolute right-4 md:right-10 w-12 h-12 flex items-center justify-center text-white/50 hover:text-[#C5A059] transition-all z-10001"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fillRule="evenodd" clipRule="evenodd" d="M11.9996 3.50098C7.30561 3.50098 3.5 7.30619 3.5 12C3.5 16.6939 7.30561 20.4991 11.9996 20.4991C16.6935 20.4991 20.4991 16.6939 20.4991 12C20.4991 7.30619 16.6935 3.50098 11.9996 3.50098ZM2 12C2 6.47766 6.47729 2.00098 11.9996 2.00098C17.5218 2.00098 21.9991 6.47766 21.9991 12C21.9991 17.5224 17.5218 21.9991 11.9996 21.9991C6.47729 21.9991 2 17.5224 2 12ZM12.2584 8.8172C12.5514 8.52441 13.0262 8.52458 13.319 8.81757L15.9311 11.4315C16.0898 11.569 16.1902 11.772 16.1902 11.9985C16.1902 12.2123 16.1007 12.4052 15.9572 12.5419L13.319 15.1817C13.0262 15.4747 12.5513 15.4748 12.2584 15.182C11.9654 14.8892 11.9652 14.4144 12.258 14.1214L13.63 12.7485L8.55957 12.7485C8.14536 12.7485 7.80957 12.4127 7.80957 11.9985C7.80957 11.5843 8.14536 11.2485 8.55957 11.2485L13.6277 11.2485L12.258 9.87786C11.9652 9.58487 11.9654 9.10999 12.2584 8.8172Z" fill="currentColor"/>
        </svg>
      </button>

      {/* Contador */}
      <div className="absolute bottom-6 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 font-mono text-[10px] tracking-[0.3em]">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
};

const AnimatedBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050505]">
    <div className="absolute inset-0 opacity-[0.03] mix-blend-luminosity">
      <Image src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2000" alt="Lujo" fill className="object-cover scale-110 blur-[2px]" priority />
    </div>
    <div className="absolute top-[-10%] right-[-10%] w-125 h-125 bg-[#C5A059] opacity-[0.06] blur-[120px] rounded-full"></div>
    <div className="absolute bottom-[10%] left-[-5%] w-150 h-150 bg-[#C5A059] opacity-[0.04] blur-[150px] rounded-full animate-[float_30s_infinite_alternate]"></div>
    <style jsx>{` @keyframes float { 0% { transform: translate(0, 0); } 100% { transform: translate(30px, -40px); } } `}</style>
  </div>
);

// CORRECCIÓN: Se ajustaron las clases para que elimine el translate cuando sea visible
const RevealOnScroll = ({ children, delay = 0, direction = "up", className = "" }: RevealProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { 
      if (entry.isIntersecting) { 
        setIsVisible(true); 
        observer.unobserve(entry.target); 
      } 
    }, { threshold: 0.1 });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      style={{ transitionDelay: `${delay}ms` }} 
      className={`transition-all duration-1000 ease-out ${
        isVisible 
          ? "opacity-100 translate-x-0 translate-y-0" 
          : `opacity-0 ${direction === "up" ? "translate-y-10" : direction === "left" ? "-translate-x-10" : "translate-x-10"}`
      } ${className}`}
    >
      {children}
    </div>
  );
};

const propertiesData = [
  {
    id: "garita",
    name: "Villa Privada La Garita",
    location: "La Garita, Alajuela",
    type: "Quinta / Espacio de Eventos",
    description: "Conocida por tener uno de los mejores climas del mundo, La Garita alberga esta espectacular villa privada rodeada de naturaleza. Ideal para eventos exclusivos o un retiro de paz total.",
    amenities: [
      { icon: "lni-users", text: "Hasta 70 personas" },
      { icon: "lni-paw", text: "Pet Friendly" },
      { icon: "lni-tree", text: "Áreas Verdes" },
      { icon: "lni-swimming-pool", text: "Piscina Privada" },
    ],
    gallery: ["/Garita_Piscina.jpg", "/Garita_Frente.jpg", "/Garita_Naturaleza.jpg"],
    link: "https://api.whatsapp.com/send?phone=50660482545&text=Informacion%20Villa%20Garita",
    btnText: "Cotizar Evento"
  },
  {
    id: "sabana",
    name: "Start Active Sabana",
    location: "La Sabana, San José",
    type: "Apartamento Ejecutivo",
    description: "Ubicado en el piso 8, este espacio combina diseño inteligente con vistas inigualables al río y las montañas. Perfecto para ejecutivos y nómadas digitales.",
    amenities: [
      { icon: "lni-apartment", text: "Piso 8 con Vistas" },
      { icon: "lni-display-alt", text: "Smart TV & AC" },
      { icon: "lni-signal", text: "150 Mbps Wi-Fi" },
      { icon: "lni-night", text: "Rooftop & Gimnasio" },
    ],
    gallery: ["/Sabana_Sala.avif", "/Sabana_Mirador.avif", "/Sabana_Cama.avif"],
    link: "https://airbnb.com/h/startactivecr",
    btnText: "Reservar en Airbnb"
  },
  {
    id: "bambu",
    name: "Bambú 106 Eco-Urbano",
    location: "A 15 min del Aeropuerto",
    type: "Apartamento Moderno",
    description: "Refugio urbano en el piso 18 con vistas panorámicas. Piscina semi-olímpica, gimnasio y senderos verdes a pocos minutos del aeropuerto Juan Santamaría.",
    amenities: [
      { icon: "lni-plane", text: "15 min del SJO" },
      { icon: "lni-layout", text: "2 Habitaciones" },
      { icon: "lni-swimming-pool", text: "Piscina Semi-olímpica" },
      { icon: "lni-dumbbell", text: "Gimnasio Moderno" },
    ],
    gallery: ["/Aeropuerto_Piscina.jpg", "/Aeropuerto_Sala.jpg", "/Aeropuerto_Balcon.jpg"],
    link: "https://api.whatsapp.com/send?phone=50660482545&text=Informacion%20Bambu%20106",
    btnText: "Solicitar Disponibilidad"
  }
];

export default function PropiedadesPage() {
  const [lightbox, setLightbox] = useState<LightboxState>({ 
    isOpen: false, 
    images: [], 
    index: 0 
  });

  const openGallery = (images: string[], index: number) => {
    setLightbox({ isOpen: true, images, index });
  };

  return (
    <>
      <Navbar />
      <AnimatedBackground />

      <Lightbox
        isOpen={lightbox.isOpen}
        images={lightbox.images}
        currentIndex={lightbox.index}
        onClose={() => setLightbox({ ...lightbox, isOpen: false })}
        onPrev={() => setLightbox({ ...lightbox, index: (lightbox.index - 1 + lightbox.images.length) % lightbox.images.length })}
        onNext={() => setLightbox({ ...lightbox, index: (lightbox.index + 1) % lightbox.images.length })}
      />

      {/* CORRECCIÓN: Se agregó overflow-x-hidden al main para evitar el desborde horizontal de toda la página */}
      <main className="relative min-h-screen text-slate-300 pt-32 md:pt-48 pb-20 selection:bg-[#C5A059] selection:text-black overflow-x-hidden w-full">
        <div className="max-w-7xl mx-auto px-4 md:px-6 mb-20 text-center w-full">
          <RevealOnScroll className="w-full">
            <span className="text-[#C5A059] font-black tracking-[0.4em] uppercase text-[10px] mb-4 block w-full">Portafolio Exclusivo</span>
            <h1 className="text-3xl md:text-7xl font-serif italic text-white mb-6 w-full">Nuestras Propiedades</h1>
          </RevealOnScroll>
        </div>

        {/* CORRECCIÓN: Eliminado el overflow-hidden de aquí para que no corte sombras, lo maneja el main */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-6 flex flex-col gap-24 md:gap-48 mb-40 w-full">
          {propertiesData.map((property, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={property.id} 
                className={`flex flex-col items-center justify-center text-center lg:text-left ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 lg:gap-20 w-full`}
              >
                
                {/* GALERÍA RESPONSIVA */}
                <div className="w-full lg:w-1/2 flex items-center justify-center">
                  <RevealOnScroll direction={isEven ? "left" : "right"} className="w-full">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3 min-h-75 md:h-125 px-0 w-full mx-auto">
                      <div 
                        onClick={() => openGallery(property.gallery, 0)}
                        className="col-span-1 md:col-span-3 relative aspect-4/3 md:aspect-auto rounded-3xl overflow-hidden cursor-zoom-in group shadow-2xl w-full"
                      >
                        <Image src={property.gallery[0]} alt={property.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                        <div className="absolute bottom-6 left-6 flex items-center gap-2 text-white">
                          <i className="lni lni-map-marker text-[#C5A059]"></i>
                          <span className="text-[10px] font-bold uppercase tracking-widest">{property.location}</span>
                        </div>
                      </div>
                      
                      <div className="col-span-1 md:col-span-1 grid grid-cols-2 md:grid-cols-1 gap-3 w-full">
                        <div onClick={() => openGallery(property.gallery, 1)} className="relative h-24 md:h-full rounded-2xl overflow-hidden cursor-zoom-in group w-full">
                          <Image src={property.gallery[1]} alt="Sub" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                        </div>
                        <div onClick={() => openGallery(property.gallery, 2)} className="relative h-24 md:h-full rounded-2xl overflow-hidden cursor-zoom-in group w-full">
                          <Image src={property.gallery[2]} alt="Sub" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white border border-white/10 rounded-2xl">
                            <span className="text-[9px] font-bold tracking-tighter md:tracking-normal">+ FOTOS</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </RevealOnScroll>
                </div>

                {/* CONTENIDO TEXTUAL CENTRADO EN MÓVIL */}
                <div className="w-full lg:w-1/2 max-w-xl flex flex-col items-center lg:items-start text-center lg:text-left mx-auto">
                  {/* CORRECCIÓN: RevealOnScroll ahora asegura que todo lo de adentro esté forzado al centro en móvil */}
                  <RevealOnScroll direction={isEven ? "right" : "left"} className="w-full flex flex-col items-center lg:items-start">
                    <span className="text-[#C5A059] text-[10px] font-black uppercase tracking-widest mb-4 block w-full text-center lg:text-left">{property.type}</span>
                    <h2 className="text-2xl md:text-5xl font-serif text-white mb-4 leading-tight w-full text-center lg:text-left">{property.name}</h2>
                    <p className="text-slate-400 leading-relaxed mb-8 text-sm md:text-base px-4 lg:px-0 w-full text-center lg:text-left">
                      {property.description}
                    </p>
                    {/* Amenidades */}
                    <div className="w-full grid grid-cols-2 gap-y-6 gap-x-2 mb-10 border-y border-white/10 py-6 mx-auto place-items-center lg:place-items-start">
                      {property.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-3 w-full text-center lg:text-left">
                          <i className={`lni ${amenity.icon} text-[#C5A059] text-xl md:text-lg`}></i>
                          <span className="text-[10px] md:text-[11px] font-bold text-slate-300 uppercase tracking-tighter leading-none">{amenity.text}</span>
                        </div>
                      ))}
                    </div>
                    {/* Botón */}
                    <Link href={property.link} target="_blank" className="w-[90%] md:w-fit mx-auto lg:mx-0 text-center inline-flex justify-center items-center gap-4 px-6 py-4 bg-[#C5A059]/5 border border-[#C5A059] text-[#C5A059] rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-black transition-all group">
                      {property.btnText} <i className="lni lni-arrow-right transition-transform group-hover:translate-x-2"></i>
                    </Link>
                  </RevealOnScroll>
                </div>
              </div>
            );
          })}
        </div>
        
        <section className="max-w-5xl mx-auto px-4 md:px-6 w-full">
            <div className="relative rounded-[30px] md:rounded-[40px] bg-white/3 border border-white/10 backdrop-blur-md p-10 md:p-12 text-center overflow-hidden shadow-2xl mx-auto">
              <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-[#C5A059] to-transparent"></div>
              <h2 className="text-2xl md:text-5xl font-serif text-white mb-6 italic">¿Buscas algo específico?</h2>
              <Link href="https://api.whatsapp.com/send?phone=50660482545" className="inline-block w-full md:w-auto px-10 py-4 md:px-12 md:py-5 bg-[#C5A059] text-black font-black uppercase tracking-widest text-[10px] rounded-full hover:scale-105 transition-transform shadow-xl shadow-[#C5A059]/20">Hablemos hoy</Link>
            </div>
        </section>
      </main>
      <Footer />
    </>
  );
}