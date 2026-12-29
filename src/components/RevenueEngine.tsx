import { useState } from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { formatKES } from '../data/bomarentData';

interface ScenarioPreset {
  id: string;
  label: string;
  landlords: number;
  avgSubscription: number;
  tenants: number;
  govUnits: number;
}

const PRESETS: ScenarioPreset[] = [
  {
    id: 'pilot',
    label: 'Eldoret Pilot',
    landlords: 100,
    avgSubscription: 1499,
    tenants: 2500,
    govUnits: 0,
  },
  {
    id: 'regional',
    label: 'Regional Scale',
    landlords: 1000,
    avgSubscription: 1999,
    tenants: 100000,
    govUnits: 18000,
  },
  {
    id: 'national',
    label: 'Affordable Housing Scale',
    landlords: 5000,
    avgSubscription: 1999,
    tenants: 1000000,
    govUnits: 280000,
  },
];

const CYCLE_STEPS = [
  { num: '01', title: 'Tenant Pays Rent', detail: 'M-Pesa STK push settled in under 30 seconds' },
  { num: '02', title: 'BomaRent Collects', detail: 'Auto-allocated to rent, water, garbage, security' },
  { num: '03', title: 'Landlord Receives', detail: 'Direct settlement with live estate balance' },
  { num: '04', title: 'Instant Receipt', detail: 'Verifiable PDF proof archived on both sides' },
  { num: '05', title: 'Next Month Repeats', detail: 'Recurring toll gate every single month' },
];

