import { Shield, Lock, FileCheck, ShieldCheck } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button'

const features = [
  {
    title: 'SOC 2 Type II',
    description: 'Certified security controls for data protection.',
    icon: Shield,
  },
  {
    title: 'GDPR Compliant',
    description: 'Strict adherence to global privacy regulations.',
    icon: Lock,
  },
  {
    title: 'ESIGN & UETA',
    description: 'Legally binding signatures across jurisdictions.',
    icon: FileCheck,
  },
  {
    title: 'ISO 27001',
    description: 'International standard for information security.',
    icon: ShieldCheck,
  },
]

export const FeaturesGrid = () => {
  return (
    <section className="py-24 bg-truemark-bg-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-truemark-navy mb-4">
              Enterprise Grade Security
            </h2>
            <p className="text-lg text-truemark-navy/60">
              TrueMark is built with the highest security standards to ensure your sensitive documents are always protected and legally binding.
            </p>
          </div>
          <Button variant="primary">View Security Whitepaper</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <div key={feature.title} className="p-8 bg-truemark-navy text-white rounded-lg group hover:bg-truemark-blue transition-all duration-300">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
                <feature.icon size={24} />
              </div>
              <h4 className="text-sm font-black uppercase tracking-widest mb-2">{feature.title}</h4>
              <p className="text-white/60 text-xs leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
