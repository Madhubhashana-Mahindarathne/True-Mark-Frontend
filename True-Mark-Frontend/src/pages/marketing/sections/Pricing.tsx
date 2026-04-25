import { Check } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button'

const plans = [
  {
    name: 'Starter',
    price: '$0',
    description: 'Perfect for individuals and small projects.',
    features: ['Single user', 'Up to 5 docs/mo', 'Email support', 'Basic templates'],
    buttonText: 'Get Started',
    variant: 'outline' as const,
  },
  {
    name: 'Professional',
    price: '$20',
    description: 'Ideal for growing teams and businesses.',
    features: ['Unlimited users', 'Unlimited docs', 'Priority support', 'Custom branding', 'API access'],
    buttonText: 'Try for Free',
    variant: 'gold' as const,
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Advanced features for large organizations.',
    features: ['Everything in Prof', 'SSO & SAML', 'Dedicated support', 'Compliance tools', 'SLA guarantees'],
    buttonText: 'Contact Sales',
    variant: 'primary' as const,
  },
]

export const Pricing = () => {
  return (
    <section className="py-24 bg-truemark-navy text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">
            Plans for Every Scale
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Choose the perfect plan for your document management needs. All plans include 256-bit encryption.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={`p-10 rounded-2xl flex flex-col relative transition-all duration-300 bg-white/5 border text-white ${
                plan.popular 
                ? 'border-truemark-gold shadow-2xl scale-105 z-10' 
                : 'border-truemark-blue/50 shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-truemark-gold text-truemark-navy text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2 text-white">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-white/50 font-medium">/mo</span>}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/60">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-white/70">
                    <Check size={18} className="text-truemark-blue shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button variant={plan.variant} className="w-full">
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
