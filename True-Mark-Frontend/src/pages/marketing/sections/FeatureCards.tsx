import { User, FileText, Zap } from 'lucide-react'

const features = [
  {
    title: 'Original',
    description: 'Advanced authentication for every document, ensuring legal validity and trust.',
    icon: User,
  },
  {
    title: 'Simple',
    description: 'Intuitive interface designed for seamless signing and document management.',
    icon: FileText,
  },
  {
    title: 'Infinite',
    description: 'Scale your operations without limits. Built to handle enterprise-level volume.',
    icon: Zap,
  },
]

export const FeatureCards = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-truemark-navy mb-4">Engineered for Simplicity</h2>
          <p className="text-truemark-navy/60">Built for speed, scale and security.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature) => (
            <div key={feature.title} className="text-center group">
              <div className="w-16 h-16 rounded-full bg-truemark-blue/5 flex items-center justify-center text-truemark-blue mx-auto mb-6 group-hover:bg-truemark-blue group-hover:text-white transition-all duration-300">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-truemark-navy mb-3">{feature.title}</h3>
              <p className="text-truemark-navy/60 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
