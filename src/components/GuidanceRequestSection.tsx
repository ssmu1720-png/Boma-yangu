import { useState, type FormEvent } from 'react';
import { Check, FileText, ChevronDown, ChevronUp } from 'lucide-react';

interface SubmittedResponse {
  name: string;
  organization: string;
  contact: string;
  alignment: string;
  message: string;
  submittedAt: string;
}

export function GuidanceRequestSection() {
  const [showFullLetter, setShowFullLetter] = useState(false);
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [contact, setContact] = useState('');
  const [alignment, setAlignment] = useState('Aligned — Worth a Technical Review');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedResponse | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    if (!trimmedName) {
      setError('Please enter your name or office title.');
      return;
    }
    if (!trimmedContact || trimmedContact.length < 5) {
      setError('Please provide a valid email address or phone number.');
      return;
    }
    setError(null);
    const record: SubmittedResponse = {
      name: trimmedName,
      organization: organization.trim() || 'Independent Reviewer',
      contact: trimmedContact,
      alignment,
      message: message.trim() || 'Requested a follow-up briefing on post-allocation estate management.',
      submittedAt: new Date().toLocaleString('en-KE', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setSubmitted(record);
    try {
      const existing = JSON.parse(localStorage.getItem('bomarent_guidance_responses') || '[]');
      localStorage.setItem('bomarent_guidance_responses', JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage errors
    }
  }

  return (
    <section id="the-memo" className="bg-canvas py-20 lg:py-28 border-t border-hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Formal Memorandum */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-civic tracking-wide mb-3">
              06. Executive Memorandum & The Ask
            </p>
            <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] tracking-tight text-ink">
              Not money. Not a tender. Just guidance.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted max-w-2xl">
              Does BomaRent align with the State Department for Housing and Urban Development’s
              vision for dignified, transparent post-allocation estate management?
            </p>

            <div className="mt-8 bg-surface border border-hairline rounded-lg p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-hairline text-xs text-ink-muted">
                <div className="flex items-center gap-2 font-medium text-ink">
                  <FileText className="h-4 w-4 text-civic" aria-hidden="true" />
                  <span>Formal Brief</span>
                </div>
                <span>Eldoret, Kenya · December 2026</span>
              </div>

              <dl className="py-5 border-b border-hairline grid grid-cols-1 sm:grid-cols-[88px_1fr] gap-y-2 gap-x-4 text-sm">
                <dt className="font-semibold text-ink-muted">To</dt>
                <dd className="text-ink font-medium">
                  PS Charles Hinga, CBS — State Department for Housing and Urban Development
                </dd>
                <dt className="font-semibold text-ink-muted">From</dt>
                <dd className="text-ink">Treavor Kiprop — Founder, BomaRent</dd>
                <dt className="font-semibold text-ink-muted">Subject</dt>
                <dd className="text-ink font-medium">
                  BomaRent — The System to Manage Life Inside the Houses You Are Building
                </dd>
              </dl>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-ink-muted max-w-prose">
                <p className="first-letter:font-display first-letter:text-5xl first-letter:font-medium first-letter:text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                  Kenya is a nation of tenants. Over 90% of urban rent already moves digitally
                  through M-Pesa, yet record-keeping across thousands of estates stayed on paper.
                  The result is monthly friction: missing receipts, disputed utility charges, and
                  zero shared proof between landlord and tenant.
                </p>
                <p>
                  Boma Yangu handles registration, savings, and allocation. After a citizen receives
                  the keys, they still pay monthly rent or tenant-purchase instalments, water,
                  garbage, and security — and they still need notices, repairs, and official
                  receipts. BomaRent is built for that exact daily reality.
                </p>

                {showFullLetter && (
                  <div className="space-y-4 pt-2 border-t border-hairline mt-4">
                    <p>
                      Our approach is intentionally practical: start with private landlords in towns
                      like Eldoret today so the product is battle-tested on real estates like Kiptoo
                      Flats. Every landlord sets charges once; every tenant opens the same record,
                      pays in 30 seconds via M-Pesa, reads estate notices without paper taped to the
                      gate, and tracks maintenance photos until marked fixed.
                    </p>
                    <p>
                      When the State Department is ready to standardize post-allocation estate
                      operations across Affordable Housing developments nationwide, the same mutual
                      ledger delivers accountability for both government and citizen at scale.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-hairline">
                <div>
                  <p className="font-display text-lg text-ink">Treavor Kiprop</p>
                  <p className="text-xs text-ink-muted">Founder, BomaRent · Eldoret, Kenya</p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFullLetter((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-civic hover:text-civic-hover transition-colors cursor-pointer"
                >
                  <span>{showFullLetter ? 'Show Summary' : 'Read Full Note'}</span>
                  {showFullLetter ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Guidance Form */}
          <div className="lg:col-span-5 lg:mt-24">
            <div className="bg-surface border border-hairline rounded-lg p-6 sm:p-8">
              {submitted ? (
                <div className="py-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-civic-soft text-civic mb-4">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl text-ink">Guidance note recorded</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    Thank you, {submitted.name}. Your feedback for Treavor Kiprop has been saved
                    locally for this briefing session.
                  </p>
                  <dl className="mt-6 space-y-2 border-t border-hairline pt-4 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Organization</dt>
                      <dd className="text-ink font-medium">{submitted.organization}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Assessment</dt>
                      <dd className="text-civic font-medium">{submitted.alignment}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Logged</dt>
                      <dd className="font-mono text-ink-muted">{submitted.submittedAt}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setName('');
                      setOrganization('');
                      setContact('');
                      setMessage('');
                    }}
                    className="mt-6 w-full rounded-md border border-hairline px-4 py-2.5 text-sm font-medium text-ink hover:bg-mist transition-colors cursor-pointer"
                  >
                    Submit another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <h3 className="font-display text-xl text-ink">Share Policy Guidance</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      Record feedback, suggest a pilot estate, or request a walkthrough with the
                      founder.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-md bg-amber-soft px-3.5 py-2.5 text-xs font-medium text-amber-warn"
                    >
                      {error}
                    </div>
                  )}

                  <div>
                    <label htmlFor="guide-name" className="block text-xs font-medium text-ink mb-1.5">
                      Full Name or Title
                    </label>
                    <input
                      id="guide-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jane Wambui, Housing Officer"
                      className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-civic focus:outline-none focus:ring-2 focus:ring-civic/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="guide-org" className="block text-xs font-medium text-ink mb-1.5">
                      Office, Agency, or Estate Name
                    </label>
                    <input
                      id="guide-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. State Dept. for Housing / Kiptoo Flats"
                      className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-civic focus:outline-none focus:ring-2 focus:ring-civic/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="guide-contact" className="block text-xs font-medium text-ink mb-1.5">
                      Email or Phone Number
                    </label>
                    <input
                      id="guide-contact"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="e.g. office@housing.go.ke or 07XX XXX XXX"
                      className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-civic focus:outline-none focus:ring-2 focus:ring-civic/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="guide-alignment" className="block text-xs font-medium text-ink mb-1.5">
                      Post-Allocation Alignment
                    </label>
                    <select
                      id="guide-alignment"
                      value={alignment}
                      onChange={(e) => setAlignment(e.target.value)}
                      className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-civic focus:outline-none focus:ring-2 focus:ring-civic/20"
                    >
                      <option>Aligned — Worth a Technical Review</option>
                      <option>Interested in Private Estate Pilot</option>
                      <option>Needs Policy or Compliance Refinement</option>
                      <option>Requesting Partnership Discussion</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="guide-message" className="block text-xs font-medium text-ink mb-1.5">
                      Guidance or Questions
                    </label>
                    <textarea
                      id="guide-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share how BomaRent could best serve post-allocation residents or landlords..."
                      className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-civic focus:outline-none focus:ring-2 focus:ring-civic/20 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-md bg-civic px-4 py-3 text-sm font-medium text-white hover:bg-civic-hover transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-civic"
                  >
                    Send Guidance Note
                  </button>
                  <p className="text-[11px] text-ink-muted text-center">
                    No spam. Recorded locally in this interactive memorandum preview.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
