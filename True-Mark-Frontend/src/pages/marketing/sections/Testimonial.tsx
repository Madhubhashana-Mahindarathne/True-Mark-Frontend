import { Quote } from 'lucide-react'

export const Testimonial = () => {
  return (
    <section className="py-24 bg-truemark-purple-dark text-white relative overflow-hidden">
      {/* Decorative quotes icon */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 pointer-events-none">
        <Quote size={600} />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="w-16 h-16 bg-truemark-pink rounded-2xl flex items-center justify-center mx-auto mb-12 shadow-lg">
          <Quote size={32} fill="currentColor" />
        </div>
        <h3 className="text-3xl lg:text-5xl font-bold leading-tight mb-12">
          "TrueMark has completely transformed our operational efficiency. We've reduced document turnaround time by 85% while saving thousands in licensing fees. It's the most polished signature platform we've ever used."
        </h3>
        
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full border-2 border-truemark-pink p-1">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
              alt="Marcus Thorne" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <p className="text-xl font-bold">Marcus Thorne</p>
            <p className="text-white/60">Chief Technology Officer, Digital Logistics Group</p>
          </div>
        </div>
      </div>
    </section>
  )
}
