import { Mail, Phone } from 'lucide-react'
import { Button } from '../../../shared/components/ui/Button'

export const Contact = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-truemark-navy rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Sidebar */}
          <div className="lg:w-1/3 p-12 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-black mb-6">Get in touch</h2>
              <p className="text-white/60 mb-12">
                Have questions about TrueMark? Our team is here to help you find the perfect solution for your business.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase font-bold tracking-widest">Email us</p>
                    <p className="font-medium">support@truemark.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-white/50 uppercase font-bold tracking-widest">Call us</p>
                    <p className="font-medium">+1 (555) 000-0000</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-12 border-t border-white/10 text-sm text-white/40">
              © 2026 TrueMark Inc. All rights reserved.
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3 bg-white p-12">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-truemark-blue focus:ring-1 focus:ring-truemark-blue outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-truemark-blue focus:ring-1 focus:ring-truemark-blue outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-truemark-navy">Work Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-truemark-blue focus:ring-1 focus:ring-truemark-blue outline-none transition-all"
                  placeholder="john@company.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-truemark-navy">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-truemark-blue focus:ring-1 focus:ring-truemark-blue outline-none transition-all resize-none"
                  placeholder="Tell us about your needs..."
                />
              </div>
              <Button variant="primary" className="w-full md:w-auto">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
