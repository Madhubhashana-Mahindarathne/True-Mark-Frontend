import { CheckCircle2 } from 'lucide-react'

const features = [
  'Real-time document tracking',
  'Comprehensive audit logs',
  'Multi-factor authentication',
  'Automated reminder system',
]

export const ProductDeepDive = () => {
  return (
    <section className="py-24 bg-truemark-navy text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-2xl border border-white/10 shadow-2xl overflow-hidden bg-white/5 backdrop-blur-sm p-4">
              <img 
                src="/src/assets/hero-mockup.png" 
                alt="App Dashboard" 
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-truemark-blue/20 rounded-full blur-[120px] -z-10" />
          </div>

          <div className="space-y-8">
            <h2 className="text-4xl font-bold leading-tight">
              Control every step of your <span className="text-truemark-blue">signing process</span>
            </h2>
            <p className="text-white/60 text-lg">
              Manage complex workflows with ease. TrueMark provides the visibility and security controls you need to keep your organization moving forward.
            </p>

            <div className="grid gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="text-truemark-gold" size={24} />
                  <span className="font-semibold">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <button className="px-8 py-4 bg-truemark-blue rounded-full font-bold hover:bg-truemark-blue-dark transition-all">
                Learn more about workflows
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