export function RevenueEngine() {
  const [activePreset, setActivePreset] = useState<string>('regional');
  const [landlords, setLandlords] = useState<number>(1000);
  const [avgSubscription, setAvgSubscription] = useState<number>(1999);
  const [tenants, setTenants] = useState<number>(100000);
  const [includeGovContract, setIncludeGovContract] = useState<boolean>(false);
  const [govUnits, setGovUnits] = useState<number>(18000);

  const feePerPayment = 30;
  const govRatePerUnit = 25;

  const subscriptionMRR = landlords * avgSubscription;
  const transactionMRR = tenants * feePerPayment;
  const govMRR = includeGovContract ? govUnits * govRatePerUnit : 0;
  const totalMRR = subscriptionMRR + transactionMRR + govMRR;
  const totalARR = totalMRR * 12;

  const subPct = totalMRR > 0 ? (subscriptionMRR / totalMRR) * 100 : 0;
  const txPct = totalMRR > 0 ? (transactionMRR / totalMRR) * 100 : 0;
  const govPct = totalMRR > 0 ? (govMRR / totalMRR) * 100 : 0;

  function applyPreset(preset: ScenarioPreset) {
    setActivePreset(preset.id);
    setLandlords(preset.landlords);
    setAvgSubscription(preset.avgSubscription);
    setTenants(preset.tenants);
    if (preset.govUnits > 0) {
      setIncludeGovContract(true);
      setGovUnits(preset.govUnits);
    } else {
      setIncludeGovContract(false);
      setGovUnits(0);
    }
  }

  return (
    <section
      id="economics"
      className="bg-obsidian text-[#eef3ef] py-20 lg:py-28 border-t border-obsidian-border"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#86efac] tracking-wide mb-3">
            05. Revolving Business Model
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-tight text-white">
            The toll gate for rent in Kenya
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#b5c2ba] max-w-2xl">
            BomaRent is not a one-time software sale. Rent must be paid every month, so every month
            subscriptions keep the platform profitable while the KES 30 transaction engine compounds
            at national scale.
          </p>
        </div>

        {/* Monthly Cycle Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-obsidian-border border border-obsidian-border rounded-lg overflow-hidden">
          {CYCLE_STEPS.map((step, index) => (
            <div key={step.num} className="bg-obsidian-surface p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-mono text-[#86efac] mb-3">
                <span>{step.num}</span>
                {index < CYCLE_STEPS.length - 1 ? (
                  <ArrowRight className="h-3.5 w-3.5 text-[#5b6f62]" aria-hidden="true" />
                ) : (
                  <RefreshCw className="h-3.5 w-3.5 text-[#86efac]" aria-hidden="true" />
                )}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9fb0a5]">{step.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Calculator + Three Revenue Streams */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 bg-obsidian-surface border border-obsidian-border rounded-lg p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-obsidian-border">
              <div>
                <h3 className="font-display text-xl text-white">Interactive Revenue Model</h3>
                <p className="text-xs text-[#9fb0a5] mt-1">
                  Adjust landlords, active tenants, or load a milestone preset.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-obsidian rounded-md border border-obsidian-border">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activePreset === preset.id
                        ? 'bg-[#86efac] text-[#0e1511]'
                        : 'text-[#b5c2ba] hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 space-y-8">
              {/* Stream 1: Subscriptions */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <label htmlFor="slider-landlords" className="text-sm font-medium text-white">
                    Paying Landlords (Subscription Tier)
                  </label>
                  <span className="font-mono tabular-nums text-sm text-[#86efac]">
                    {landlords.toLocaleString('en-KE')} landlords
                  </span>
                </div>
                <input
                  id="slider-landlords"
                  type="range"
                  min={50}
                  max={10000}
                  step={50}
                  value={landlords}
                  onChange={(e) => {
                    setActivePreset('custom');
                    setLandlords(Number(e.target.value));
                  }}
                  className="civic-slider"
                />
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    { label: 'Starter · KES 999 (10 units)', value: 999 },
                    { label: 'Growth · KES 1,999 (30 units)', value: 1999 },
                    { label: 'Pro · KES 3,999 (Unlimited)', value: 3999 },
                  ].map((tier) => (
                    <button
                      key={tier.value}
                      type="button"
                      onClick={() => {
                        setActivePreset('custom');
                        setAvgSubscription(tier.value);
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                        avgSubscription === tier.value
                          ? 'border-[#86efac] bg-[#86efac]/10 text-[#86efac]'
                          : 'border-obsidian-border text-[#9fb0a5] hover:border-[#4b6153] hover:text-white'
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stream 2: Transactions */}
              <div className="pt-6 border-t border-obsidian-border">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <label htmlFor="slider-tenants" className="text-sm font-medium text-white">
                    Monthly Rent Payments (KES 30 fee each)
                  </label>
                  <span className="font-mono tabular-nums text-sm text-[#86efac]">
                    {tenants.toLocaleString('en-KE')} tenants
                  </span>
                </div>
                <input
                  id="slider-tenants"
                  type="range"
                  min={1000}
                  max={1000000}
                  step={1000}
                  value={tenants}
                  onChange={(e) => {
                    setActivePreset('custom');
                    setTenants(Number(e.target.value));
                  }}
                  className="civic-slider"
                />
                <div className="mt-2 flex justify-between text-[11px] font-mono text-[#7c9084] tabular-nums">
                  <span>1,000</span>
                  <span>100,000</span>
                  <span>500,000</span>
                  <span>1,000,000</span>
                </div>
              </div>

              {/* Stream 3: Government & Enterprise */}
              <div className="pt-6 border-t border-obsidian-border">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-white">
                      Government & Enterprise Estate Contract
                    </p>
                    <p className="text-xs text-[#9fb0a5] mt-1">
                      Illustrative KES 25/unit/month licensing for national Affordable Housing
                      estates post-allocation.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={includeGovContract}
                    onClick={() => {
                      setActivePreset('custom');
                      setIncludeGovContract((prev) => !prev);
                      if (!includeGovContract && govUnits === 0) setGovUnits(18000);
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                      includeGovContract ? 'bg-[#86efac]' : 'bg-[#25332b]'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 rounded-full bg-[#0e1511] transition-transform ${
                        includeGovContract ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {includeGovContract && (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-2">
                      <label htmlFor="slider-gov" className="text-[#b5c2ba]">
                        Managed public housing units
                      </label>
                      <span className="font-mono tabular-nums text-[#86efac]">
                        {govUnits.toLocaleString('en-KE')} units
                      </span>
                    </div>
                    <input
                      id="slider-gov"
                      type="range"
                      min={18000}
                      max={313000}
                      step={5000}
                      value={govUnits}
                      onChange={(e) => {
                        setActivePreset('custom');
                        setGovUnits(Number(e.target.value));
                      }}
                      className="civic-slider"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-5 bg-obsidian-surface border border-obsidian-border rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#9fb0a5]">Projected Monthly Recurring Revenue</p>
              <p className="mt-2 font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                {formatKES(totalMRR)}
              </p>
              <p className="mt-2 text-xs text-[#86efac] font-mono tabular-nums">
                Annualized Run Rate: {formatKES(totalARR)}
              </p>

              {/* Stacked Composition Bar */}
              <div className="mt-7">
                <div className="h-3 w-full rounded-sm overflow-hidden flex bg-obsidian">
                  <div
                    style={{ width: `${subPct}%` }}
                    className="bg-[#34d399] transition-all duration-300"
                    title="Landlord Subscriptions"
                  />
                  <div
                    style={{ width: `${txPct}%` }}
                    className="bg-[#86efac] transition-all duration-300"
                    title="Transaction Engine"
                  />
                  {includeGovContract && (
                    <div
                      style={{ width: `${govPct}%` }}
                      className="bg-[#e2e8f0] transition-all duration-300"
                      title="Government Estate Contract"
                    />
                  )}
                </div>
              </div>

              {/* Line Item Breakdown */}
              <dl className="mt-6 divide-y divide-obsidian-border text-sm">
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-[#c6d2ca]">
                    <span className="h-2.5 w-2.5 rounded-xs bg-[#34d399] shrink-0" aria-hidden="true" />
                    Landlord Subscriptions
                  </dt>
                  <dd className="font-mono tabular-nums text-white text-right">
                    {formatKES(subscriptionMRR)}
                    <span className="block text-[11px] text-[#7c9084]">
                      {subPct.toFixed(0)}% of MRR
                    </span>
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2.5 text-[#c6d2ca]">
                    <span className="h-2.5 w-2.5 rounded-xs bg-[#86efac] shrink-0" aria-hidden="true" />
                    KES 30 Transaction Engine
                  </dt>
                  <dd className="font-mono tabular-nums text-white text-right">
                    {formatKES(transactionMRR)}
                    <span className="block text-[11px] text-[#7c9084]">
                      {txPct.toFixed(0)}% of MRR
                    </span>
                  </dd>
                </div>
                {includeGovContract && (
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2.5 text-[#c6d2ca]">
                      <span className="h-2.5 w-2.5 rounded-xs bg-[#e2e8f0] shrink-0" aria-hidden="true" />
                      Gov. & Enterprise License
                    </dt>
                    <dd className="font-mono tabular-nums text-white text-right">
                      {formatKES(govMRR)}
                      <span className="block text-[11px] text-[#7c9084]">
                        {govPct.toFixed(0)}% of MRR
                      </span>
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-obsidian-border">
              <p className="text-xs font-medium text-white mb-2">Strategic Exit & Return Paths</p>
              <p className="text-xs leading-relaxed text-[#9fb0a5]">
                Recurring monthly dividends from SaaS + payment flow; strategic acquisition by a
                Kenyan bank, telco, or PropTech group; or a long-term national management contract
                for Affordable Housing estates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
