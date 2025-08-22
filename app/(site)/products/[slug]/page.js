'use client'

import { useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Star, Heart, Share2 } from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import AddToCartButton from '@/components/AddToCartButton'
import ProductGrid from '@/components/ProductGrid'
import { getProductBySlug, getRelatedProducts } from '@/lib/products'
import { formatPrice } from '@/lib/money'

export default function ProductDetailPage({ params }) {
  const product = getProductBySlug(params.slug)
  const [activeTab, setActiveTab] = useState('description')
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedProducts(product)

  const tabs = [
    { id: 'description', label: 'Descripción' },
    { id: 'ingredients', label: 'Ingredientes' },
    { id: 'howToUse', label: 'Modo de uso' }
  ]

  const breadcrumbItems = [
    { label: 'Productos', href: '/products' },
    { label: product.category, href: `/products?cat=${encodeURIComponent(product.category)}` },
    { label: product.name, href: '#' }
  ]

  return (
    <div className="min-h-screen bg-majo-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={product.image}
                alt={product.name}
                width={600}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Badges */}
            <div className="flex items-center space-x-2">
              {product.isNew && (
                <span className="bg-majo-primary text-white text-xs font-medium px-3 py-1 rounded-full">
                  Nuevo
                </span>
              )}
              {product.isBestSeller && (
                <span className="bg-majo-accent text-majo-ink text-xs font-medium px-3 py-1 rounded-full">
                  Más vendido
                </span>
              )}
            </div>

            {/* Title and Category */}
            <div>
              <span className="text-majo-ink/60 font-inter text-sm">
                {product.category}
              </span>
              <h1 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mt-1">
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-majo-ink/80 font-inter text-sm">
                {product.rating} ({product.reviews} reseñas)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-3">
              <span className="font-quicksand font-bold text-3xl text-majo-primary">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-majo-ink/40 line-through text-lg">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-majo-ink/80 font-inter leading-relaxed">
              {product.description}
            </p>

            {/* Stock Status */}
            <div className="flex items-center space-x-4">
              <span className={`text-sm font-inter ${
                product.stock > 10 ? 'text-green-600' : 
                product.stock > 0 ? 'text-orange-600' : 'text-red-600'
              }`}>
                {product.stock > 10 ? 'En stock' : 
                 product.stock > 0 ? `Solo ${product.stock} disponibles` : 'Agotado'}
              </span>
            </div>

            {/* Add to Cart */}
            <AddToCartButton product={product} />

            {/* Actions */}
            <div className="flex items-center space-x-4 pt-4 border-t border-majo-accent/20">
              <button className="flex items-center space-x-2 text-majo-ink/60 hover:text-majo-primary transition-colors">
                <Heart size={20} />
                <span className="font-inter text-sm">Agregar a favoritos</span>
              </button>
              <button className="flex items-center space-x-2 text-majo-ink/60 hover:text-majo-primary transition-colors">
                <Share2 size={20} />
                <span className="font-inter text-sm">Compartir</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-majo-accent/20 mb-16">
          {/* Tab Navigation */}
          <div className="flex space-x-8 border-b border-majo-accent/20 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 font-inter font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-majo-primary border-b-2 border-majo-primary'
                    : 'text-majo-ink/60 hover:text-majo-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[200px]">
            {activeTab === 'description' && (
              <div className="text-majo-ink/80 font-inter leading-relaxed">
                <p>{product.description}</p>
                <p className="mt-4">
                  Nuestros productos están cuidadosamente formulados con los mejores ingredientes para brindarte los mejores resultados posibles. 
                  Cada producto se somete a pruebas rigurosas para garantizar calidad y efectividad.
                </p>
              </div>
            )}
            
            {activeTab === 'ingredients' && (
              <div className="text-majo-ink/80 font-inter leading-relaxed">
                <p className="font-medium text-majo-ink mb-2">Ingredientes principales:</p>
                <p>{product.ingredients}</p>
                <p className="mt-4 text-sm">
                  Todos los ingredientes son cuidadosamente seleccionados por su eficacia y seguridad. 
                  Priorizamos ingredientes naturales y amigables con la piel en todas nuestras formulaciones.
                </p>
              </div>
            )}
            
            {activeTab === 'howToUse' && (
              <div className="text-majo-ink/80 font-inter leading-relaxed">
                <p className="font-medium text-majo-ink mb-2">Modo de uso:</p>
                <p>{product.howToUse}</p>
                <p className="mt-4 text-sm">
                  Para mejores resultados, sigue las instrucciones de uso recomendadas. 
                  Siempre realiza una prueba de parche antes del primer uso, especialmente si tienes piel sensible.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="font-quicksand font-bold text-2xl lg:text-3xl text-majo-ink mb-8">
              También te puede interesar
            </h2>
            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </div>
    </div>
  )
}

