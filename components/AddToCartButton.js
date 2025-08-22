'use client'

import { useState } from 'react'
import { ShoppingCart, Minus, Plus } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'

export default function AddToCartButton({ product }) {
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)
  const { addItem } = useCartStore()

  const handleAddToCart = () => {
    if (product.stock === 0) return
    
    setIsAdding(true)
    addItem(product, quantity)
    
    // Reset quantity and show feedback
    setTimeout(() => {
      setQuantity(1)
      setIsAdding(false)
    }, 1000)
  }

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= Math.min(product.stock, 10)) {
      setQuantity(newQuantity)
    }
  }

  if (product.stock === 0) {
    return (
      <button
        disabled
        className="w-full bg-gray-300 text-gray-500 py-3 px-6 rounded-full font-inter font-medium cursor-not-allowed"
      >
        Agotado
      </button>
    )
  }

  return (
    <div className="space-y-4">
      {/* Quantity Selector */}
      <div className="flex items-center space-x-4">
        <span className="font-inter font-medium text-majo-ink">Cantidad:</span>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
            className="w-8 h-8 rounded-full border border-majo-accent/30 flex items-center justify-center text-majo-ink hover:bg-majo-accent/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Disminuir cantidad"
          >
            <Minus size={16} />
          </button>
          <span className="w-12 text-center font-inter font-medium text-majo-ink">
            {quantity}
          </span>
          <button
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= Math.min(product.stock, 10)}
            className="w-8 h-8 rounded-full border border-majo-accent/30 flex items-center justify-center text-majo-ink hover:bg-majo-accent/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            aria-label="Aumentar cantidad"
          >
            <Plus size={16} />
          </button>
        </div>
        <span className="text-sm text-majo-ink/60 font-inter">
          {product.stock} disponibles
        </span>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={isAdding}
        className={`w-full py-3 px-6 rounded-full font-inter font-medium transition-all flex items-center justify-center space-x-2 ${
          isAdding
            ? 'bg-green-500 text-white'
            : 'bg-majo-primary text-white hover:bg-majo-primary-600 shadow-lg hover:shadow-xl'
        }`}
      >
        {isAdding ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>¡Agregado al carrito!</span>
          </>
        ) : (
          <>
            <ShoppingCart size={20} />
            <span>Agregar al carrito</span>
          </>
        )}
      </button>

      {/* Stock warning */}
      {product.stock < 10 && (
        <p className="text-orange-600 text-sm font-inter">
          ⚠️ Solo {product.stock} disponibles en stock
        </p>
      )}
    </div>
  )
}

