import React, { useState } from 'react'
import { X, Eye, EyeOff, Briefcase } from 'lucide-react'
import { Button } from '../ui/Button'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login')

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-w-5xl w-full max-h-[90vh] relative animate-in zoom-in-95 duration-300">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-gray-400 hover:text-gray-600 bg-white/80 rounded-full backdrop-blur-sm transition-colors"
        >
          <X size={24} />
        </button>

        {/* Left Side - Blue Brand Section */}
        <div className="lg:w-[40%] bg-truemark-navy p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Briefcase size={24} className="text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">TrueMark Flow</span>
            </div>

            <h2 className="text-4xl font-bold leading-tight mb-6">
              Streamlining Your Business Operations
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Effortless Quoting, Seamless Invoicing, and Real-Time Tracking all in one place. Manage your business flow with precision and ease.
            </p>
          </div>

          <div className="relative z-10 mt-auto">
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src="/assets/images/auth-bg.jpg" 
                alt="Business Team" 
                className="w-full h-auto object-cover opacity-90"
              />
            </div>
          </div>

          {/* Decorative background circle */}
          <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-truemark-blue/20 rounded-full blur-[100px]" />
        </div>

        {/* Right Side - Form Section */}
        <div className="lg:w-[60%] p-10 lg:p-16 flex flex-col">
          {/* Tabs */}
          <div className="flex gap-8 border-b border-gray-100 mb-12">
            {[
              { id: 'login', label: 'Login' },
              { id: 'register', label: 'Register' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-4 text-sm font-bold transition-all relative ${
                  activeTab === tab.id ? 'text-truemark-navy' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-truemark-gold rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="flex-grow flex flex-col justify-center">
            {activeTab === 'login' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-3xl font-bold text-truemark-navy mb-2">Welcome Back</h3>
                <p className="text-gray-400 text-sm mb-10">Log in to your business account to continue.</p>

                <form className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-truemark-navy">Email Address</label>
                    <input 
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-truemark-blue focus:ring-4 focus:ring-truemark-blue/5 outline-none transition-all placeholder:text-gray-300"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-bold text-truemark-navy">Password</label>
                      <button type="button" className="text-xs font-bold text-truemark-blue hover:underline">
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <input 
                        type={showPassword ? 'text' : 'password'}
                        className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-truemark-blue focus:ring-4 focus:ring-truemark-blue/5 outline-none transition-all placeholder:text-gray-300"
                        placeholder="Enter your password"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button variant="primary" className="w-full py-4 rounded-xl text-lg shadow-xl shadow-truemark-blue/20">
                      Log In
                    </Button>
                  </div>
                </form>

                <p className="text-center mt-8 text-sm text-gray-400">
                  Don't have an account? <button onClick={() => setActiveTab('register')} className="font-bold text-truemark-blue hover:underline">Register here</button>
                </p>
              </div>
            )}

            {activeTab === 'register' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h3 className="text-3xl font-bold text-truemark-navy mb-2">Create Account</h3>
                <p className="text-gray-400 text-sm mb-10">Join TrueMark to streamline your operations.</p>

                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-truemark-navy">First Name</label>
                      <input 
                        className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-truemark-blue focus:ring-4 focus:ring-truemark-blue/5 outline-none transition-all placeholder:text-gray-300"
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-truemark-navy">Last Name</label>
                      <input 
                        className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-truemark-blue focus:ring-4 focus:ring-truemark-blue/5 outline-none transition-all placeholder:text-gray-300"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-truemark-navy">Work Email</label>
                    <input 
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-truemark-blue focus:ring-4 focus:ring-truemark-blue/5 outline-none transition-all placeholder:text-gray-300"
                      placeholder="john@company.com"
                    />
                  </div>
                  <div className="pt-4">
                    <Button variant="gold" className="w-full py-4 rounded-xl text-lg shadow-xl shadow-truemark-gold/20">
                      Create Account
                    </Button>
                  </div>
                </form>

                <p className="text-center mt-8 text-sm text-gray-400">
                  Already have an account? <button onClick={() => setActiveTab('login')} className="font-bold text-truemark-blue hover:underline">Log in here</button>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
