'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import StoreInfo from '@/components/StoreInfo'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000)
    }, 1500)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "hello@majocosmetics.com",
      link: "mailto:hello@majocosmetics.com"
    },
    {
      icon: Phone,
      title: "WhatsApp",
      content: "+591 69018046",
      link: "https://wa.me/59169018046"
    },
    {
      icon: MapPin,
      title: "Dirección",
      content: "6to anillo #6580, B/ Las Misiones, Santa Cruz de la Sierra, Bolivia",
      link: "https://maps.google.com"
    },
    {
      icon: Clock,
      title: "Horarios",
      content: "Lun-Vie: 9AM-8PM, Sáb-Dom: 10AM-6PM",
      link: null
    }
  ]

  return (
    <div className="min-h-screen bg-majo-bg">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-majo-primary via-majo-primary-600 to-majo-accent py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-quicksand font-bold text-4xl lg:text-6xl text-white mb-6">
            Contáctanos
          </h1>
          <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto font-inter">
            ¿Tienes preguntas o necesitas ayuda? Estamos aquí para ayudarte con todo lo que necesites.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="font-quicksand font-bold text-3xl text-majo-ink mb-8">
              Envíanos un mensaje
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block font-inter font-medium text-majo-ink mb-2">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-majo-accent/30 rounded-lg bg-white text-majo-ink focus:outline-none focus:ring-2 focus:ring-majo-primary/20 focus:border-majo-primary transition-all"
                    placeholder="Tu nombre"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block font-inter font-medium text-majo-ink mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-majo-accent/30 rounded-lg bg-white text-majo-ink focus:outline-none focus:ring-2 focus:ring-majo-primary/20 focus:border-majo-primary transition-all"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block font-inter font-medium text-majo-ink mb-2">
                  Asunto *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-majo-accent/30 rounded-lg bg-white text-majo-ink focus:outline-none focus:ring-2 focus:ring-majo-primary/20 focus:border-majo-primary transition-all"
                  placeholder="¿Cómo podemos ayudarte?"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block font-inter font-medium text-majo-ink mb-2">
                  Mensaje *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-majo-accent/30 rounded-lg bg-white text-majo-ink focus:outline-none focus:ring-2 focus:ring-majo-primary/20 focus:border-majo-primary transition-all resize-none"
                  placeholder="Cuéntanos más sobre tu consulta..."
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-full font-inter font-semibold transition-all flex items-center justify-center space-x-2 ${
                  isSubmitting
                    ? 'bg-green-500 text-white'
                    : 'bg-majo-primary text-white hover:bg-majo-primary-600 shadow-lg hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Enviar mensaje</span>
                  </>
                )}
              </button>
            </form>

            {submitStatus === 'success' && (
              <div className="mt-6 p-4 bg-green-100 border border-green-300 rounded-lg">
                <p className="text-green-800 font-inter">
                  ¡Gracias! Tu mensaje ha sido enviado exitosamente. Te responderemos pronto.
                </p>
              </div>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-quicksand font-bold text-3xl text-majo-ink mb-8">
                Ponte en contacto
              </h2>
              <p className="text-majo-ink/80 font-inter leading-relaxed mb-8">
                ¡Nos encantaría saber de ti! Ya sea que tengas una pregunta sobre nuestros productos, 
                necesites ayuda con un pedido, o solo quieras saludar, estamos aquí para ayudar.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-majo-accent/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <info.icon size={24} className="text-majo-primary" />
                  </div>
                  <div>
                    <h3 className="font-quicksand font-semibold text-majo-ink mb-1">
                      {info.title}
                    </h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-majo-ink/80 font-inter hover:text-majo-primary transition-colors"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-majo-ink/80 font-inter">
                        {info.content}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Store Info */}
            <div className="mt-12">
              <StoreInfo />
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="font-quicksand font-bold text-3xl text-majo-ink mb-8 text-center">
            Preguntas frecuentes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-majo-accent/20">
              <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-3">
                ¿Cuánto tiempo toma el envío?
              </h3>
              <p className="text-majo-ink/80 font-inter">
                El envío estándar toma 3-5 días hábiles. El envío express (1-2 días hábiles) está disponible por una tarifa adicional.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-majo-accent/20">
              <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-3">
                ¿Cuál es su política de devoluciones?
              </h3>
              <p className="text-majo-ink/80 font-inter">
                Ofrecemos una política de devolución de 30 días para artículos sin usar en empaque original. El envío de devolución es gratuito para clientes en Bolivia.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-majo-accent/20">
              <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-3">
                ¿Sus productos son originales?
              </h3>
              <p className="text-majo-ink/80 font-inter">
                ¡Sí! Todos nuestros productos son 100% originales importados directamente desde Estados Unidos, garantizando autenticidad y calidad.
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-majo-accent/20">
              <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-3">
                ¿Envían a todo Bolivia?
              </h3>
              <p className="text-majo-ink/80 font-inter">
                Sí, enviamos a todo Bolivia. Las tarifas de envío y tiempos de entrega varían según la ubicación.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

