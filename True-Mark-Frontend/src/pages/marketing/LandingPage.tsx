import { Navbar } from '../../shared/components/navigation/Navbar'
import { Footer } from '../../shared/components/navigation/Footer'
import { Hero } from './sections/Hero'
import { TrustedBy } from './sections/TrustedBy'
import { FeatureCards } from './sections/FeatureCards'
import { ProductDeepDive } from './sections/ProductDeepDive'
import { FeaturesGrid } from './sections/FeaturesGrid'
import { Pricing } from './sections/Pricing'
import { FAQ } from './sections/FAQ'
import { Contact } from './sections/Contact'

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white selection:bg-truemark-blue/20 selection:text-truemark-blue">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <FeatureCards />
        <ProductDeepDive />
        <FeaturesGrid />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
