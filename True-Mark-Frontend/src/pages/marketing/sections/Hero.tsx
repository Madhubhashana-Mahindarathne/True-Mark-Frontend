import { Play } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button'

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-truemark-blue/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-7xl font-bold text-truemark-navy leading-[1.1] mb-6">
              Secure Documents, <span className="text-truemark-blue">Seamless Signatures</span>
            </h1>
            <p className="text-xl text-truemark-navy/70 leading-relaxed mb-8 max-w-xl">
              Experience the fastest and most secure way to sign, manage and automate your document workflows with enterprise-grade protection.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Button variant="gold" size="lg">Get Started Free</Button>
              <Button variant="outline" size="lg" className="gap-2">
                <Play size={20} fill="currentColor" />
                Watch Demo
              </Button>
            </div>
            <p className="text-sm text-truemark-navy/40 font-medium italic">
              Trusted by leading enterprises globally
            </p>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-2xl shadow-2xl shadow-truemark-blue/10 overflow-hidden border border-gray-100">
              <img 
                src="/src/assets/hero-mockup.png" 
                alt="TrueMark App Interface" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-truemark-blue flex items-center justify-center text-white">
                <span className="text-xl font-bold">TM</span>
              </div>
              <div>
                <p className="text-sm font-bold text-truemark-navy leading-tight">Verified & Signed</p>
                <p className="text-xs text-truemark-navy/60">Powered by Truemark</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
