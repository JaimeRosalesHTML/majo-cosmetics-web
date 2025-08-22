import Link from 'next/link'
import { Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-majo-accent/20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-majo-primary rounded-full flex items-center justify-center">
                <span className="text-white font-quicksand font-bold text-lg">M</span>
              </div>
              <span className="text-majo-ink font-quicksand font-bold text-xl">
                Majo Cosmetics
              </span>
            </div>
            <p className="text-majo-ink/60 font-inter text-sm leading-relaxed">
              Majo Cosmetics es tu importadora de maquillaje y cosméticos desde Estados Unidos hacia Bolivia. Te traemos productos originales y de calidad internacional, listos para tu rutina de belleza.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/majo_cosmeticss/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-majo-accent/30 rounded-full flex items-center justify-center text-majo-primary hover:bg-majo-primary hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.tiktok.com/@majo.cosmetics" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-majo-accent/30 rounded-full flex items-center justify-center text-majo-primary hover:bg-majo-primary hover:text-white transition-colors"
                aria-label="TikTok"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <title>TikTok</title>
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 4 15.64a6.34 6.34 0 0 0 10.86 4.43v-3.45a4.85 4.85 0 0 0 4.73 3.7V6.69z"/>
                </svg>
              </a>
              <a 
                href="#" 
                aria-disabled="true"
                title="Próximamente"
                className="w-10 h-10 bg-majo-accent/30 rounded-full flex items-center justify-center text-majo-ink/40 cursor-not-allowed"
                aria-label="Facebook (próximamente)"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-4">Tienda</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Todos los productos
                </Link>
              </li>
              <li>
                <Link href="/products?cat=Skincare" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Cuidado de la piel
                </Link>
              </li>
              <li>
                <Link href="/products?cat=Makeup" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Maquillaje
                </Link>
              </li>
              <li>
                <Link href="/products?cat=Fragrance" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Fragancias
                </Link>
              </li>
              <li>
                <Link href="/products?cat=Accessories" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Accesorios
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-4">Ayuda</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Contáctanos
                </Link>
              </li>
              <li>
                <a href="#" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Envíos
                </a>
              </li>
              <li>
                <a href="#" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Cambios y devoluciones
                </a>
              </li>
              <li>
                <a href="#" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Guía de tallas
                </a>
              </li>
              <li>
                <a href="#" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-4">Compañía</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <a href="#" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Nuestra historia
                </a>
              </li>
              <li>
                <a href="#" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Empleos
                </a>
              </li>
              <li>
                <a href="#" className="text-majo-ink/60 hover:text-majo-primary font-inter text-sm transition-colors">
                  Prensa
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-majo-accent/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div>
              <h4 className="font-quicksand font-semibold text-majo-ink mb-2">Contacto</h4>
              <p className="text-majo-ink/60 font-inter text-sm">
                <a href="https://wa.me/59169018046" className="hover:text-majo-primary transition-colors">
                  +591 69018046
                </a>
              </p>
            </div>
            <div>
              <h4 className="font-quicksand font-semibold text-majo-ink mb-2">Dirección</h4>
              <p className="text-majo-ink/60 font-inter text-sm">
                6to anillo #6580, B/ Las Misiones<br />
                Santa Cruz de la Sierra, Bolivia
              </p>
            </div>
            <div>
              <h4 className="font-quicksand font-semibold text-majo-ink mb-2">Horarios</h4>
              <p className="text-majo-ink/60 font-inter text-sm">
                Lun-Vie: 9AM-8PM<br />
                Sáb-Dom: 10AM-6PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-majo-accent/20 text-center">
          <p className="text-majo-ink/60 font-inter text-sm">
            © {Math.max(2025, new Date().getFullYear())} Majo Cosmetics. Todos los derechos reservados. | 
            <a href="#" className="hover:text-majo-primary transition-colors"> Política de Privacidad</a> | 
            <a href="#" className="hover:text-majo-primary transition-colors"> Términos de Servicio</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

