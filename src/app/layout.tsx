'use client'

import { Cairo } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BottomNav from '@/components/layout/BottomNav'
import ParticleBackground from '@/components/3d/ParticleBackground'
import Lenis from '@studio-freight/lenis'
import { useEffect, useState } from 'react'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth > 768)
    }
    checkScreen()
    window.addEventListener('resize', checkScreen)

    // تفعيل Lenis فقط على سطح المكتب
    if (window.innerWidth > 768) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })

      const raf = (time: number) => {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }
      requestAnimationFrame(raf)

      return () => {
        lenis.destroy()
        window.removeEventListener('resize', checkScreen)
      }
    }
  }, [])

  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-sans antialiased overflow-x-hidden">
        {isDesktop && <ParticleBackground />}
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  )
}