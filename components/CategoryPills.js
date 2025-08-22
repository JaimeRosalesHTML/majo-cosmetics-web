'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { subcategories } from '@/lib/products'

export default function CategoryPills() {
  const searchParams = useSearchParams()
  const currentSubcategory = searchParams.get('subcat')

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <Link
        href="/products"
        className={`px-4 py-2 rounded-full font-inter font-medium transition-all ${
          !currentSubcategory
            ? 'bg-majo-primary text-white shadow-md'
            : 'bg-white text-majo-ink hover:bg-majo-accent/30 border border-majo-accent/30'
        }`}
      >
        Todos
      </Link>
      
      {subcategories.map((subcategory) => (
        <Link
          key={subcategory}
          href={`/products?subcat=${encodeURIComponent(subcategory)}`}
          className={`px-4 py-2 rounded-full font-inter font-medium transition-all ${
            currentSubcategory === subcategory
              ? 'bg-majo-primary text-white shadow-md'
              : 'bg-white text-majo-ink hover:bg-majo-accent/30 border border-majo-accent/30'
          }`}
        >
          {subcategory}
        </Link>
      ))}
    </div>
  )
}

