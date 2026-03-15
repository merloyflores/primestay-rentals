"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// IMPORTAMOS TUS COMPONENTES
import Navbar from "../components/Navbar"; 
import Footer from "../components/Footer";

// COMPONENTE DE FONDO DINÁMICO (Sobrio y Elegante)
const AnimatedBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050505]">
    <div className="absolute inset-0 opacity-[0.03] mix-blend-luminosity">
      <div className="absolute top-0 left-0 w-full h-full">
        <Image 
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=2000" 
          alt="Edificio de lujo" fill className="object-cover scale-110 blur-[2px]" priority
        />
      </div>
      <div className="absolute top-[30%] right-[-10%] w-1/2 h-1/2 rounded-full overflow-hidden blur-sm">
        <Image 
          src="https://images.unsplash.com/photo-1596194819194-e35f492a5433?q=80&w=2000" 
          alt="Villa vacacional" fill className="object-cover"
        />
      </div>
      <div className="absolute bottom-[-10%] left-[-10%] w-3/4 h-3/4 rounded-full overflow-hidden blur-[3px]">
        <Image 
          src="https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2000" 
          alt="Playa Costa Rica" fill className="object-cover"
        />
      </div>
    </div>
    <div className="absolute top-[-10%] right-[-10%] w-125 h-125 bg-[#C5A059] opacity-[0.06] blur-[120px] rounded-full"></div>
    <div className="absolute bottom-[10%] left-[-5%] w-150 h-150 bg-[#C5A059] opacity-[0.04] blur-[150px] rounded-full animate-[float_30s_infinite_alternate]"></div>
    <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    <style>{`
      @keyframes float { 0% { transform: translate(0, 0); } 100% { transform: translate(30px, -40px); } }
    `}</style>
  </div>
);

