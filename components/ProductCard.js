'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import { formatPrice } from '@/lib/money'

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false)
  const { addItem } = useCartStore()

  const handleAddToCart = (e) => {
    e.preventDefault()
    if (product.inStock) {
      addItem(product, 1)
    }
  }

  return (
    <Link 
      href={`/products/${product.slug}`}
      className="group block bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1">
          {product.isNew && (
            <span className="bg-majo-primary text-white text-xs font-medium px-2 py-1 rounded-full">
              Nuevo
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-majo-accent text-majo-ink text-xs font-medium px-2 py-1 rounded-full">
              Más vendido
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className={`absolute top-3 right-3 flex flex-col space-y-2 transition-all duration-300 ${
          isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
        }`}>
          {product.inStock ? (
            <button
              onClick={handleAddToCart}
              className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-majo-primary hover:bg-majo-primary hover:text-white transition-colors"
              aria-label="Agregar al carrito"
            >
              <ShoppingCart size={18} />
            </button>
          ) : (
            <button
              disabled
              className="w-10 h-10 bg-gray-300 rounded-full shadow-lg flex items-center justify-center text-gray-500 cursor-not-allowed"
              aria-label="Producto no disponible"
            >
              <ShoppingCart size={18} />
            </button>
          )}
          <button
            className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-majo-ink/60 hover:text-majo-primary transition-colors"
            aria-label="Agregar a favoritos"
          >
            <Heart size={18} />
          </button>
        </div>

        {/* Stock indicator */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <span className="bg-red-500 text-white text-sm font-medium px-3 py-1 rounded-full">
              Agotado
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-majo-ink/60 font-inter">
            {product.subcategory}
          </span>
          <div className="flex items-center space-x-1">
            <Star size={14} className="text-yellow-400 fill-current" />
            <span className="text-sm text-majo-ink/80 font-inter">
              {product.rating}
            </span>
          </div>
        </div>

        <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-2 line-clamp-2">
          {product.name}
        </h3>

        <p className="text-majo-ink/60 font-inter text-sm mb-3 line-clamp-2">
          {product.shortDesc}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-quicksand font-bold text-majo-primary text-lg">
              {formatPrice(product.price)}
            </span>
          </div>
          
          <span className="text-xs text-majo-ink/60 font-inter">
            {product.reviews} reseñas
          </span>
        </div>

        {/* Add to Cart Button */}
        <div className="mt-4">
          {product.inStock ? (
            <button
              onClick={handleAddToCart}
              className="w-full bg-majo-primary text-white py-2 px-4 rounded-full font-inter font-medium hover:bg-majo-primary-600 transition-colors flex items-center justify-center space-x-2"
            >
              <ShoppingCart size={16} />
              <span>Agregar al carrito</span>
            </button>
          ) : (
            <button
              disabled
              className="w-full bg-gray-300 text-gray-500 py-2 px-4 rounded-full font-inter font-medium cursor-not-allowed"
            >
              Próximamente
            </button>
          )}
        </div>
      </div>
    </Link>
  )
}

