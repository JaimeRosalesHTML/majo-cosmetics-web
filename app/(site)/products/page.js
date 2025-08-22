'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Filter, Grid, List } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import CategoryPills from '@/components/CategoryPills'
import { products, searchProducts, getProductsBySubcategory } from '@/lib/products'

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('query')
  const subcategory = searchParams.get('subcat')
  const [filteredProducts, setFilteredProducts] = useState([])
  const [viewMode, setViewMode] = useState('grid')
  const [priceRange, setPriceRange] = useState([0, 100])
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    let results = products

    // Apply search filter
    if (query) {
      results = searchProducts(query)
    }

    // Apply subcategory filter
    if (subcategory) {
      results = getProductsBySubcategory(subcategory)
    }

    // Apply price filter
    results = results.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    setFilteredProducts(results)
  }, [query, subcategory, priceRange])

  return (
    <div className="min-h-screen bg-majo-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-quicksand font-bold text-3xl lg:text-4xl text-majo-ink mb-4">
            {query ? `Resultados de búsqueda para "${query}"` : subcategory ? subcategory : 'Todos los productos'}
          </h1>
          <p className="text-majo-ink/60 font-inter">
            {filteredProducts.length} productos encontrados
          </p>
        </div>

        {/* Filters and View Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-majo-accent/30 hover:bg-majo-accent/30 transition-colors"
            >
              <Filter size={20} />
              <span className="font-inter font-medium text-majo-ink">Filtros</span>
            </button>
            
            <div className="flex items-center space-x-2 bg-white rounded-full border border-majo-accent/30 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-majo-primary text-white' 
                    : 'text-majo-ink hover:bg-majo-accent/30'
                }`}
                aria-label="Vista de cuadrícula"
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-full transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-majo-primary text-white' 
                    : 'text-majo-ink hover:bg-majo-accent/30'
                }`}
                aria-label="Vista de lista"
              >
                <List size={20} />
              </button>
            </div>
          </div>

          <CategoryPills />
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-majo-accent/20">
            <h3 className="font-quicksand font-semibold text-majo-ink text-lg mb-4">
              Filtros
            </h3>
            
            <div className="space-y-6">
              {/* Price Range */}
              <div>
                <label className="font-inter font-medium text-majo-ink mb-2 block">
                  Rango de precio: Bs {priceRange[0]} - Bs {priceRange[1]}
                </label>
                <div className="flex items-center space-x-4">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setPriceRange([0, 100])
                  setShowFilters(false)
                }}
                className="text-majo-primary font-inter font-medium hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-majo-ink/60 font-inter text-lg">
                No se encontraron productos que coincidan con tus criterios.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
