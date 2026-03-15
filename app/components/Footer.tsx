import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black pt-24 pb-12 text-slate-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Grid: Agregado 'items-start' para asegurar que todas las columnas inicien arriba */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20 text-center lg:text-left items-start">
          
          {/* Columna 1: Branding y Redes */}
          <div className="flex flex-col items-center lg:items-start lg:col-span-1">
            {/* Alineación óptica del logo: lg:-mt-2 para que coincida con la altura de los textos h4 */}
            <div className="mb-8 lg:-mt-2">
              <Image 
                src="/LogoSinFondo.png" 
                alt="PrimeStay Rentals" 
                width={150} 
                height={60} 
                className="object-contain"
              />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 font-medium max-w-sm">
              Especialistas en administración integral de propiedades de renta corta y vacacionales en Costa Rica.
            </p>
            <div className="flex gap-4 justify-center lg:justify-start">
              <a href="https://www.facebook.com/people/PrimeStay/61550762446583/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#1877F2] transition-all text-xl">
                <i className="lni lni-facebook"></i>
              </a>
              <a href="https://www.instagram.com/prime_stay_rentals" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#E4405F] transition-all text-xl">
                <i className="lni lni-instagram"></i>
              </a>
              <a href="https://www.tiktok.com/@primestay_rentals" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-all text-xl">
                <i className="lni lni-tiktok-alt"></i>
              </a>
              <a href="https://api.whatsapp.com/send?phone=50660482545" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#25D366] transition-all text-xl">
                <i className="lni lni-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* Columna 2: Contacto (OCULTO EN MÓVIL) */}
          <div className="hidden lg:flex flex-col items-center lg:items-start lg:col-span-1">
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8 border-b-2 lg:border-b-0 lg:border-l-4 border-[#C5A059] pb-1 lg:pb-0 lg:pl-3 inline-block">
              Contacto
            </h4>
            <ul className="space-y-6 w-full">
              <li className="flex flex-col lg:flex-row items-center lg:items-start gap-3">
                <i className="lni lni-phone text-[#C5A059] text-lg lg:mt-1"></i>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-slate-500">Llámanos</span>
                  <a href="tel:+50660482545" className="text-sm font-bold text-slate-200 hover:text-[#C5A059] transition-colors">
                    +506 6048-2545
                  </a>
                </div>
              </li>

              <li className="flex flex-col lg:flex-row items-center lg:items-start gap-3">
                <i className="lni lni-envelope text-[#C5A059] text-lg lg:mt-1"></i> 
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-slate-500">Escríbenos</span>
                  <a href="mailto:primestay.rentals.cr@gmail.com" className="text-sm font-bold text-slate-200 hover:text-[#C5A059] transition-colors break-all px-4 lg:px-0">
                    primestay.rentals.cr@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Columna 3: Ubicación (OCULTO EN MÓVIL) */}
          <div className="hidden lg:flex flex-col items-center lg:items-start lg:col-span-1">
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8 border-b-2 lg:border-b-0 lg:border-l-4 border-[#C5A059] pb-1 lg:pb-0 lg:pl-3 inline-block">
              Ubicación
            </h4>
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 mb-6">
              <i className="lni lni-map-marker text-[#C5A059] shrink-0 lg:mt-1"></i>
              <p className="text-sm font-bold text-slate-200 leading-relaxed">
                San José, Costa Rica.<br />
                <span className="font-medium text-slate-500 text-xs italic">Gestión a nivel nacional.</span>
              </p>
            </div>
            <div className="aspect-video w-full rounded-[20px] overflow-hidden border border-slate-800 opacity-60 hover:opacity-100 transition-all duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125745.2255749712!2d-84.1500331!3d9.9333296!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fa0e342c5138bb5%3A0x1db309d1341c6f7b!2zU2FuIEpvc8OpLCBDb3N0YSBSaWNh!5e0!3m2!1ses!2scr!4v1710450000000!5m2!1ses!2scr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
              ></iframe>
            </div>
          </div>

          {/* Columna 4: Valor Agregado (SIEMPRE OCULTO EN MÓVIL) */}
          <div className="hidden lg:flex flex-col items-center lg:items-start lg:col-span-1">
            <h4 className="text-white font-black text-sm uppercase tracking-widest mb-8 border-l-4 border-[#C5A059] pl-3">
              Nuestra Promesa
            </h4>
            <i className="lni lni-investment text-[#C5A059] mb-4 text-3xl block"></i>
            <h4 className="text-white font-black text-sm mb-2 italic">Maximice su Ingreso</h4>
            <p className="text-[12px] text-slate-400 font-medium leading-relaxed tracking-wide max-w-xs">
              Utilizamos algoritmos de precios dinámicos para asegurar que su propiedad rinda al máximo potencial todos los meses del año.
            </p>
          </div>

        </div>

        {/* Bottom Bar: Nexflow Digital */}
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-center lg:text-left">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            © {currentYear} PrimeStay Rentals. Todos los derechos reservados.
          </p>
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest flex items-center justify-center gap-2">
            Powered by
            <a 
              href="https://nexflow-portfolio.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-500 border-b border-slate-800 font-black hover:text-[#7B2CBF] hover:border-[#7B2CBF] transition-all duration-300"
            >
              Nexflow Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}