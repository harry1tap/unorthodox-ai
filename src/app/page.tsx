import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { CaseStudies } from '@/components/sections/CaseStudies'
import { Contact } from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <CaseStudies />
      <Contact />
    </>
  )
}
