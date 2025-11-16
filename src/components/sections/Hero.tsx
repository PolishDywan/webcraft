import React from 'react'
import { Button } from '@/components/ui/Button'

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary-container via-surface to-secondary-container">
      <div className="container mx-auto px-4 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="display-large text-on-surface mb-6 animate-fade-in">
            Tworzymy przyszłość Twojej obecności w sieci
          </h1>

          {/* Subheading */}
          <p className="headline-small text-on-surface-variant mb-12 max-w-2xl mx-auto">
            Nowoczesne strony internetowe, sklepy e-commerce i aplikacje webowe,
            które przyciągają klientów i zwiększają sprzedaż.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="filled"
              className="w-full sm:w-auto"
              onClick={() => window.location.href = '#contact'}
            >
              Rozpocznij projekt
            </Button>
            <Button
              variant="outlined"
              className="w-full sm:w-auto"
              onClick={() => window.location.href = '#services'}
            >
              Zobacz nasze usługi
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="headline-large text-primary font-bold mb-2">150+</div>
              <div className="body-large text-on-surface-variant">Zrealizowanych projektów</div>
            </div>
            <div className="text-center">
              <div className="headline-large text-primary font-bold mb-2">98%</div>
              <div className="body-large text-on-surface-variant">Zadowolonych klientów</div>
            </div>
            <div className="text-center">
              <div className="headline-large text-primary font-bold mb-2">10+</div>
              <div className="body-large text-on-surface-variant">Lat doświadczenia</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />
    </section>
  )
}
