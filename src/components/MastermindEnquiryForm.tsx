import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import { track } from '@/lib/track';

interface MastermindEnquiryFormProps {
  source?: string;
  de?: boolean;
  onSuccess?: () => void;
}

export const MastermindEnquiryForm = ({
  source = 'apply_page',
  de = false,
  onSuccess,
}: MastermindEnquiryFormProps) => {
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent' | 'demo' | 'error'>('ready');
  const confirmation = useRef<HTMLDivElement>(null);
  const preview =
    import.meta.env.MODE !== 'production' ||
    !['https://www.innovators-serendipity.com', 'https://innovators-serendipity.com'].includes(
      import.meta.env.SSR ? 'https://www.innovators-serendipity.com' : location.origin,
    );
  // The build has no browser origin. Show the local notice after hydration.
  const [showPreview, setShowPreview] = useState(import.meta.env.MODE !== 'production');
  useEffect(() => setShowPreview(preview), [preview]);
  const language = de ? 'de' : 'en';
  const sending = status === 'sending';

  useEffect(() => {
    if (status === 'sent' || status === 'demo') confirmation.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (preview) {
      setStatus('demo');
      return;
    }
    const fields = new FormData(event.currentTarget);
    const params = new URLSearchParams(location.search);
    setStatus('sending');
    try {
      const response = await fetch('/api/mastermind-enquiry.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(25000),
        body: JSON.stringify({
          name: fields.get('name'),
          email: fields.get('email'),
          question: fields.get('current_question'),
          website: fields.get('website'),
          language,
          source,
          campaign: params.get('utm_campaign'),
          channel: params.get('utm_source'),
        }),
      });
      if (!response.ok || (await response.json()).ok !== true) throw new Error('Request not accepted');
    } catch {
      setStatus('error');
      track('mastermind_enquiry_error', { source, language });
      return;
    }
    setStatus('sent');
    track('mastermind_enquiry_submit', { source, language, page_path: location.pathname });
    onSuccess?.();
  }

  if (status === 'sent' || status === 'demo') {
    return (
      <div tabIndex={-1} ref={confirmation} role="status" className="space-y-5">
        <CheckCircle2 className="text-sky-700" size={40} aria-hidden />
        {status === 'demo' ? (
          <>
            <h2>{de ? 'Vorschau abgeschlossen' : 'Preview complete'}</h2>
            <p>
              {de
                ? 'Es wurde nichts versendet. Auf der Website würde sich Elisabeth per E-Mail bei dir melden.'
                : 'Nothing was sent. On the live site, Elisabeth would email you to arrange a time.'}
            </p>
            <Button variant="outline" onClick={() => setStatus('ready')}>
              {de ? 'Zurück zum Formular' : 'Back to form'}
            </Button>
          </>
        ) : (
          <>
            <h2>{de ? 'Vielen Dank für deine Anfrage.' : 'Thank you for getting in touch.'}</h2>
            <p>
              {de
                ? 'Deine Anfrage ist eingegangen. Elisabeth meldet sich per E-Mail, um einen Termin zu vereinbaren.'
                : 'We’ve received your request. Elisabeth will email you to arrange a time for your conversation.'}
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <form
      id="mastermind-enquiry-form"
      name="mastermind_enquiry"
      onSubmit={handleSubmit}
      data-clarity-mask="true"
      data-cs-mask
      className="space-y-5"
    >
      <h2>{de ? 'Platz anfragen' : 'Apply for a Circle'}</h2>
      <div>
        <Label htmlFor="mm-name">{de ? 'Vor- und Nachname' : 'Full name'}</Label>
        <Input id="mm-name" name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" />
      </div>
      <div>
        <Label htmlFor="mm-email">{de ? 'E-Mail-Adresse' : 'Email address'}</Label>
        <Input id="mm-email" name="email" type="email" autoComplete="email" required maxLength={254} />
      </div>
      <div>
        <Label htmlFor="mm-question">
          {de
            ? 'Welche Entscheidung steht gerade an? (optional)'
            : 'What decision are you facing? (optional)'}
        </Label>
        <Textarea
          id="mm-question"
          name="current_question"
          maxLength={600}
          rows={3}
          placeholder={
            de
              ? 'Ein Satz genügt. Bitte keine vertraulichen Angaben.'
              : 'A sentence is enough. Please leave out confidential details.'
          }
        />
      </div>
      <input type="text" hidden tabIndex={-1} autoComplete="off" name="website" />
      <p className="text-sm">
        {de
          ? 'Deine Daten dienen nur der Kontaktaufnahme.'
          : 'We’ll use your details to arrange the conversation.'}{' '}
        <a href="/datenschutz" target="_blank" rel="noreferrer" className="text-sky-800 underline">
          {de ? 'Datenschutz' : 'Privacy policy'}
        </a>
      </p>
      {showPreview && (
        <p className="text-sm bg-sky-50 p-3 rounded-md">
          {de
            ? 'Vorschau · Deine Daten werden nicht gesendet.'
            : 'Preview only · No information will be sent.'}
        </p>
      )}
      {status === 'error' && (
        <div className="text-red-800 text-sm" role="alert">
          {de
            ? 'Wir konnten die Anfrage nicht bestätigen. Bitte versuche es erneut oder schreibe an '
            : 'We couldn’t confirm your request. Please try again or email '}
          <a className="underline break-all" href="mailto:e.drzaic@innovators-serendipity.com">
            e.drzaic@innovators-serendipity.com
          </a>
          .
        </div>
      )}
      <Button
        type="submit"
        data-cta="mastermind_submit_enquiry"
        disabled={sending}
        className="mm-button w-full"
      >
        {sending ? (
          <>
            <Loader2 className="animate-spin" aria-hidden />
            {de ? 'Senden…' : 'Sending…'}
          </>
        ) : (
          <>
            {de ? 'Gespräch anfragen' : 'Request a conversation'}
            <ArrowRight aria-hidden />
          </>
        )}
      </Button>
    </form>
  );
};
