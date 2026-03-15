"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Importamos para detectar la ruta

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname(); // Obtenemos la ruta actual

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <nav
      className={`fixed w-full z-100 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? "bg-black/95 backdrop-blur-xl py-4 shadow-2xl border-b border-white/5"
          : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo con bordes redondeados */}
        <Link 
          href="/" 
          className="relative w-40 h-8 md:w-44 md:h-10 transition-transform duration-300 hover:scale-105 z-110 rounded-2xl overflow-hidden"
        >
          <Image
            src="/LogoFondoNegro.jpg"
            alt="PrimeStay Logo"
            fill
            className="object-contain rounded-2xl"
          />
        </Link>

        {/* Menú Desktop */}
        <div className="hidden md:flex items-center gap-10">
          {/* Link Servicios */}
          <Link 
            href="/servicios" 
            className={`group text-[10px] font-black uppercase tracking-[0.3em] transition-colors relative ${
              pathname === "/servicios" ? "text-amber-300" : "text-slate-300 hover:text-white"
            }`}
          >
            Servicios
            <span className={`absolute -bottom-1 left-0 h-px bg-[#C5A059] transition-all duration-300 ${
              pathname === "/servicios" ? "w-full" : "w-0 group-hover:w-full"
            }`}></span>
          </Link>

          {/* Link Propiedades */}
          <Link 
            href="/propiedades" 
            className={`group text-[10px] font-black uppercase tracking-[0.3em] transition-colors relative ${
              pathname === "/propiedades" ? "text-amber-300" : "text-slate-300 hover:text-white"
            }`}
          >
            Propiedades
            <span className={`absolute -bottom-1 left-0 h-px bg-[#C5A059] transition-all duration-300 ${
              pathname === "/propiedades" ? "w-full" : "w-0 group-hover:w-full"
            }`}></span>
          </Link>
          
          <Link 
            href="https://api.whatsapp.com/send?phone=50660482545" 
            target="_blank"
            className="bg-amber-300 relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-black uppercase tracking-widest text-[10px] text-black transition-all duration-300 rounded-full group hover:bg-white hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(197,160,89,0.3)]"
          >
             <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
            <span className="relative z-10 flex items-center gap-2">
              Contáctanos <i className="lni lni-whatsapp text-sm"></i>
            </span>
          </Link>
        </div>

        {/* Botón Hamburguesa Móvil */}
        <button 
          className="md:hidden w-10 h-10 flex items-center justify-center z-120 transition-colors focus:outline-none"
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="relative w-6 h-5">
            <span className={`absolute h-0.5 w-full transform transition-all duration-500 ease-in-out ${
              isMobileMenuOpen ? "bg-white rotate-45 top-2" : "bg-[#C5A059] top-0"
            }`}></span>
            <span className={`absolute h-0.5 bg-[#C5A059] w-full top-2 transition-all duration-300 ease-in-out ${
              isMobileMenuOpen ? "opacity-0 -translate-x-4" : "opacity-100"
            }`}></span>
            <span className={`absolute h-0.5 w-full transform transition-all duration-500 ease-in-out ${
              isMobileMenuOpen ? "bg-white -rotate-45 top-2" : "bg-[#C5A059] top-4"
            }`}></span>
          </div>
        </button>
      </div>

      {/* Menú Desplegable Móvil */}
      <div 
        className={`fixed inset-0 h-screen w-full bg-black transition-all duration-500 ease-in-out z-105 md:hidden ${
          isMobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          <Link 
            href="/servicios" 
            onClick={() => setIsMobileMenuOpen(false)} 
            className={`text-4xl font-serif italic transition-all duration-500 delay-100 ${
              pathname === "/servicios" ? "text-amber-300" : "text-white hover:text-[#C5A059]"
            } ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            Servicios
          </Link>
          <Link 
            href="/propiedades" 
            onClick={() => setIsMobileMenuOpen(false)} 
            className={`text-4xl font-serif italic transition-all duration-500 delay-200 ${
              pathname === "/propiedades" ? "text-amber-300" : "text-white hover:text-[#C5A059]"
            } ${isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            Propiedades
          </Link>
          
          <div className={`w-full max-w-70 pt-8 border-t border-white/10 flex flex-col gap-4 transition-all duration-500 delay-300 ${isMobileMenuOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
            <Link 
              href="https://api.whatsapp.com/send?phone=50660482545" 
              target="_blank"
              onClick={() => setIsMobileMenuOpen(false)} 
              className="group relative flex items-center justify-center gap-3 bg-[#C5A059] text-black w-full py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs shadow-2xl overflow-hidden"
            >
              <span className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
              <span className="relative flex items-center gap-2">
                Contáctanos <i className="lni lni-whatsapp text-lg"></i>
              </span>
            </Link>
            
            <p className="text-center text-[9px] text-slate-500 uppercase tracking-widest font-bold">
              Asesoría inmediata vía WhatsApp
            </p>
          </div>
        </div>

        <div className="absolute bottom-12 w-full text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.6em] text-[#C5A059] opacity-40">
            Costa Rica • Luxury Management
          </p>
        </div>
      </div>
    </nav>
  );
}