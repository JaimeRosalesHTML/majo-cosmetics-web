import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Star, Globe, Shield } from 'lucide-react'
import ProductGrid from '@/components/ProductGrid'
import { getNewArrivals, getBestSellers } from '@/lib/products'

export default function HomePage() {
  const newArrivals = getNewArrivals()
  const bestSellers = getBestSellers()

  return (
    <div className="min-h-screen bg-majo-bg">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-majo-primary via-majo-primary-600 to-majo-accent py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-quicksand font-bold text-4xl lg:text-6xl text-white mb-6">
            Tu Importadora de Maquillaje de USA a Bolivia
          </h1>
          <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Accede a las mejores marcas internacionales de cosméticos, traídas directamente desde Estados Unidos.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 bg-white text-majo-primary px-8 py-4 rounded-full font-inter font-semibold text-lg hover:bg-majo-accent/90 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            <span>Ver productos</span>
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-majo-ink/60 font-inter text-lg max-w-2xl mx-auto">
              Somos tu puente directo hacia las mejores marcas de cosméticos internacionales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-majo-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Globe size={32} className="text-white" />
              </div>
              <h3 className="font-quicksand font-semibold text-xl text-majo-ink mb-3">
                Importación Directa
              </h3>
              <p className="text-majo-ink/60 font-inter">
                Productos originales importados desde Estados Unidos.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-majo-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Star size={32} className="text-white" />
              </div>
              <h3 className="font-quicksand font-semibold text-xl text-majo-ink mb-3">
                Variedad Internacional
              </h3>
              <p className="text-majo-ink/60 font-inter">
                Marcas reconocidas y lanzamientos exclusivos.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-majo-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield size={32} className="text-white" />
              </div>
              <h3 className="font-quicksand font-semibold text-xl text-majo-ink mb-3">
                Confianza y Garantía
              </h3>
              <p className="text-majo-ink/60 font-inter">
                Compra segura: autenticidad y calidad comprobada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-16 lg:py-24 bg-majo-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-2">
                Nuevos Lanzamientos
              </h2>
              <p className="text-majo-ink/60 font-inter">
                Descubre los productos más recientes que hemos traído para ti
              </p>
            </div>
            <Link
              href="/products"
              className="text-majo-primary font-inter font-medium hover:underline flex items-center space-x-2"
            >
              <span>Ver todos</span>
              <ArrowRight size={20} />
            </Link>
          </div>
          
          <ProductGrid products={newArrivals} columns={4} />
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-2">
                Más Vendidos
              </h2>
              <p className="text-majo-ink/60 font-inter">
                Los productos favoritos de nuestras clientas
              </p>
            </div>
            <Link
              href="/products"
              className="text-majo-primary font-inter font-medium hover:underline flex items-center space-x-2"
            >
              <span>Ver todos</span>
              <ArrowRight size={20} />
            </Link>
          </div>
          
          <ProductGrid products={bestSellers} columns={4} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-r from-majo-primary to-majo-accent">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-quicksand font-bold text-3xl lg:text-4xl text-white mb-6">
            ¿Lista para brillar?
          </h2>
          <p className="text-white/90 font-inter text-lg mb-8">
            Explora nuestra colección completa de productos importados y encuentra tu look perfecto
          </p>
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 bg-white text-majo-primary px-8 py-4 rounded-full font-inter font-semibold text-lg hover:bg-majo-accent/90 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            <span>Explorar productos</span>
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  )
}

