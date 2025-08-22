'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, ArrowLeft, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { formatPrice } from '@/lib/money'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore()
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const handleCheckout = () => {
    setIsCheckingOut(true)
    // Simulate checkout process
    setTimeout(() => {
      alert('¡La funcionalidad de pago se implementaría aquí!')
      setIsCheckingOut(false)
    }, 2000)
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-majo-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <ShoppingBag size={64} className="mx-auto text-majo-accent mb-6" />
            <h1 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-4">
              Tu carrito está vacío
            </h1>
            <p className="text-majo-ink/60 font-inter text-lg mb-8">
              Parece que aún no has agregado ningún producto a tu carrito.
            </p>
            <Link
              href="/products"
              className="bg-majo-primary text-white px-8 py-4 rounded-full font-inter font-semibold hover:bg-majo-primary-600 transition-colors inline-flex items-center space-x-2"
            >
              <ArrowLeft size={20} />
              <span>Seguir comprando</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const subtotal = getTotalPrice()
  const shipping = subtotal > 50 ? 0 : 5.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-majo-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center space-x-2 mb-8">
          <Link
            href="/products"
            className="text-majo-ink/60 hover:text-majo-primary transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <h1 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink">
            Carrito de Compras
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-majo-accent/20">
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 bg-majo-bg/50 rounded-lg">
                    <div className="w-20 h-20 bg-white rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-quicksand font-semibold text-majo-ink text-lg truncate">
                        {item.name}
                      </h3>
                      <p className="text-majo-primary font-medium">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4">
                      <select
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                        className="w-16 h-10 text-sm border border-majo-accent/30 rounded bg-white text-majo-ink focus:outline-none focus:ring-1 focus:ring-majo-primary"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-majo-ink/40 hover:text-majo-primary transition-colors"
                        aria-label="Quitar artículo"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-majo-accent/20">
              <h2 className="font-quicksand font-semibold text-xl text-majo-ink mb-6">
                Resumen del Pedido
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-majo-ink/60 font-inter">Subtotal:</span>
                  <span className="font-inter font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-majo-ink/60 font-inter">Envío:</span>
                  <span className="font-inter font-medium">
                    {shipping === 0 ? 'Gratis' : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-majo-ink/60 font-inter">Impuestos:</span>
                  <span className="font-inter font-medium">{formatPrice(tax)}</span>
                </div>
                <div className="border-t border-majo-accent/20 pt-4">
                  <div className="flex justify-between">
                    <span className="font-quicksand font-semibold text-lg text-majo-ink">Total:</span>
                    <span className="font-quicksand font-semibold text-lg text-majo-primary">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleCheckout}
                  disabled={isCheckingOut}
                  className="w-full bg-majo-primary text-white py-3 px-6 rounded-full font-inter font-semibold hover:bg-majo-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCheckingOut ? 'Procesando...' : 'Finalizar compra'}
                </button>
                <button
                  onClick={clearCart}
                  className="w-full border border-majo-accent/30 text-majo-ink py-3 px-6 rounded-full font-inter font-medium hover:bg-majo-bg transition-colors"
                >
                  Limpiar carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

