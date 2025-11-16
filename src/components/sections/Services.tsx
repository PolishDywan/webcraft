import React from 'react'
import { Card } from '@/components/ui/Card'

interface Service {
  title: string
  description: string
  icon: string
  features: string[]
}

export const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Strony WWW',
      description: 'Nowoczesne, responsywne strony internetowe dopasowane do Twojej marki.',
      icon: '🌐',
      features: [
        'Responsywny design',
        'Optymalizacja SEO',
        'Szybkie ładowanie',
        'Dostępność WCAG'
      ]
    },
    {
      title: 'E-commerce',
      description: 'Sklepy internetowe, które konwertują odwiedzających w kupujących.',
      icon: '🛒',
      features: [
        'Integracja płatności',
        'Panel administracyjny',
        'Zarządzanie zapasami',
        'Analityka sprzedaży'
      ]
    },
    {
      title: 'SEO & Marketing',
      description: 'Kompleksowa optymalizacja i promocja Twojej witryny w internecie.',
      icon: '📈',
      features: [
        'Audyt SEO',
        'Optymalizacja treści',
        'Link building',
        'Google Analytics'
      ]
    },
    {
      title: 'Aplikacje Web',
      description: 'Zaawansowane aplikacje webowe dostosowane do Twoich potrzeb biznesowych.',
      icon: '⚡',
      features: [
        'React & TypeScript',
        'API integrations',
        'Real-time updates',
        'Cloud deployment'
      ]
    },
    {
      title: 'Branding',
      description: 'Tworzenie spójnej identyfikacji wizualnej dla Twojej marki.',
      icon: '🎨',
      features: [
        'Logo design',
        'Brand guidelines',
        'Paleta kolorów',
        'Typografia'
      ]
    },
    {
      title: 'Wsparcie techniczne',
      description: 'Pełne wsparcie i rozwój Twojej strony po jej uruchomieniu.',
      icon: '🛠️',
      features: [
        'Hosting & domeny',
        'Aktualizacje',
        'Monitoring 24/7',
        'Backup & bezpieczeństwo'
      ]
    }
  ]

  return (
    <section id="services" className="py-20 bg-surface">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="display-medium text-on-surface mb-4">
            Nasze Usługi
          </h2>
          <p className="headline-small text-on-surface-variant max-w-2xl mx-auto">
            Oferujemy kompleksowe rozwiązania webowe dostosowane do Twoich potrzeb
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} variant="elevated" className="hover:scale-105 transition-transform">
              {/* Icon */}
              <div className="text-5xl mb-4">{service.icon}</div>

              {/* Title */}
              <h3 className="headline-small text-on-surface mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="body-large text-on-surface-variant mb-6">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="body-medium text-on-surface-variant flex items-center gap-2">
                    <span className="text-primary">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
