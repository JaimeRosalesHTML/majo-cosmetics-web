'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, Menu, X, Search } from 'lucide-react'
import { useCartStore } from '@/lib/cart-store'
import SearchBar from './SearchBar'
import MiniCart from './MiniCart'

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { toggleCart, getTotalItems } = useCartStore()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-lg border-b border-majo-accent/20' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image 
              src="/brand/majo-icon.png.jpg" 
              alt="Majo Cosmetics" 
              width={32} 
              height={32} 
              className="rounded-full"
            />
            <span className="text-majo-ink font-quicksand font-bold text-xl lg:text-2xl">
              Majo Cosmetics
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-majo-ink hover:text-majo-primary font-inter font-medium transition-colors"
            >
              Inicio
            </Link>
            <Link 
              href="/products" 
              className="text-majo-ink hover:text-majo-primary font-inter font-medium transition-colors"
            >
              Tienda
            </Link>
            <Link 
              href="/about" 
              className="text-majo-ink hover:text-majo-primary font-inter font-medium transition-colors"
            >
              Nosotros
            </Link>
            <Link 
              href="/contact" 
              className="text-majo-ink hover:text-majo-primary font-inter font-medium transition-colors"
            >
              Contacto
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:block flex-1 max-w-md mx-8">
            <SearchBar />
          </div>

          {/* Cart Button */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleCart}
              className="relative p-2 text-majo-ink hover:text-majo-primary transition-colors"
              aria-label="Carrito de compras"
            >
              <ShoppingCart size={24} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-majo-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {getTotalItems()}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-majo-ink hover:text-majo-primary transition-colors"
              aria-label="Alternar menú móvil"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden pb-4">
          <SearchBar />
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-majo-accent/20">
          <div className="px-4 py-6 space-y-4">
            <Link 
              href="/" 
              className="block text-majo-ink hover:text-majo-primary font-inter font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link 
              href="/products" 
              className="block text-majo-ink hover:text-majo-primary font-inter font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Tienda
            </Link>
            <Link 
              href="/about" 
              className="block text-majo-ink hover:text-majo-primary font-inter font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Nosotros
            </Link>
            <Link 
              href="/contact" 
              className="block text-majo-ink hover:text-majo-primary font-inter font-medium transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contacto
            </Link>
          </div>
        </div>
      )}

      {/* Mini Cart */}
      <MiniCart />
    </nav>
  )
}