// HOOK DE ANIMACIÓN AL HACER SCROLL
const RevealOnScroll = ({ children, delay = 0, direction = "up" }: { children: React.ReactNode, delay?: number, direction?: "up" | "left" | "right" }) => {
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

  const getTranslate = () => {
    if (!isVisible) {
      if (direction === "up") return "translate-y-20";
      if (direction === "left") return "-translate-x-20";
      if (direction === "right") return "translate-x-20";
    }
    return "translate-y-0 translate-x-0";
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out ${isVisible ? "opacity-100" : "opacity-0"} ${getTranslate()}`}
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
    tagline: "El escenario perfecto para momentos inolvidables.",
    description: "Conocida por tener uno de los mejores climas del mundo, La Garita alberga esta espectacular villa privada rodeada de exuberante naturaleza. Un espacio diseñado para el descanso absoluto o para ser el anfitrión del evento perfecto (cumpleaños, fiestas privadas o retiros corporativos). Exclusividad, privacidad y confort a solo minutos del aeropuerto.",
    amenities: [
      { icon: "lni-users", text: "Hasta 70 personas" },
      { icon: "lni-paw", text: "Pet Friendly" },
      { icon: "lni-tree", text: "Áreas Verdes" },
      { icon: "lni-swimming-pool", text: "Piscina Privada" },
    ],
    mainImage: "/Garita_Piscina.jpg",
    subImage1: "/Garita_Frente.jpg",
    subImage2: "/Garita_Naturaleza.jpg",
    link: "https://api.whatsapp.com/send?phone=50660482545&text=Hola,%20quisiera%20información%20sobre%20Villa%20Garita",
    btnText: "Cotizar Evento"
  },
  {
    id: "sabana",
    name: "Start Active Sabana",
    location: "La Sabana, San José",
    type: "Apartamento Ejecutivo",
    tagline: "Comodidad y lujo en el corazón de la capital.",
    description: "Ubicado en el piso 8 de la prestigiosa torre Start Active, este espacio combina diseño inteligente con vistas inigualables al río y las montañas. Con aire acondicionado central, internet de 150 Mbps y una cama Queen premium, es el refugio ideal para ejecutivos, nómadas digitales y parejas que buscan experimentar la vibrante vida de San José con amenidades de primer nivel.",
    amenities: [
      { icon: "lni-apartment", text: "Piso 8 con Vistas" },
      { icon: "lni-display-alt", text: "Smart TV & AC" },
      { icon: "lni-signal", text: "150 Mbps Wi-Fi" },
      { icon: "lni-night", text: "Rooftop & Gimnasio" },
    ],
    mainImage: "/Sabana_Sala.avif",
    subImage1: "/Sabana_Mirador.avif",
    subImage2: "/Sabana_Cama.avif",
    link: "https://airbnb.com/h/startactivecr",
    btnText: "Reservar en Airbnb"
  },
  {
    id: "bambu",
    name: "Bambú 106 Eco-Urbano",
    location: "A 15 min del Aeropuerto Juan Santamaría",
    type: "Apartamento Moderno",
    tagline: "Donde la modernidad y la naturaleza se unen.",
    description: "Descubra un refugio urbano en el piso 18 con impresionantes vistas panorámicas. Este encantador apartamento de dos habitaciones es el punto de partida perfecto para explorar Costa Rica o descansar antes de un vuelo. Disfrute de su piscina semi-olímpica, relájese en las áreas verdes o manténgase activo en el gimnasio de última generación. Cerca de zonas francas, restaurantes y La Sabana.",
    amenities: [
      { icon: "lni-plane", text: "15 min del SJO" },
      { icon: "lni-layout", text: "2 Habitaciones" },
      { icon: "lni-swimming-pool", text: "Piscina Semi-olímpica" },
      { icon: "lni-dumbbell", text: "Gimnasio Moderno" },
    ],
    mainImage: "/Aeropuerto_Piscina.jpg",
    subImage1: "/Aeropuerto_Sala.jpg",
    subImage2: "/Aeropuerto_Balcon.jpg",
    link: "https://api.whatsapp.com/send?phone=50660482545&text=Hola,%20quisiera%20información%20sobre%20Bambú%20106",
    btnText: "Solicitar Disponibilidad"
  }
];

export default function PropiedadesPage() {
  return (
    <>
      <Navbar />
      <AnimatedBackground />

      <main className="relative min-h-screen text-slate-300 pt-48 selection:bg-[#C5A059] selection:text-black">
        
        {/* HEADER SECTION */}
        <div className="max-w-7xl mx-auto px-6 mb-32 text-center">
          <RevealOnScroll>
            <span className="text-[#C5A059] font-black tracking-[0.4em] uppercase text-[10px] mb-4 block">
              Portafolio Exclusivo
            </span>
            <h1 className="text-4xl md:text-7xl font-serif italic text-white mb-6 tracking-tight">
              Nuestras Propiedades
            </h1>
            <p className="max-w-2xl mx-auto text-slate-400 leading-relaxed text-lg">
              Una cuidada selección de espacios extraordinarios en Costa Rica. 
              Diseñados para brindar estancias memorables, confort absoluto y ubicaciones estratégicas.
            </p>
          </RevealOnScroll>
        </div>

        {/* PROPERTIES LIST */}
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-40 mb-40">
          {propertiesData.map((property, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={property.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}>
                <div className="w-full lg:w-1/2 relative">
                  <RevealOnScroll delay={100} direction={isEven ? "left" : "right"}>
                    <div className="relative w-full aspect-4/5 md:aspect-square lg:aspect-4/5 rounded-3xl overflow-hidden group">
                      <Image src={property.mainImage} alt={property.name} fill className="object-cover transition-transform duration-[3s] group-hover:scale-110" />
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>
                      <div className="absolute bottom-8 left-8 flex items-center gap-2 text-white">
                        <i className="lni lni-map-marker text-[#C5A059] text-xl"></i>
                        <span className="font-bold tracking-widest uppercase text-xs">{property.location}</span>
                      </div>
                    </div>
                    <div className={`hidden md:block absolute -bottom-10 ${isEven ? '-right-10' : '-left-10'} w-2/3 flex gap-4`}>
                      <div className="relative w-1/2 aspect-square rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.8)] border-4 border-[#050505]">
                        <Image src={property.subImage1} alt={`${property.name} detalle 1`} fill className="object-cover" />
                      </div>
                      <div className="relative w-1/2 aspect-square rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.8)] border-4 border-[#050505] translate-y-8">
                        <Image src={property.subImage2} alt={`${property.name} detalle 2`} fill className="object-cover" />
                      </div>
                    </div>
                  </RevealOnScroll>
                </div>

                <div className="w-full lg:w-1/2 flex flex-col md:pl-10">
                  <RevealOnScroll delay={300} direction={isEven ? "right" : "left"}>
                    <span className="inline-block px-4 py-1.5 rounded-full border border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059] text-[10px] font-black uppercase tracking-widest mb-6 w-max">
                      {property.type}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-4 leading-tight">{property.name}</h2>
                    <h3 className="text-xl md:text-2xl font-serif italic text-slate-400 mb-8">{property.tagline}</h3>
                    <p className="text-slate-400 leading-relaxed mb-10 text-base md:text-lg">{property.description}</p>
                    <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-12 py-8 border-y border-white/10">
                      {property.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <i className={`lni ${amenity.icon} text-[#C5A059] text-2xl`}></i>
                          <span className="text-sm font-bold text-slate-300 tracking-wide">{amenity.text}</span>
                        </div>
                      ))}
                    </div>
                    <Link href={property.link} target="_blank" className="group relative inline-flex items-center justify-center px-10 py-5 bg-transparent border border-[#C5A059] text-[#C5A059] rounded-full font-black uppercase tracking-widest text-xs transition-all hover:bg-[#C5A059] hover:text-black w-max">
                      <span className="relative z-10 flex items-center gap-3">
                        {property.btnText} <i className="lni lni-arrow-right font-bold transition-transform group-hover:translate-x-2"></i>
                      </span>
                    </Link>
                  </RevealOnScroll>
                </div>
              </div>
            );
          })}
        </div>

        {/* --- NUEVA SECCIÓN: CTA DE CIERRE --- */}
        <section className="max-w-5xl mx-auto px-6 pb-32">
          <RevealOnScroll>
            <div className="relative rounded-[40px] overflow-hidden bg-white/3 border border-white/10 backdrop-blur-md p-12 md:p-20 text-center">
              {/* Decoración de fondo */}
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#C5A059] to-transparent opacity-50"></div>
              
              <i className="lni lni-customer text-[#C5A059] text-5xl mb-8 block"></i>
              
              <h2 className="text-3xl md:text-5xl font-serif text-white mb-6">
                ¿Buscas algo <span className="italic text-[#C5A059]">específico?</span>
              </h2>
              
              <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                Estamos aquí para ayudarte a encontrar la propiedad perfecta o gestionar tu inmueble con estándares de lujo. Hablemos hoy mismo.
              </p>

              <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                <Link 
                  href="https://api.whatsapp.com/send?phone=50660482545" 
                  target="_blank"
                  className="w-full md:w-auto px-12 py-5 bg-[#C5A059] text-black font-black uppercase tracking-widest text-[10px] rounded-full hover:bg-white transition-all duration-300 shadow-[0_10px_30px_rgba(197,160,89,0.3)]"
                >
                  Consultoría Gratis
                </Link>
                <Link 
                  href="mailto:primestay.rentals.cr@gmail.com" 
                  className="w-full md:w-auto px-12 py-5 bg-transparent border border-white/20 text-white font-black uppercase tracking-widest text-[10px] rounded-full hover:bg-white hover:text-black transition-all duration-300"
                >
                  Enviar Email
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </section>
      </main>

      <Footer />
    </>
  );
}