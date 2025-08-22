import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: "Majo Cosmetics",
  description: "Importadora de maquillaje desde USA a Bolivia.",
  icons: {
    icon: "/brand/majo-icon.png.jpg",
    apple: "/brand/majo-icon.png.jpg",
    shortcut: "/brand/majo-icon.png.jpg"
  }
};

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen bg-majo-bg">
      <Navbar />
      <main className="pt-16 lg:pt-20">
        {children}
      </main>
      <Footer />
    </div>
  )
}

