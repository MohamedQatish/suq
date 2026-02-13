import Hero from '@/components/sections/Hero'
import CategoryCards from '@/components/sections/CategoryCards'
import FeaturedServices from '@/components/sections/FeaturedServices'
import HowItWorks from '@/components/sections/HowItWorks'
import StatsSection from '@/components/sections/StatsSection'
import Testimonials from '@/components/sections/Testimonials'
import CTA from '@/components/sections/CTA'
import { getAllServices } from '@/lib/utils/services'

export default async function HomePage() {
  const services = await getAllServices()
  
  return (
    <>
      <Hero />
      <CategoryCards />
      <FeaturedServices services={services} />
      <HowItWorks />
      <StatsSection />
      <Testimonials />
      <CTA />
    </>
  )
}