import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Loader2 } from 'lucide-react';

interface MastermindInterestFormProps {
  language?: 'en' | 'de';
}

export const MastermindInterestForm = ({ language = 'en' }: MastermindInterestFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const translations = {
    en: {
      title: 'Register Your Interest',
      subtitle: 'Fill out the form below and we\'ll get back to you within 48 hours.',
      name: 'Full Name',
      namePlaceholder: 'John Smith',
      email: 'Email Address',
      emailPlaceholder: 'john@company.com',
      phone: 'Phone Number (Optional)',
      phonePlaceholder: '+41 79 123 45 67',
      message: 'Why are you interested? (Optional)',
      messagePlaceholder: 'Tell us a bit about yourself and what you hope to gain from the Mastermind Group...',
      submit: 'Submit Interest',
      submitting: 'Submitting...',
      successTitle: 'Thank you for your interest!',
      successMessage: 'We\'ve received your application and will get back to you within 48 hours.',
      errorMessage: 'Something went wrong. Please try again or email us directly at office@innovators-serendipity.com',
    },
    de: {
      title: 'Interesse anmelden',
      subtitle: 'Fülle das Formular aus und wir melden uns innerhalb von 48 Stunden bei dir.',
      name: 'Vollständiger Name',
      namePlaceholder: 'Max Mustermann',
      email: 'E-Mail-Adresse',
      emailPlaceholder: 'max@firma.com',
      phone: 'Telefonnummer (Optional)',
      phonePlaceholder: '+41 79 123 45 67',
      message: 'Warum interessierst du dich? (Optional)',
      messagePlaceholder: 'Erzähle uns etwas über dich und was du dir von der Mastermind Group erhoffst...',
      submit: 'Interesse anmelden',
      submitting: 'Wird gesendet...',
      successTitle: 'Vielen Dank für dein Interesse!',
      successMessage: 'Wir haben deine Anmeldung erhalten und melden uns innerhalb von 48 Stunden bei dir.',
      errorMessage: 'Etwas ist schiefgelaufen. Bitte versuche es erneut oder schreibe uns direkt an office@innovators-serendipity.com',
    },
  };

  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch('https://formsubmit.co/office@innovators-serendipity.com', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        setError(t.errorMessage);
      }
    } catch (err) {
      setError(t.errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.successTitle}</h3>
        <p className="text-gray-600">{t.successMessage}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{t.title}</h3>
        <p className="text-gray-600">{t.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Hidden fields for FormSubmit configuration */}
        <input type="hidden" name="_subject" value="New Mastermind Interest Registration" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />

        {/* Name */}
        <div>
          <Label htmlFor="name" className="text-sm font-semibold text-gray-700 mb-2 block">
            {t.name} <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            required
            placeholder={t.namePlaceholder}
            className="w-full"
          />
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-2 block">
            {t.email} <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder={t.emailPlaceholder}
            className="w-full"
          />
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="phone" className="text-sm font-semibold text-gray-700 mb-2 block">
            {t.phone}
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder={t.phonePlaceholder}
            className="w-full"
          />
        </div>

        {/* Message */}
        <div>
          <Label htmlFor="message" className="text-sm font-semibold text-gray-700 mb-2 block">
            {t.message}
          </Label>
          <Textarea
            id="message"
            name="message"
            rows={4}
            placeholder={t.messagePlaceholder}
            className="w-full resize-none"
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-800">
            {error}
          </div>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-6 text-lg font-semibold"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              {t.submitting}
            </>
          ) : (
            t.submit
          )}
        </Button>
      </form>
    </div>
  );
};
