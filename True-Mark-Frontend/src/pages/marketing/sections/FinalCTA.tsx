import { Button } from '../../../shared/components/ui/Button'

export const FinalCTA = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-truemark-purple-dark rounded-[3rem] p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          {/* Decorative background circle */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-truemark-pink/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">
              Ready to choose a better signature solution?
            </h2>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
              Join thousands of businesses that have moved to a more secure, flexible, and cost-effective way of signing documents.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button size="lg">Start 14 Day Free Trial</Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                Contact Sales
              </Button>
            </div>
            <p className="text-sm text-white/40 italic">
              No credit card required. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
