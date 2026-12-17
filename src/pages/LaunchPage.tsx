import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { Calendar, Check, Copy, Mail } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

const LAUNCH_TIMESTAMP_UTC = Date.UTC(2028, 0, 1, 0, 0, 0);
const CONTACT_EMAIL = 'business.rexuu@gmail.com';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLaunched: boolean;
}

function getCountdown(): CountdownState {
  const diff = LAUNCH_TIMESTAMP_UTC - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLaunched: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isLaunched: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function LaunchPage() {
  usePageMeta(
    'Launch — rex.ai',
    'Something Extraordinary Is Coming. Live countdown to rex.ai official launch on January 1, 2028 at 00:00 UTC.',
  );

  const [countdown, setCountdown] = useState<CountdownState>(() => getCountdown());
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const emailId = useId();
  const helpId = useId();
  const errorId = useId();

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const localLaunchLabel = useMemo(() => {
    const date = new Date(LAUNCH_TIMESTAMP_UTC);
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
    const formatted = new Intl.DateTimeFormat(undefined, {
      dateStyle: 'full',
      timeStyle: 'short',
    }).format(date);
    return `${formatted} (${tz})`;
  }, []);

  const validateEmail = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) return 'Please enter your email address.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      return 'Please enter a valid email address (for example, you@domain.com).';
    }
    return '';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const err = validateEmail(email);
    setErrorMsg(err);
    if (err) {
      setSubmittedNotice('');
      inputRef.current?.focus();
      return;
    }

    const apiUrl = import.meta.env.VITE_SIGNUP_API_URL?.trim();
    if (!apiUrl) {
      setSubmittedNotice(
        `The welcome-email service is not connected yet. You can contact us at ${CONTACT_EMAIL}.`,
      );
      return;
    }

    setIsSubmitting(true);
    setSubmittedNotice('');
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), website }),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'We could not send your welcome email. Please try again.');
      }
      setSubmittedNotice('Your welcome email is on its way. Check your inbox.');
      setEmail('');
      setWebsite('');
    } catch (error) {
      setSubmittedNotice(
        error instanceof Error
          ? error.message
          : 'We could not send your welcome email. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyContactEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setSubmittedNotice(`Direct email: ${CONTACT_EMAIL}`);
    }
  };

  const downloadCalendarInvite = () => {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//rex.ai//Launch Countdown//EN',
      'BEGIN:VEVENT',
      'UID:rex-ai-launch-2028@rex.ai',
      `DTSTAMP:${stamp}`,
      'DTSTART:20280101T000000Z',
      'DTEND:20280101T010000Z',
      'SUMMARY:rex.ai Official Launch',
      'DESCRIPTION:Every great invention starts with an idea. rex.ai officially launches.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rex-ai-launch-2028.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="container launch-section">
      <header className="page-header">
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Official Launch · January 1, 2028
        </span>
        <h1 id="page-heading" tabIndex={-1} className="page-title">
          Something Extraordinary Is Coming.
        </h1>
        <p className="page-subtitle">
          Counting down automatically in real time to January 1, 2028 at 00:00 UTC.
        </p>
      </header>

      <section className="countdown-panel" aria-label="Live launch countdown">
        <div className="countdown-target-meta">
          <span>Target: Jan 1, 2028 · 00:00 UTC</span>
          <span>Your Local Time: {localLaunchLabel}</span>
        </div>

        {countdown.isLaunched ? (
          <p className="launch-quote" role="status">
            January 1, 2028 has arrived — rex.ai is live.
          </p>
        ) : (
          <div className="countdown-grid" role="timer" aria-live="off">
            <div className="countdown-unit">
              <span className="countdown-value">{countdown.days}</span>
              <span className="countdown-label">Days</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{pad2(countdown.hours)}</span>
              <span className="countdown-label">Hours</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{pad2(countdown.minutes)}</span>
              <span className="countdown-label">Minutes</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{pad2(countdown.seconds)}</span>
              <span className="countdown-label">Seconds</span>
            </div>
          </div>
        )}

        <p className="launch-quote">
          &ldquo;Every great invention starts with an idea. We&rsquo;re building ours.&rdquo;
        </p>
      </section>

      <section className="notify-panel" aria-labelledby="notify-heading">
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          rex.ai Welcome
        </span>
        <h2 id="notify-heading">Get a Welcome Email</h2>
        <p id={helpId} className="notify-helper">
          We’ll send one greeting with links to the site, story, plans, and launch countdown. Your
          email address won’t be added to a mailing list.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="notify-form-stack">
            <div className="notify-form-row">
              <label htmlFor={emailId} className="notify-label">
                Your email address
              </label>
              <input
                ref={inputRef}
                id={emailId}
                name="email"
                type="email"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                required
                className="notify-input"
                placeholder="you@example.com"
                value={email}
                aria-invalid={Boolean(errorMsg) || undefined}
                aria-describedby={errorMsg ? `${helpId} ${errorId}` : helpId}
                onChange={(e) => {
                  const next = e.target.value;
                  setEmail(next);
                  if (errorMsg) {
                    setErrorMsg(validateEmail(next));
                  }
                }}
                onBlur={() => {
                  if (touched || email.trim().length > 0) {
                    setTouched(true);
                    setErrorMsg(validateEmail(email));
                  }
                }}
              />
            </div>

            <div className="honeypot" aria-hidden="true">
              <label htmlFor={`${emailId}-website`}>Leave this field blank</label>
              <input
                id={`${emailId}-website`}
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div>
              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                <Mail size={17} aria-hidden="true" />
                <span>{isSubmitting ? 'Sending…' : 'Send me a welcome email'}</span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <p id={errorId} className="notify-feedback is-error" role="status">
              {errorMsg}
            </p>
          )}

          {submittedNotice && (
            <p className="notify-feedback is-info" role="status">
              {submittedNotice}
            </p>
          )}
        </form>

        <div className="calendar-action-row">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={copyContactEmail}
          >
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span>{copied ? 'Copied Email!' : `Copy ${CONTACT_EMAIL}`}</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={downloadCalendarInvite}
          >
            <Calendar size={16} aria-hidden="true" />
            <span>Add Launch to Calendar (.ics)</span>
          </button>
        </div>
      </section>
    </div>
  );
}
