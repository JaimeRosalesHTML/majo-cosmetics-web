import { Globe, Star, Shield, Users } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Globe,
      title: "Importación Directa",
      description: "Productos originales importados directamente desde Estados Unidos. Garantizamos la autenticidad de cada artículo que llega a Bolivia."
    },
    {
      icon: Star,
      title: "Variedad Internacional",
      description: "Acceso a marcas reconocidas y productos exclusivos que no se encuentran fácilmente en el mercado local boliviano."
    },
    {
      icon: Shield,
      title: "Confianza y Garantía",
      description: "Compra con seguridad, todos nuestros productos son auténticos y de calidad comprobada, respaldados por nuestra garantía."
    },
    {
      icon: Users,
      title: "Servicio al Cliente",
      description: "Atención personalizada y asesoramiento experto para ayudarte a encontrar los productos perfectos para tu rutina de belleza."
    }
  ]

  return (
    <div className="min-h-screen bg-majo-bg">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-majo-primary via-majo-primary-600 to-majo-accent py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-quicksand font-bold text-4xl lg:text-6xl text-white mb-6">
            Sobre Majo Cosmetics
          </h1>
          <p className="text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto font-inter">
            Somos tu importadora confiable de cosméticos y maquillaje desde Estados Unidos hacia Bolivia, trayendo las mejores marcas internacionales directamente a tu puerta.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-6">
                Nuestra Historia
              </h2>
              <div className="space-y-4 text-majo-ink/80 font-inter leading-relaxed">
                <p>
                  Majo Cosmetics nació de una visión simple: hacer accesibles los mejores productos de belleza internacionales 
                  para el mercado boliviano. Fundada en 2020, nos propusimos crear un puente directo entre las marcas 
                  estadounidenses más prestigiosas y nuestros clientes en Bolivia.
                </p>
                <p>
                  Nuestro viaje comenzó cuando nuestra fundadora, María Johnson, notó la falta de acceso a productos 
                  de belleza internacionales de alta calidad en Bolivia. Ella quería productos auténticos, originales 
                  y que realmente funcionaran. Así que decidió crear esta conexión directa.
                </p>
                <p>
                  Hoy, Majo Cosmetics se enorgullece de ofrecer una selección cuidadosamente curada de productos 
                  de belleza premium importados directamente desde Estados Unidos. Continuamos expandiendo nuestro 
                  catálogo mientras mantenemos nuestro compromiso con la calidad y autenticidad.
                </p>
              </div>
            </div>
            <div className="bg-majo-bg rounded-2xl p-8">
              <div className="aspect-square bg-gradient-to-br from-majo-accent to-majo-primary rounded-2xl flex items-center justify-center">
                <span className="text-white font-quicksand font-bold text-6xl">M</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-majo-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-4">
              Nuestros Valores
            </h2>
            <p className="text-majo-ink/60 font-inter text-lg">
              Los principios que guían todo lo que hacemos
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-majo-accent/20">
                <div className="w-16 h-16 bg-majo-accent/30 rounded-full flex items-center justify-center mb-6">
                  <value.icon size={32} className="text-majo-primary" />
                </div>
                <h3 className="font-quicksand font-semibold text-xl text-majo-ink mb-3">
                  {value.title}
                </h3>
                <p className="text-majo-ink/80 font-inter leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-majo-bg rounded-2xl p-8">
              <h3 className="font-quicksand font-semibold text-2xl text-majo-ink mb-4">
                Nuestra Misión
              </h3>
              <p className="text-majo-ink/80 font-inter leading-relaxed">
                Facilitar el acceso a productos de belleza internacionales de alta calidad para el mercado boliviano, 
                manteniendo los más altos estándares de autenticidad y servicio al cliente. Creemos que la belleza 
                internacional debe ser accesible para todos sin comprometer la calidad o la confianza.
              </p>
            </div>
            
            <div className="bg-majo-bg rounded-2xl p-8">
              <h3 className="font-quicksand font-semibold text-2xl text-majo-ink mb-4">
                Nuestra Visión
              </h3>
              <p className="text-majo-ink/80 font-inter leading-relaxed">
                Convertirnos en la importadora líder de cosméticos y productos de belleza que establezca el estándar 
                para la calidad, autenticidad y servicio en Bolivia. Visualizamos un futuro donde los productos 
                de belleza internacionales sean sinónimo de confianza, variedad y accesibilidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-16 bg-majo-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-4">
              Nuestro Compromiso
            </h2>
            <p className="text-majo-ink/60 font-inter text-lg">
              Estamos comprometidos a hacer un impacto positivo
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-majo-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe size={32} className="text-white" />
              </div>
              <h3 className="font-quicksand font-semibold text-xl text-majo-ink mb-2">
                Importación Directa
              </h3>
              <p className="text-majo-ink/80 font-inter">
                Productos originales importados directamente desde Estados Unidos, garantizando autenticidad y calidad.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-majo-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-white" />
              </div>
              <h3 className="font-quicksand font-semibold text-xl text-majo-ink mb-2">
                Calidad Garantizada
              </h3>
              <p className="text-majo-ink/80 font-inter">
                Solo trabajamos con marcas reconocidas y productos que cumplen los más altos estándares de calidad.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-majo-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={32} className="text-white" />
              </div>
              <h3 className="font-quicksand font-semibold text-xl text-majo-ink mb-2">
                Confianza del Cliente
              </h3>
              <p className="text-majo-ink/80 font-inter">
                Construimos relaciones duraderas basadas en la transparencia, honestidad y servicio excepcional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-6">
            Ponte en Contacto
          </h2>
          <p className="text-majo-ink/80 font-inter text-lg mb-8">
            ¿Tienes preguntas sobre nuestros productos o servicios? Nos encantaría escucharte.
          </p>
          <a
            href="/contact"
            className="bg-majo-primary text-white px-8 py-4 rounded-full font-inter font-semibold hover:bg-majo-primary-600 transition-colors inline-block"
          >
            Contáctanos
          </a>
        </div>
      </section>
    </div>
  )
}

