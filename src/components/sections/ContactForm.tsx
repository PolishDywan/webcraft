import React, { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Imię i nazwisko jest wymagane'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email jest wymagany'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Nieprawidłowy format email'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Wiadomość jest wymagana'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    console.log('Form submitted:', formData)
    setIsSuccess(true)
    setIsSubmitting(false)

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' })
      setIsSuccess(false)
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-surface to-primary-container">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="display-medium text-on-surface mb-4">
              Skontaktuj się z nami
            </h2>
            <p className="headline-small text-on-surface-variant">
              Porozmawiajmy o Twoim projekcie. Odpowiadamy w ciągu 24 godzin.
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <Card variant="elevated">
              <h3 className="headline-medium text-on-surface mb-6">
                Informacje kontaktowe
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-2xl">📧</div>
                  <div>
                    <div className="title-medium text-on-surface mb-1">Email</div>
                    <a href="mailto:kontakt@webcraft.com.pl" className="body-large text-primary hover:underline">
                      kontakt@webcraft.com.pl
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-2xl">📱</div>
                  <div>
                    <div className="title-medium text-on-surface mb-1">Telefon</div>
                    <a href="tel:+48123456789" className="body-large text-primary hover:underline">
                      +48 123 456 789
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-2xl">⏰</div>
                  <div>
                    <div className="title-medium text-on-surface mb-1">Godziny pracy</div>
                    <div className="body-large text-on-surface-variant">
                      Pon-Pt: 9:00 - 17:00
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-2xl">📍</div>
                  <div>
                    <div className="title-medium text-on-surface mb-1">Lokalizacja</div>
                    <div className="body-large text-on-surface-variant">
                      Polska, praca zdalna
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Contact Form */}
            <Card variant="elevated">
              {isSuccess ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="headline-medium text-on-surface mb-2">
                    Dziękujemy!
                  </h3>
                  <p className="body-large text-on-surface-variant">
                    Twoja wiadomość została wysłana. Odpowiemy wkrótce!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <Input
                    name="name"
                    label="Imię i nazwisko"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    required
                  />

                  <Input
                    name="email"
                    type="email"
                    label="Email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    required
                  />

                  <Input
                    name="phone"
                    type="tel"
                    label="Telefon (opcjonalnie)"
                    value={formData.phone}
                    onChange={handleChange}
                  />

                  <div className="relative w-full">
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      className="peer w-full px-4 pt-6 pb-2 rounded-md bg-surface border border-outline body-large text-on-surface transition-all duration-200 placeholder:opacity-0 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                      placeholder="Wiadomość"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                    <label
                      htmlFor="message"
                      className="absolute left-4 top-4 body-large text-on-surface-variant transition-all duration-200 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:body-large peer-focus:top-1.5 peer-focus:label-small peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:label-small"
                    >
                      Wiadomość
                    </label>
                    {errors.message && (
                      <p className="mt-1 ml-4 label-small text-error">{errors.message}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    variant="filled"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Wysyłanie...' : 'Wyślij wiadomość'}
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
