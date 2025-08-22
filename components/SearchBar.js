'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/products?query=${encodeURIComponent(query.trim())}`)
      setQuery('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar productos..."
          className="w-full pl-10 pr-4 py-2 bg-white border border-majo-accent/30 rounded-full text-majo-ink placeholder-majo-ink/60 focus:outline-none focus:ring-2 focus:ring-majo-primary/20 focus:border-majo-primary transition-all"
          aria-label="Buscar productos"
        />
        <Search 
          size={20} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-majo-ink/60" 
        />
      </div>
      <button
        type="submit"
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-majo-primary text-white px-3 py-1 rounded-full text-sm font-medium hover:bg-majo-primary-600 transition-colors"
        aria-label="Buscar"
      >
        Buscar
      </button>
    </form>
  )
}

