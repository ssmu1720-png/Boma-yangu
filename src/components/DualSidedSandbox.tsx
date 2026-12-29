import { useEffect, useState, type FormEvent } from 'react';
import {
  Bell,
  Check,
  Download,
  Megaphone,
  Printer,
  RotateCcw,
  Smartphone,
  Wrench,
  X,
  Plus,
} from 'lucide-react';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ESTATE,
  INITIAL_RECEIPTS,
  INITIAL_TICKETS,
  INITIAL_UNITS,
  MEDIA_ASSETS,
  formatKES,
  getUnitTotals,
  type AnnouncementItem,
  type ChargeLine,
  type MaintenanceStatus,
  type MaintenanceTicket,
  type ReceiptRecord,
  type TenantUnit,
} from '../data/bomarentData';
import { ResilientImage } from './ResilientImage';

type SandboxMode = 'split' | 'landlord' | 'tenant';
type LandlordTab = 'units' | 'charges' | 'announcements' | 'maintenance';
type TenantTab = 'bill' | 'receipts' | 'notices' | 'repairs';

interface PersistedState {
  units: TenantUnit[];
  receipts: ReceiptRecord[];
  announcements: AnnouncementItem[];
  tickets: MaintenanceTicket[];
}

const STORAGE_KEY = 'bomarent_sandbox_v1';

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (Array.isArray(parsed.units) && parsed.units.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore corrupted state
  }
  return {
    units: INITIAL_UNITS,
    receipts: INITIAL_RECEIPTS,
    announcements: INITIAL_ANNOUNCEMENTS,
    tickets: INITIAL_TICKETS,
  };
}

function generateMpesaCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'UL';
  for (let i = 0; i < 8; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function formatNow(): string {
  return new Date().toLocaleString('en-KE', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function StatusLabel({ status }: { status: 'Paid' | 'Partial' | 'Unpaid' }) {
  if (status === 'Paid') {
    return <span className="text-xs font-semibold text-civic">Paid</span>;
  }
  if (status === 'Partial') {
    return <span className="text-xs font-semibold text-amber-warn">Partial</span>;
  }
  return <span className="text-xs font-semibold text-[#991b1b]">Unpaid</span>;
}

function TicketStatusLabel({ status }: { status: MaintenanceStatus }) {
  if (status === 'Fixed') {
    return <span className="text-xs font-semibold text-civic">Fixed</span>;
  }
  if (status === 'In Progress') {
    return <span className="text-xs font-semibold text-amber-warn">In Progress</span>;
  }
  return <span className="text-xs font-semibold text-ink-muted">Reported</span>;
}

export function DualSidedSandbox() {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [mode, setMode] = useState<SandboxMode>('split');
  const [landlordTab, setLandlordTab] = useState<LandlordTab>('units');
  const [tenantTab, setTenantTab] = useState<TenantTab>('bill');
  const [unitFilter, setUnitFilter] = useState<'all' | 'Paid' | 'Partial' | 'Unpaid'>('all');

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);

  // Announcement composer
  const [annTitle, setAnnTitle] = useState('');
  const [annBody, setAnnBody] = useState('');

  // Maintenance composer
  const [ticketTitle, setTicketTitle] = useState('');
  const [ticketDesc, setTicketDesc] = useState('');
  const [ticketCategory, setTicketCategory] =
    useState<MaintenanceTicket['category']>('Plumbing');
  const [attachTapSample, setAttachTapSample] = useState(false);

  // M-Pesa Payment Modal
  const [mpesaOpen, setMpesaOpen] = useState(false);
  const [mpesaPhone, setMpesaPhone] = useState('0722418903');
  const [mpesaError, setMpesaError] = useState<string | null>(null);
  const [mpesaProcessing, setMpesaProcessing] = useState(false);
  const [selectedChargeIds, setSelectedChargeIds] = useState<ChargeLine['id'][]>([]);

  // Receipt Preview Modal
  const [activeReceipt, setActiveReceipt] = useState<ReceiptRecord | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(id);
  }, [toast]);

  const tenantUnit = state.units.find((u) => u.unitCode === 'A1') || state.units[0];
  const tenantTotals = getUnitTotals(tenantUnit);

  // Estate-wide aggregates
  const estateStats = state.units.reduce(
    (acc, u) => {
      const t = getUnitTotals(u);
      acc.expected += t.totalDue;
      acc.collected += t.totalPaid;
      acc.outstanding += t.balance;
      if (t.status === 'Paid') acc.paidCount += 1;
      else acc.unpaidCount += 1;
      return acc;
    },
    { expected: 0, collected: 0, outstanding: 0, paidCount: 0, unpaidCount: 0 }
  );

  const filteredUnits = state.units.filter((u) => {
    if (unitFilter === 'all') return true;
    return getUnitTotals(u).status === unitFilter;
  });

  function showNotice(msg: string) {
    setToast(msg);
  }

  function handleReset() {
    const fresh: PersistedState = {
      units: INITIAL_UNITS,
      receipts: INITIAL_RECEIPTS,
      announcements: INITIAL_ANNOUNCEMENTS,
      tickets: INITIAL_TICKETS,
    };
    setState(fresh);
    setActiveReceipt(null);
    setMpesaOpen(false);
    showNotice('Sandbox reset to Kiptoo Flats baseline data.');
  }

  function handleSendReminders() {
    const now = formatNow();
    let count = 0;
    setState((prev) => ({
      ...prev,
      units: prev.units.map((u) => {
        if (getUnitTotals(u).balance > 0) {
          count += 1;
          return { ...u, lastReminderAt: now };
        }
        return u;
      }),
    }));
    if (count > 0) {
      showNotice(`SMS & in-app reminders sent to ${count} unpaid or partial units.`);
    } else {
      showNotice('All 15 units are settled. No reminders needed.');
    }
  }

  function handleUpdateCharge(chargeId: ChargeLine['id'], rawVal: string) {
    const val = Math.max(0, Math.min(250000, Math.floor(Number(rawVal) || 0)));
    setState((prev) => ({
      ...prev,
      units: prev.units.map((u) => {
        if (u.unitCode !== 'A1') return u;
        return {
          ...u,
          charges: u.charges.map((c) => {
            if (c.id !== chargeId) return c;
            return {
              ...c,
              amountDue: val,
              amountPaid: Math.min(c.amountPaid, val),
            };
          }),
        };
      }),
    }));
  }

  function handlePostAnnouncement(e: FormEvent) {
    e.preventDefault();
    if (!annTitle.trim() || !annBody.trim()) return;
    const item: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      title: annTitle.trim(),
      body: annBody.trim(),
      postedAt: formatNow(),
      postedBy: 'Estate Management',
      readCount: 1,
      totalUnits: state.units.length,
    };
    setState((prev) => ({
      ...prev,
      announcements: [item, ...prev.announcements],
    }));
    setAnnTitle('');
    setAnnBody('');
    showNotice('Announcement published instantly to all tenant boards.');
  }

  function handleMarkAnnouncementRead(annId: string) {
    const alreadyRead = tenantUnit.readAnnouncementIds.includes(annId);
    if (alreadyRead) return;
    setState((prev) => ({
      ...prev,
      units: prev.units.map((u) =>
        u.unitCode === 'A1'
          ? { ...u, readAnnouncementIds: [...u.readAnnouncementIds, annId] }
          : u
      ),
      announcements: prev.announcements.map((a) =>
        a.id === annId
          ? { ...a, readCount: Math.min(a.totalUnits, a.readCount + 1) }
          : a
      ),
    }));
    showNotice('Read receipt updated on the Landlord board.');
  }

  function handleCycleTicketStatus(ticketId: string, nextStatus: MaintenanceStatus) {
    setState((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) =>
        t.id === ticketId ? { ...t, status: nextStatus } : t
      ),
    }));
    showNotice(`Maintenance request marked as ${nextStatus}.`);
  }

  function handleSubmitTicket(e: FormEvent) {
    e.preventDefault();
    if (!ticketTitle.trim()) return;
    const ticket: MaintenanceTicket = {
      id: `mnt-${Date.now()}`,
      unitCode: 'A1',
      tenantName: tenantUnit.tenantName,
      title: ticketTitle.trim(),
      description:
        ticketDesc.trim() || 'Submitted via BomaRent tenant app for inspection.',
      category: ticketCategory,
      reportedAt: formatNow(),
      status: 'Reported',
      photoUrl: attachTapSample ? MEDIA_ASSETS.maintenanceTap : undefined,
    };
    setState((prev) => ({
      ...prev,
      tickets: [ticket, ...prev.tickets],
    }));
    setTicketTitle('');
    setTicketDesc('');
    setAttachTapSample(false);
    showNotice('Repair request logged and visible on the Landlord queue.');
  }

  function openMpesaModal() {
    const unpaidIds = tenantUnit.charges
      .filter((c) => c.amountDue > c.amountPaid)
      .map((c) => c.id);
    setSelectedChargeIds(unpaidIds);
    setMpesaError(null);
    setMpesaOpen(true);
  }

  function toggleSelectedCharge(id: ChargeLine['id']) {
    setSelectedChargeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const mpesaSubtotal = tenantUnit.charges
    .filter((c) => selectedChargeIds.includes(c.id))
    .reduce((sum, c) => sum + Math.max(0, c.amountDue - c.amountPaid), 0);
  const convenienceFee = mpesaSubtotal > 0 ? 30 : 0;
  const mpesaTotal = mpesaSubtotal + convenienceFee;

  function handleConfirmMpesa(e: FormEvent) {
    e.preventDefault();
    const cleaned = mpesaPhone.replace(/\s+/g, '');
    if (!/^(07|01|\+2547|\+2541)\d{8}$/.test(cleaned)) {
      setMpesaError('Enter a valid Kenyan M-Pesa number (e.g. 0722418903).');
      return;
    }
    if (mpesaSubtotal <= 0) {
      setMpesaError('Select at least one unpaid balance line item.');
      return;
    }
    setMpesaError(null);
    setMpesaProcessing(true);

    window.setTimeout(() => {
      const code = generateMpesaCode();
      const now = formatNow();
      const paidItems = tenantUnit.charges
        .filter((c) => selectedChargeIds.includes(c.id) && c.amountDue > c.amountPaid)
        .map((c) => ({
          label: c.label,
          amount: c.amountDue - c.amountPaid,
        }));

      const receipt: ReceiptRecord = {
        id: `rcp-${Date.now()}`,
        mpesaCode: code,
        unitCode: 'A1',
        tenantName: tenantUnit.tenantName,
        period: INITIAL_ESTATE.period,
        paidAt: now,
        items: paidItems,
        convenienceFee: 30,
        totalCharged: mpesaSubtotal + 30,
      };

      setState((prev) => ({
        ...prev,
        units: prev.units.map((u) => {
          if (u.unitCode !== 'A1') return u;
          return {
            ...u,
            lastPaidAt: now,
            charges: u.charges.map((c) =>
              selectedChargeIds.includes(c.id)
                ? { ...c, amountPaid: c.amountDue }
                : c
            ),
          };
        }),
        receipts: [receipt, ...prev.receipts],
      }));

      setMpesaProcessing(false);
      setMpesaOpen(false);
      setActiveReceipt(receipt);
      showNotice(`Payment confirmed (${code}). Both sides updated live.`);
    }, 650);
  }

  function handleDownloadReceipt(receipt: ReceiptRecord) {
    const lines = [
      'BOMARENT OFFICIAL PAYMENT RECEIPT',
      'One Home. Two Sides. Total Transparency.',
      '----------------------------------------',
      `Estate:        ${INITIAL_ESTATE.name}, ${INITIAL_ESTATE.location}`,
      `Unit:          ${receipt.unitCode} — ${receipt.tenantName}`,
      `Billing Period:${receipt.period}`,
      `M-Pesa Code:   ${receipt.mpesaCode}`,
      `Date & Time:   ${receipt.paidAt}`,
      '----------------------------------------',
      ...receipt.items.map(
        (i) => `${i.label.padEnd(26, ' ')} ${formatKES(i.amount)}`
      ),
      `${'BomaRent Convenience Fee'.padEnd(26, ' ')} ${formatKES(receipt.convenienceFee)}`,
      '----------------------------------------',
      `TOTAL PAID:    ${formatKES(receipt.totalCharged)}`,
      '',
      'Verified mutual record — accessible to both Landlord and Tenant.',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BomaRent-Receipt-${receipt.unitCode}-${receipt.mpesaCode}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const unreadCount = state.announcements.filter(
    (a) => !tenantUnit.readAnnouncementIds.includes(a.id)
  ).length;

  return (
    <section id="live-demo" className="bg-mist/60 py-20 lg:py-28 border-t border-hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading + View Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-civic tracking-wide mb-3">
              03. Live Interactive System
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] tracking-tight text-ink">
              One app. Two views. Same truth.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Try a real action on either side: edit Unit A1 charges, pay via M-Pesa, send an
              estate notice, or mark a tap repair fixed. Both panels update instantaneously from one
              shared ledger.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Sandbox view mode"
              className="flex items-center gap-1 p-1 bg-surface border border-hairline rounded-md"
            >
              {[
                { id: 'split', label: 'Split View' },
                { id: 'landlord', label: 'Landlord' },
                { id: 'tenant', label: 'Tenant (A1)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={mode === opt.id}
                  onClick={() => setMode(opt.id as SandboxMode)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    mode === opt.id
                      ? 'bg-ink text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-muted border border-hairline bg-surface rounded-md hover:text-ink hover:bg-mist transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Live Action Feedback Strip */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex items-center justify-between gap-4 rounded-md border border-civic/25 bg-civic-soft px-4 py-3 text-sm font-medium text-civic"
          >
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{toast}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="text-civic/70 hover:text-civic cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Dual-Sided Workspace Grid */}
        <div
          className={`mt-8 grid grid-cols-1 gap-6 items-start ${
            mode === 'split' ? 'xl:grid-cols-12' : ''
          }`}
        >
          {/* ================= LANDLORD PANEL ================= */}
          {(mode === 'split' || mode === 'landlord') && (
            <div
              className={`bg-surface border border-hairline rounded-lg overflow-hidden ${
                mode === 'split' ? 'xl:col-span-7' : ''
              }`}
            >
              {/* Estate Bar */}
              <div className="px-6 py-5 border-b border-hairline flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-civic">Landlord Side</p>
                  <h3 className="font-display text-2xl text-ink mt-0.5">
                    {INITIAL_ESTATE.name}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1">
                    {INITIAL_ESTATE.location} · {INITIAL_ESTATE.period} · Paybill{' '}
                    <span className="font-mono">{INITIAL_ESTATE.paybill}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleSendReminders}
                  className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3.5 py-2 text-xs font-medium text-white hover:bg-ink/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send Reminder to All Unpaid</span>
                </button>
              </div>

              {/* Landlord KPI Strip */}
              <div className="grid grid-cols-3 divide-x divide-hairline border-b border-hairline bg-canvas/50">
                <div className="px-5 py-4">
                  <p className="text-xs text-ink-muted">Collected</p>
                  <p className="mt-1 font-mono tabular-nums text-lg font-semibold text-civic">
                    {formatKES(estateStats.collected)}
                  </p>
                </div>
                <div className="px-5 py-4">
                  <p className="text-xs text-ink-muted">Outstanding</p>
                  <p className="mt-1 font-mono tabular-nums text-lg font-semibold text-ink">
                    {formatKES(estateStats.outstanding)}
                  </p>
                </div>
                <div className="px-5 py-4">
                  <p className="text-xs text-ink-muted">Units Settled</p>
                  <p className="mt-1 font-mono tabular-nums text-lg font-semibold text-ink">
                    {estateStats.paidCount} / {state.units.length}
                  </p>
                </div>
              </div>

              {/* Landlord Tabs */}
              <div className="px-6 border-b border-hairline flex items-center gap-6 overflow-x-auto">
                {[
                  { id: 'units', label: `Units (${state.units.length})` },
                  { id: 'charges', label: 'Edit A1 Bill' },
                  { id: 'announcements', label: `Notices (${state.announcements.length})` },
                  {
                    id: 'maintenance',
                    label: `Repairs (${state.tickets.filter((t) => t.status !== 'Fixed').length})`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLandlordTab(tab.id as LandlordTab)}
                    className={`py-3.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      landlordTab === tab.id
                        ? 'border-civic text-ink'
                        : 'border-transparent text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Landlord Content */}
              <div className="p-6">
                {landlordTab === 'units' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <p className="text-xs text-ink-muted">
                        Live reconciliation ledger · Unit A1 syncs directly with Tenant View
                      </p>
                      <div className="flex items-center gap-1 p-0.5 bg-mist rounded-md">
                        {(['all', 'Paid', 'Partial', 'Unpaid'] as const).map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => setUnitFilter(f)}
                            className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                              unitFilter === f
                                ? 'bg-surface text-ink shadow-xs'
                                : 'text-ink-muted hover:text-ink'
                            }`}
                          >
                            {f === 'all' ? 'All' : f}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="overflow-x-auto max-h-[380px] overflow-y-auto border border-hairline rounded-md">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead className="sticky top-0 bg-canvas border-b border-hairline text-ink-muted">
                          <tr>
                            <th className="py-2.5 px-3 font-medium">Unit</th>
                            <th className="py-2.5 px-3 font-medium">Tenant</th>
                            <th className="py-2.5 px-3 font-medium text-right">Total Bill</th>
                            <th className="py-2.5 px-3 font-medium text-right">Balance</th>
                            <th className="py-2.5 px-3 font-medium text-right">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-hairline">
                          {filteredUnits.map((unit) => {
                            const t = getUnitTotals(unit);
                            const isA1 = unit.unitCode === 'A1';
                            return (
                              <tr
                                key={unit.id}
                                className={isA1 ? 'bg-civic-soft/50' : 'hover:bg-canvas/70'}
                              >
                                <td className="py-2.5 px-3 font-mono font-semibold text-ink whitespace-nowrap">
                                  {unit.unitCode}
                                </td>
                                <td className="py-2.5 px-3 text-ink whitespace-nowrap">
                                  {unit.tenantName}
                                  {unit.lastReminderAt && t.balance > 0 && (
                                    <span className="block text-[10px] text-ink-muted">
                                      Reminded {unit.lastReminderAt.split(',')[0]}
                                    </span>
                                  )}
                                </td>
                                <td className="py-2.5 px-3 text-right font-mono tabular-nums text-ink-muted whitespace-nowrap">
                                  {t.totalDue.toLocaleString('en-KE')}
                                </td>
                                <td className="py-2.5 px-3 text-right font-mono tabular-nums font-medium text-ink whitespace-nowrap">
                                  {t.balance.toLocaleString('en-KE')}
                                </td>
                                <td className="py-2.5 px-3 text-right whitespace-nowrap">
                                  <StatusLabel status={t.status} />
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {landlordTab === 'charges' && (
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-sm font-semibold text-ink">
                        Configure Monthly Charges — Unit A1 (Faith Chebet)
                      </h4>
                      <p className="text-xs text-ink-muted mt-1">
                        Adjust any line item below to see the total auto-calculate and update the
                        Tenant View instantly.
                      </p>
                    </div>

                    <div className="divide-y divide-hairline border border-hairline rounded-md">
                      {tenantUnit.charges.map((charge) => (
                        <div
                          key={charge.id}
                          className="p-4 flex flex-wrap items-center justify-between gap-4"
                        >
                          <div>
                            <label
                              htmlFor={`charge-${charge.id}`}
                              className="text-sm font-medium text-ink"
                            >
                              {charge.label}
                            </label>
                            <p className="text-xs text-ink-muted mt-0.5 font-mono tabular-nums">
                              Already paid: {formatKES(charge.amountPaid)}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-ink-muted">KES</span>
                            <input
                              id={`charge-${charge.id}`}
                              type="number"
                              min={0}
                              step={50}
                              value={charge.amountDue}
                              onChange={(e) => handleUpdateCharge(charge.id, e.target.value)}
                              className="w-28 rounded-md border border-hairline bg-canvas px-3 py-1.5 text-right font-mono tabular-nums text-sm text-ink focus:border-civic focus:outline-none focus:ring-2 focus:ring-civic/20"
                            />
                          </div>
                        </div>
                      ))}
                      <div className="p-4 bg-canvas flex items-center justify-between">
                        <span className="text-sm font-semibold text-ink">
                          Auto-Calculated Monthly Total
                        </span>
                        <span className="font-mono tabular-nums text-lg font-semibold text-civic">
                          {formatKES(tenantTotals.totalDue)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {landlordTab === 'announcements' && (
                  <div className="space-y-6">
                    <form
                      onSubmit={handlePostAnnouncement}
                      className="space-y-3 p-4 rounded-md bg-canvas border border-hairline"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                        <Megaphone className="h-3.5 w-3.5 text-civic" aria-hidden="true" />
                        <span>Post Estate Announcement</span>
                      </div>
                      <input
                        type="text"
                        value={annTitle}
                        onChange={(e) => setAnnTitle(e.target.value)}
                        placeholder="Headline (e.g. Gate padlock code update)"
                        className="w-full rounded-md border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-civic focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        value={annBody}
                        onChange={(e) => setAnnBody(e.target.value)}
                        placeholder="Clear message delivered to every tenant's phone..."
                        className="w-full rounded-md border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-civic focus:outline-none resize-none"
                      />
                      <button
                        type="submit"
                        disabled={!annTitle.trim() || !annBody.trim()}
                        className="inline-flex items-center gap-1.5 rounded-md bg-civic px-3.5 py-2 text-xs font-medium text-white hover:bg-civic-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Publish Notice</span>
                      </button>
                    </form>

                    <div className="divide-y divide-hairline">
                      {state.announcements.map((ann) => (
                        <article key={ann.id} className="py-4 first:pt-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-sm font-semibold text-ink">{ann.title}</h4>
                            <span className="font-mono tabular-nums text-xs text-civic font-medium">
                              {ann.readCount} / {ann.totalUnits} read
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                            {ann.body}
                          </p>
                          <p className="mt-2 text-[11px] text-ink-muted/80">{ann.postedAt}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {landlordTab === 'maintenance' && (
                  <div className="divide-y divide-hairline">
                    {state.tickets.map((ticket) => (
                      <article key={ticket.id} className="py-4 first:pt-0 flex flex-col sm:flex-row gap-4">
                        {ticket.photoUrl && (
                          <ResilientImage
                            src={ticket.photoUrl}
                            alt={`Maintenance photo for unit ${ticket.unitCode}`}
                            fallbackTitle="Photo evidence"
                            containerClassName="w-full sm:w-28 h-24 rounded-md border border-hairline shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="text-sm font-semibold text-ink">{ticket.title}</h4>
                            <TicketStatusLabel status={ticket.status} />
                          </div>
                          <p className="text-[11px] text-ink-muted mt-0.5">
                            Unit {ticket.unitCode} · {ticket.tenantName} · {ticket.category} ·{' '}
                            {ticket.reportedAt}
                          </p>
                          <p className="text-xs leading-relaxed text-ink-muted mt-2">
                            {ticket.description}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {(['Reported', 'In Progress', 'Fixed'] as MaintenanceStatus[]).map(
                              (st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => handleCycleTicketStatus(ticket.id, st)}
                                  className={`px-2.5 py-1 text-[11px] font-medium rounded border transition-colors cursor-pointer ${
                                    ticket.status === st
                                      ? 'border-civic bg-civic-soft text-civic'
                                      : 'border-hairline text-ink-muted hover:text-ink'
                                  }`}
                                >
                                  Mark {st}
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= TENANT PANEL ================= */}
          {(mode === 'split' || mode === 'tenant') && (
            <div
              className={`bg-surface border border-hairline rounded-lg overflow-hidden ${
                mode === 'split' ? 'xl:col-span-5' : ''
              }`}
            >
              {/* Tenant Header */}
              <div className="px-6 py-5 border-b border-hairline bg-obsidian text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#86efac]">Tenant Side · Unit A1</p>
                    <h3 className="font-display text-2xl text-white mt-0.5">
                      {tenantUnit.tenantName}
                    </h3>
                    <p className="text-xs text-[#b5c2ba] mt-1">
                      {INITIAL_ESTATE.name} · {INITIAL_ESTATE.period}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[11px] text-[#9fb0a5]">My Balance</p>
                    <p className="font-mono tabular-nums text-2xl font-semibold text-white mt-0.5">
                      {formatKES(tenantTotals.balance)}
                    </p>
                  </div>
                </div>

                {tenantUnit.lastReminderAt && tenantTotals.balance > 0 && (
                  <p className="mt-3 text-[11px] text-[#fde68a]">
                    Reminder received from management on {tenantUnit.lastReminderAt}
                  </p>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={openMpesaModal}
                    disabled={tenantTotals.balance <= 0}
                    className="inline-flex items-center gap-2 rounded-md bg-[#86efac] px-4 py-2.5 text-xs font-semibold text-[#0e1511] hover:bg-[#bbf7d0] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {tenantTotals.balance > 0 ? 'Pay with M-Pesa' : 'All Charges Settled'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTenantTab('receipts');
                      if (state.receipts[0]) setActiveReceipt(state.receipts[0]);
                    }}
                    className="text-xs font-medium text-[#d5e0d9] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Latest Receipt
                  </button>
                </div>
              </div>

              {/* Tenant Tabs */}
              <div className="px-6 border-b border-hairline flex items-center gap-5 overflow-x-auto">
                {[
                  { id: 'bill', label: 'My Bill' },
                  { id: 'receipts', label: `Receipts (${state.receipts.length})` },
                  {
                    id: 'notices',
                    label: unreadCount > 0 ? `Notices (${unreadCount} new)` : 'Notices',
                  },
                  { id: 'repairs', label: 'Repairs' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTenantTab(tab.id as TenantTab)}
                    className={`py-3.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      tenantTab === tab.id
                        ? 'border-civic text-ink'
                        : 'border-transparent text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tenant Content */}
              <div className="p-6">
                {tenantTab === 'bill' && (
                  <div>
                    <div className="flex items-center justify-between text-xs text-ink-muted mb-3">
                      <span>Itemized Monthly Breakdown</span>
                      <span className="font-mono tabular-nums">
                        Total: {formatKES(tenantTotals.totalDue)}
                      </span>
                    </div>

                    <dl className="divide-y divide-hairline border border-hairline rounded-md">
                      {tenantUnit.charges.map((charge) => {
                        const remaining = Math.max(0, charge.amountDue - charge.amountPaid);
                        const itemStatus: 'Paid' | 'Partial' | 'Unpaid' =
                          remaining === 0 && charge.amountDue > 0
                            ? 'Paid'
                            : charge.amountPaid > 0
                              ? 'Partial'
                              : 'Unpaid';
                        return (
                          <div
                            key={charge.id}
                            className="px-4 py-3.5 flex items-center justify-between gap-4"
                          >
                            <div>
                              <dt className="text-sm font-medium text-ink">{charge.label}</dt>
                              <dd className="text-[11px] font-mono tabular-nums text-ink-muted mt-0.5">
                                {formatKES(charge.amountPaid)} paid of {formatKES(charge.amountDue)}
                              </dd>
                            </div>
                            <div className="text-right shrink-0">
                              <StatusLabel status={itemStatus} />
                              <p className="text-xs font-mono tabular-nums text-ink mt-0.5">
                                {remaining > 0 ? `Due ${formatKES(remaining)}` : 'Settled'}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </dl>

                    <p className="mt-4 text-xs leading-relaxed text-ink-muted">
                      Every shilling above matches the Landlord View to the cent. Pay once via
                      M-Pesa and receive an instant verifiable receipt archived for both sides.
                    </p>
                  </div>
                )}

                {tenantTab === 'receipts' && (
                  <div className="space-y-3">
                    {state.receipts.map((rcp) => (
                      <div
                        key={rcp.id}
                        className="p-4 border border-hairline rounded-md flex flex-wrap items-center justify-between gap-3 hover:bg-canvas transition-colors"
                      >
                        <div>
                          <p className="text-sm font-semibold text-ink">{rcp.period}</p>
                          <p className="text-[11px] font-mono text-ink-muted mt-0.5">
                            M-Pesa {rcp.mpesaCode} · {rcp.paidAt}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono tabular-nums text-sm font-semibold text-civic">
                            {formatKES(rcp.totalCharged)}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveReceipt(rcp)}
                            className="text-xs font-medium text-ink border border-hairline rounded px-2.5 py-1.5 hover:bg-mist transition-colors cursor-pointer"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {tenantTab === 'notices' && (
                  <div className="divide-y divide-hairline">
                    {state.announcements.map((ann) => {
                      const isRead = tenantUnit.readAnnouncementIds.includes(ann.id);
                      return (
                        <article key={ann.id} className="py-4 first:pt-0">
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="text-sm font-semibold text-ink">{ann.title}</h4>
                            {isRead ? (
                              <span className="text-[11px] font-medium text-civic shrink-0">
                                Read
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleMarkAnnouncementRead(ann.id)}
                                className="text-[11px] font-semibold text-civic underline underline-offset-4 shrink-0 cursor-pointer"
                              >
                                Mark Read
                              </button>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                            {ann.body}
                          </p>
                          <p className="mt-2 text-[11px] text-ink-muted/80">{ann.postedAt}</p>
                        </article>
                      );
                    })}
                  </div>
                )}

                {tenantTab === 'repairs' && (
                  <div className="space-y-5">
                    <form
                      onSubmit={handleSubmitTicket}
                      className="space-y-3 p-4 rounded-md bg-canvas border border-hairline"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                        <Wrench className="h-3.5 w-3.5 text-civic" aria-hidden="true" />
                        <span>Report Problem to Management</span>
                      </div>
                      <input
                        type="text"
                        value={ticketTitle}
                        onChange={(e) => setTicketTitle(e.target.value)}
                        placeholder="Issue (e.g. Bathroom hinge loose)"
                        className="w-full rounded-md border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-civic focus:outline-none"
                      />
                      <div className="flex flex-wrap items-center gap-3">
                        <select
                          value={ticketCategory}
                          onChange={(e) =>
                            setTicketCategory(e.target.value as MaintenanceTicket['category'])
                          }
                          className="rounded-md border border-hairline bg-surface px-2.5 py-1.5 text-xs text-ink focus:border-civic focus:outline-none"
                        >
                          <option value="Plumbing">Plumbing</option>
                          <option value="Electrical">Electrical</option>
                          <option value="Gate & Security">Gate & Security</option>
                          <option value="Structural">Structural</option>
                        </select>
                        <label className="inline-flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
                          <input
                            type="checkbox"
                            checked={attachTapSample}
                            onChange={(e) => setAttachTapSample(e.target.checked)}
                            className="rounded border-hairline text-civic focus:ring-civic"
                          />
                          Attach sample photo
                        </label>
                      </div>
                      <textarea
                        rows={2}
                        value={ticketDesc}
                        onChange={(e) => setTicketDesc(e.target.value)}
                        placeholder="Briefly describe what happened..."
                        className="w-full rounded-md border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-civic focus:outline-none resize-none"
                      />
                      <button
                        type="submit"
                        disabled={!ticketTitle.trim()}
                        className="rounded-md bg-civic px-3.5 py-2 text-xs font-medium text-white hover:bg-civic-hover disabled:opacity-40 transition-colors cursor-pointer"
                      >
                        Submit Repair Request
                      </button>
                    </form>

                    <div className="divide-y divide-hairline">
                      {state.tickets
                        .filter((t) => t.unitCode === 'A1')
                        .map((ticket) => (
                          <article key={ticket.id} className="py-3.5">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-semibold text-ink">{ticket.title}</h4>
                              <TicketStatusLabel status={ticket.status} />
                            </div>
                            <p className="text-[11px] text-ink-muted mt-0.5">
                              {ticket.category} · {ticket.reportedAt}
                            </p>
                            {ticket.photoUrl && (
                              <ResilientImage
                                src={ticket.photoUrl}
                                alt={ticket.title}
                                fallbackTitle="Submitted photo"
                                containerClassName="mt-3 h-28 w-44 rounded-md border border-hairline"
                              />
                            )}
                          </article>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ================= M-PESA CHECKOUT MODAL ================= */}
      {mpesaOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mpesa-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 p-4 backdrop-blur-[2px] no-print"
        >
          <div className="w-full max-w-md rounded-lg bg-surface border border-hairline overflow-hidden">
            <div className="px-6 py-4 bg-obsidian text-white flex items-center justify-between">
              <div>
                <h3 id="mpesa-modal-title" className="font-display text-lg">
                  M-Pesa Rent Checkout
                </h3>
                <p className="text-xs text-[#9fb0a5]">
                  Simulated STK Push · Unit A1 · Paybill {INITIAL_ESTATE.paybill}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMpesaOpen(false)}
                aria-label="Close payment window"
                className="text-[#b5c2ba] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmMpesa} className="p-6 space-y-5">
              <div>
                <p className="text-xs font-medium text-ink-muted mb-2">
                  Select unpaid charges to settle
                </p>
                <div className="divide-y divide-hairline border border-hairline rounded-md">
                  {tenantUnit.charges
                    .filter((c) => c.amountDue > c.amountPaid)
                    .map((c) => {
                      const due = c.amountDue - c.amountPaid;
                      const checked = selectedChargeIds.includes(c.id);
                      return (
                        <label
                          key={c.id}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm cursor-pointer hover:bg-canvas"
                        >
                          <span className="flex items-center gap-2.5 text-ink">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleSelectedCharge(c.id)}
                              className="rounded border-hairline text-civic focus:ring-civic"
                            />
                            {c.label}
                          </span>
                          <span className="font-mono tabular-nums text-xs font-medium text-ink">
                            {formatKES(due)}
                          </span>
                        </label>
                      );
                    })}
                </div>
              </div>

              <div>
                <label htmlFor="mpesa-phone" className="block text-xs font-medium text-ink mb-1.5">
                  M-Pesa Phone Number
                </label>
                <input
                  id="mpesa-phone"
                  type="tel"
                  value={mpesaPhone}
                  onChange={(e) => setMpesaPhone(e.target.value)}
                  placeholder="0722418903"
                  className="w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-civic focus:outline-none focus:ring-2 focus:ring-civic/20"
                />
                {mpesaError && (
                  <p className="mt-1.5 text-xs font-medium text-amber-warn">{mpesaError}</p>
                )}
              </div>

              <div className="border-t border-hairline pt-4 space-y-1.5 text-sm">
                <div className="flex justify-between text-ink-muted text-xs">
                  <span>Selected charges</span>
                  <span className="font-mono tabular-nums">{formatKES(mpesaSubtotal)}</span>
                </div>
                <div className="flex justify-between text-ink-muted text-xs">
                  <span>BomaRent convenience fee</span>
                  <span className="font-mono tabular-nums">{formatKES(convenienceFee)}</span>
                </div>
                <div className="flex justify-between font-semibold text-ink pt-2 border-t border-hairline">
                  <span>Total STK Prompt</span>
                  <span className="font-mono tabular-nums text-civic">
                    {formatKES(mpesaTotal)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={mpesaProcessing || mpesaSubtotal <= 0}
                className="w-full rounded-md bg-civic px-4 py-3 text-sm font-semibold text-white hover:bg-civic-hover disabled:opacity-50 transition-colors cursor-pointer"
              >
                {mpesaProcessing
                  ? 'Confirming M-Pesa PIN...'
                  : `Send STK Push (${formatKES(mpesaTotal)})`}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= RECEIPT PREVIEW MODAL ================= */}
      {activeReceipt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="receipt-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-lg bg-surface border border-hairline overflow-hidden printable-receipt">
            <div className="px-6 py-5 border-b border-hairline flex items-start justify-between">
              <div>
                <p className="font-display text-xl font-semibold text-ink" id="receipt-modal-title">
                  BomaRent Official Receipt
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  One Home. Two Sides. Total Transparency.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveReceipt(null)}
                aria-label="Close receipt"
                className="text-ink-muted hover:text-ink no-print cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
                <div>
                  <dt className="text-ink-muted">Estate</dt>
                  <dd className="font-medium text-ink mt-0.5">{INITIAL_ESTATE.name}</dd>
                </div>
                <div className="text-right">
                  <dt className="text-ink-muted">M-Pesa Code</dt>
                  <dd className="font-mono font-semibold text-civic mt-0.5">
                    {activeReceipt.mpesaCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Unit & Tenant</dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {activeReceipt.unitCode} — {activeReceipt.tenantName}
                  </dd>
                </div>
                <div className="text-right">
                  <dt className="text-ink-muted">Date Paid</dt>
                  <dd className="font-mono text-ink mt-0.5">{activeReceipt.paidAt}</dd>
                </div>
              </dl>

              <div className="border-t border-b border-hairline py-3 space-y-2 text-xs">
                {activeReceipt.items.map((item) => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-ink">{item.label}</span>
                    <span className="font-mono tabular-nums text-ink">
                      {formatKES(item.amount)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between text-ink-muted">
                  <span>BomaRent Convenience Fee</span>
                  <span className="font-mono tabular-nums">
                    {formatKES(activeReceipt.convenienceFee)}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-ink">Total Paid</span>
                <span className="font-mono tabular-nums text-2xl font-semibold text-civic">
                  {formatKES(activeReceipt.totalCharged)}
                </span>
              </div>

              <p className="text-[11px] text-ink-muted">
                Mutual proof of payment for {activeReceipt.period}. Recorded simultaneously on both
                Landlord and Tenant ledgers.
              </p>

              <div className="flex items-center gap-3 pt-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-ink px-3.5 py-2.5 text-xs font-medium text-white hover:bg-ink/90 transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadReceipt(activeReceipt)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md border border-hairline px-3.5 py-2.5 text-xs font-medium text-ink hover:bg-mist transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
