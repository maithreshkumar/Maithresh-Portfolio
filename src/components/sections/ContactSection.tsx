import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { GitHubIcon, LinkedInIcon } from '../visuals/BrandIcons';

export function ContactSection() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Security / Engineering Inquiry');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setStatusNotice(`Copy failed—please reach out directly at ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();
    if (!trimmedName || !trimmedMsg) {
      setStatusNotice('Please include your name and message before composing.');
      return;
    }

    const bodyLines = [
      `From: ${trimmedName}${senderEmail ? ` (${senderEmail.trim()})` : ''}`,
      '',
      trimmedMsg,
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || 'Portfolio Inquiry',
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setStatusNotice(
      `Opened your email client addressed to ${PROFILE.email}. You can also copy the address directly on the left.`,
    );
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-slate-900/90 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                08 // Contact
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Open to security engineering, research collaborations, and internships.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Reach out directly via email or inspect my verified codebases and background on
                GitHub and LinkedIn.
              </p>
            </div>

            <div className="divide-y divide-slate-800/80 border-y border-slate-800/80">
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Verified Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-slate-100 hover:text-cyan-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0A101B] px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-4 transition-colors hover:text-cyan-200"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-4 w-4 text-slate-200" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-slate-100">
                      github.com/{PROFILE.githubHandle}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-4 transition-colors hover:text-sky-200"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="h-4 w-4 text-sky-300" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-slate-100">Maithresh Kumar</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-slate-800/90 bg-[#080D16]/95 p-6 sm:p-8"
            >
              <div className="border-b border-slate-800 pb-4">
                <h3 className="font-display text-lg font-semibold text-white">
                  Compose Direct Inquiry
                </h3>
                <p className="text-xs text-slate-400">
                  Prepares a pre-addressed message in your mail client for {PROFILE.email}.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or collaborator name"
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#05080F] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                  >
                    Reply Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#05080F] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                >
                  Topic
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#05080F] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-300"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, research topic, or project questions..."
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#05080F] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              {statusNotice && (
                <p
                  role="status"
                  className="rounded-lg border border-cyan-400/25 bg-cyan-950/25 px-3.5 py-2 text-xs text-cyan-200"
                >
                  {statusNotice}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Open in Mail Client
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
