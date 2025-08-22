'use client'

import { useCartStore } from '@/lib/cart-store'
import { X, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { formatPrice } from '@/lib/money'

export default function MiniCart() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, getTotalPrice } = useCartStore()

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 z-40"
        onClick={toggleCart}
      />
      
      {/* Cart Popover */}
      <div className="fixed top-20 right-4 lg:right-8 w-80 max-h-96 bg-white rounded-2xl shadow-xl border border-majo-accent/20 z-50 overflow-hidden">
        <div className="p-4 border-b border-majo-accent/20">
          <div className="flex items-center justify-between">
            <h3 className="font-quicksand font-semibold text-majo-ink">Carrito</h3>
            <button
              onClick={toggleCart}
              className="p-1 text-majo-ink/60 hover:text-majo-primary transition-colors"
              aria-label="Cerrar carrito"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="max-h-64 overflow-y-auto">
          {items.length === 0 ? (
            <div className="p-8 text-center">
              <ShoppingBag size={48} className="mx-auto text-majo-accent mb-4" />
              <p className="text-majo-ink/60 font-inter">Tu carrito está vacío</p>
            </div>
          ) : (
            <div className="p-4 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center space-x-3 p-3 bg-majo-bg/50 rounded-lg">
                  <div className="w-12 h-12 bg-white rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-inter font-medium text-majo-ink text-sm truncate">
                      {item.name}
                    </h4>
                    <p className="text-majo-primary font-medium text-sm">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <select
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      className="w-12 h-8 text-xs border border-majo-accent/30 rounded bg-white text-majo-ink focus:outline-none focus:ring-1 focus:ring-majo-primary"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-majo-ink/40 hover:text-majo-primary transition-colors"
                      aria-label="Quitar artículo"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-majo-accent/20 bg-majo-bg/30">
            <div className="flex justify-between items-center mb-4">
              <span className="font-inter font-medium text-majo-ink">Total:</span>
              <span className="font-quicksand font-semibold text-majo-primary text-lg">
                {formatPrice(getTotalPrice())}
              </span>
            </div>
            <Link
              href="/cart"
              className="w-full bg-majo-primary text-white py-2 px-4 rounded-full font-inter font-medium hover:bg-majo-primary-600 transition-colors text-center block"
              onClick={toggleCart}
            >
              Ver Carrito
            </Link>
          </div>
        )}
      </div>
    </>
  )
}

