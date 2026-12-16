import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { PromoBanner } from '@/components/promo-banner'

export default function HeroLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <PromoBanner />
      <div className="relative">
        <Navbar
          hero={true}
          dark={true}
        />
        {children}
      </div>
      <Footer />
    </>
  )
}
