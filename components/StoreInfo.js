import { Truck, CreditCard, Clock, Shield } from 'lucide-react'

export default function StoreInfo() {
  const storeFeatures = [
    {
      icon: Truck,
      title: "Envío gratuito",
      description: "Envío gratuito en pedidos superiores a Bs 350"
    },
    {
      icon: CreditCard,
      title: "Pago seguro",
      description: "Procesamiento de pago 100% seguro"
    },
    {
      icon: Clock,
      title: "Entrega rápida",
      description: "Envío el mismo día en pedidos antes de las 2PM"
    },
    {
      icon: Shield,
      title: "Devoluciones 30 días",
      description: "Devoluciones fáciles dentro de 30 días"
    }
  ]

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm border border-majo-accent/20">
      <h3 className="font-quicksand font-semibold text-majo-ink text-xl mb-6">
        Información de la tienda
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {storeFeatures.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-majo-accent/30 rounded-full flex items-center justify-center flex-shrink-0">
              <feature.icon size={20} className="text-majo-primary" />
            </div>
            <div>
              <h4 className="font-quicksand font-semibold text-majo-ink mb-1">
                {feature.title}
              </h4>
              <p className="text-majo-ink/60 font-inter text-sm">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-majo-accent/20">
        <h4 className="font-quicksand font-semibold text-majo-ink mb-4">
          Métodos de pago
        </h4>
        <div className="flex flex-wrap gap-2">
          {['Visa', 'Mastercard', 'American Express', 'PayPal', 'Transferencia bancaria'].map((method) => (
            <span 
              key={method}
              className="px-3 py-1 bg-majo-bg rounded-full text-majo-ink/80 font-inter text-sm"
            >
              {method}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-majo-accent/20">
        <h4 className="font-quicksand font-semibold text-majo-ink mb-4">
          Información de envío
        </h4>
        <div className="space-y-2 text-sm font-inter text-majo-ink/80">
          <p>• Envío estándar: 3-5 días hábiles</p>
          <p>• Envío express: 1-2 días hábiles</p>
          <p>• Envío gratuito en pedidos superiores a Bs 350</p>
          <p>• Envío a todo Bolivia</p>
        </div>
      </div>
    </section>
  )
}

