import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

export default function Breadcrumbs({ items }) {
  return (
    <nav className="flex items-center space-x-2 text-sm font-inter mb-6">
      <Link 
        href="/" 
        className="flex items-center text-majo-ink/60 hover:text-majo-primary transition-colors"
      >
        <Home size={16} />
      </Link>
      
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRight size={16} className="text-majo-ink/40" />
          {index === items.length - 1 ? (
            <span className="text-majo-ink font-medium">{item.label}</span>
          ) : (
            <Link 
              href={item.href}
              className="text-majo-ink/60 hover:text-majo-primary transition-colors"
            >
              {item.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  )
}

