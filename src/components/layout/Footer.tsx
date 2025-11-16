import React from 'react'

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { label: 'Strony WWW', href: '#services' },
      { label: 'E-commerce', href: '#services' },
      { label: 'SEO & Marketing', href: '#services' },
      { label: 'Aplikacje Web', href: '#services' },
    ],
    company: [
      { label: 'O nas', href: '#about' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Kariera', href: '#career' },
      { label: 'Blog', href: '#blog' },
    ],
    legal: [
      { label: 'Polityka prywatności', href: '#privacy' },
      { label: 'Regulamin', href: '#terms' },
      { label: 'RODO', href: '#gdpr' },
      { label: 'Cookies', href: '#cookies' },
    ],
  }

  const socialLinks = [
    { icon: '📘', label: 'Facebook', href: '#' },
    { icon: '📸', label: 'Instagram', href: '#' },
    { icon: '💼', label: 'LinkedIn', href: '#' },
    { icon: '🐦', label: 'Twitter', href: '#' },
  ]

  return (
    <footer className="bg-surface-variant border-t border-outline">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="title-large text-on-primary font-bold">W</span>
              </div>
              <span className="title-large text-on-surface font-semibold">
                WebCraft
              </span>
            </div>
            <p className="body-large text-on-surface-variant mb-6 max-w-sm">
              Tworzymy nowoczesne rozwiązania webowe, które pomagają firmom rozwijać się w cyfrowym świecie.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-2xl hover:scale-110 transition-transform"
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="title-medium text-on-surface mb-4">Usługi</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="body-medium text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="title-medium text-on-surface mb-4">Firma</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="body-medium text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="title-medium text-on-surface mb-4">Prawne</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="body-medium text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-outline pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="body-medium text-on-surface-variant text-center md:text-left">
              © {currentYear} WebCraft. Wszystkie prawa zastrzeżone.
            </p>
            <p className="body-medium text-on-surface-variant text-center md:text-right">
              Stworzone z ❤️ w Polsce
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
