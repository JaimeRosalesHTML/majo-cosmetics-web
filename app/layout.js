import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Majo Cosmetics - Importadora de Maquillaje desde USA a Bolivia',
  description: 'Majo Cosmetics es tu importadora de maquillaje y cosméticos desde Estados Unidos hacia Bolivia. Productos originales y de calidad internacional.',
  keywords: 'cosmetics, makeup, beauty, importadora, bolivia, usa, majo cosmetics',
  authors: [{ name: 'Majo Cosmetics' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}

