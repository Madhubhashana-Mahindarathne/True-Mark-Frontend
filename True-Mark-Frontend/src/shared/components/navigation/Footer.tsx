import { Link } from 'react-router-dom'

export const Footer = () => {
  const sections = [
    {
      title: 'Product',
      links: ['Features', 'Integrations', 'API Docs', 'Pricing'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Trust Center', 'Careers', 'Contact'],
    },
  ]

  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
          <div className="md:col-span-2 lg:col-span-2">
            <Link to="/" className="text-2xl font-black tracking-tighter text-truemark-navy mb-6 block">
              TRUEMARK
            </Link>
            <p className="text-truemark-navy/60 leading-relaxed max-w-sm mb-8">
              TrueMark is the world's leading digital signature platform for modern enterprise, providing legally binding signatures with unmatched security and flexibility.
            </p>
          </div>

          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="font-black text-truemark-navy uppercase tracking-widest text-sm mb-8">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-truemark-navy/60 hover:text-truemark-blue transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-black text-truemark-navy uppercase tracking-widest text-sm mb-8">
              Connect
            </h4>
            <div className="flex gap-4 text-truemark-navy/60 text-sm">
              Follow us on social media for updates.
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-100 gap-6">
          <p className="text-sm text-truemark-navy/40 font-medium">
            © 2026 TrueMark. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-sm text-truemark-navy/40 hover:text-truemark-blue transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-truemark-navy/40 hover:text-truemark-blue transition-colors">Terms of Service</a>
            <a href="#" className="text-sm text-truemark-navy/40 hover:text-truemark-blue transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
