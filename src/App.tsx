import { ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { DualSidedSandbox } from './components/DualSidedSandbox';
import { RevenueEngine } from './components/RevenueEngine';
import { GuidanceRequestSection } from './components/GuidanceRequestSection';
import {
  BOMA_YANGU_MILESTONES,
  KENYA_HOUSING_STATS,
  MEDIA_ASSETS,
} from './data/bomarentData';

const HOUSING_DATA_BARS = [
  {
    label: 'Urban households paying rent',
    value: '72.3%',
    pct: 72.3,
    note: 'KNBS 2023/24 Kenya Housing Survey (rural: 8.9%)',
  },
  {
    label: 'Nairobi households paying rent',
    value: '88.8%',
    pct: 88.8,
    note: 'Nearly 9 in 10 Nairobi households live as tenants',
  },
  {
    label: 'Urban rent paid via M-Pesa',
    value: '90%+',
    pct: 92,
    note: 'Digital money rails already dominate monthly collection',
  },
  {
    label: 'Tenants without a written lease',
    value: '71.8%',
    pct: 71.8,
    note: 'High informality driving preventable rent disputes',
  },
  {
    label: 'Agents using rent collection software',
    value: '47.2%',
    pct: 47.2,
    note: 'Over half still rely on SMS, paper, and spreadsheets',
  },
];

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-canvas text-ink">
      <Header />

      <main>
        {/* ================= HERO SECTION ================= */}
        <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Editorial Copy */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
              <div>
                <p className="text-xs font-medium text-ink-muted tracking-wide">
                  Executive Brief · State Department for Housing & Urban Development
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.4rem,4.4vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.02em] text-ink">
                  Boma Yangu gave Kenyans a house. BomaRent manages life inside it.
                </h1>

                <p className="mt-6 text-base sm:text-lg leading-relaxed text-ink-muted max-w-xl">
                  One home, two sides, total transparency. Over 90% of urban rent already moves
                  through M-Pesa, yet millions of Kenyan tenants and landlords still settle disputes
                  with screenshots and paper notebooks.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <a
                    href="#live-demo"
                    className="inline-flex items-center gap-2 rounded-md bg-civic px-5 py-3 text-sm font-medium text-white hover:bg-civic-hover transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-civic"
                  >
                    <span>Explore Live System</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#the-memo"
                    className="text-sm font-medium text-ink hover:text-civic underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
                  >
                    Read the Memorandum
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-hairline flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                <span>Prepared for PS Charles Hinga, CBS</span>
                <span aria-hidden="true">·</span>
                <span>Treavor Kiprop, Founder</span>
                <span aria-hidden="true">·</span>
                <span>Eldoret, Kenya</span>
              </div>
            </div>

            {/* Hero Architectural Photograph */}
            <div className="lg:col-span-6">
              <div className="h-full flex flex-col">
                <ResilientImage
                  src={MEDIA_ASSETS.heroEstate}
                  alt="Modern Kenyan affordable housing courtyard estate illuminated by golden hour sunlight in Nairobi"
                  fallbackTitle="Modern Kenyan Affordable Housing"
                  loading="eager"
                  containerClassName="flex-1 min-h-[300px] lg:min-h-[440px] rounded-lg border border-hairline"
                  className="h-full w-full object-cover"
                />
                <p className="mt-2.5 text-xs text-ink-muted">
                  Post-allocation residential courtyard — representing the daily estate operations
                  BomaRent is built to sustain.
                </p>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Verified KPI Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline">
            {KENYA_HOUSING_STATS.map((stat) => (
              <div key={stat.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <p className="font-mono tabular-nums text-3xl font-semibold tracking-tight text-ink">
                  {stat.figure}
                </p>
                <p className="mt-1.5 text-sm font-medium text-ink">{stat.label}</p>
                <p className="mt-1 text-xs text-ink-muted">{stat.context}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 01. THE GAP & KNBS DATA ================= */}
        <section id="the-gap" className="bg-surface py-20 lg:py-28 border-t border-hairline">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-civic tracking-wide mb-3">
                  01. Why This Cannot Wait
                </p>
                <h2 className="font-display text-3xl sm:text-4xl leading-[1.12] tracking-tight text-ink">
                  The money went digital. The record-keeping stayed on paper.
                </h2>
                <p className="mt-5 text-[15px] leading-[1.7] text-ink-muted">
                  Kenya is a nation of tenants. Across 4.64 million rented households, annual housing
                  demand stands at 200,000 new units while formal supply delivers roughly 50,000 —
                  leaving a persistent 2 million unit deficit.
                </p>
                <p className="mt-4 text-[15px] leading-[1.7] text-ink-muted">
                  That is not opinion; it is documented by the Kenya National Bureau of Statistics.
                  BomaRent closes the operational gap between mobile money payment and trustworthy
                  proof.
                </p>

                {/* Supply vs Demand Micro-Comparison */}
                <div className="mt-8 p-5 rounded-lg bg-canvas border border-hairline">
                  <p className="text-xs font-medium text-ink mb-4">
                    Annual Urban Housing Supply vs. Demand (Units)
                  </p>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-ink-muted">Annual demand needed</span>
                        <span className="font-mono tabular-nums font-medium text-ink">200,000</span>
                      </div>
                      <div className="h-2.5 w-full bg-mist rounded-xs overflow-hidden">
                        <div className="h-full bg-ink w-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-ink-muted">Historical formal supply</span>
                        <span className="font-mono tabular-nums font-medium text-civic">~50,000</span>
                      </div>
                      <div className="h-2.5 w-full bg-mist rounded-xs overflow-hidden">
                        <div className="h-full bg-civic w-1/4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Evidence Bars */}
              <div className="lg:col-span-7">
                <div className="divide-y divide-hairline border-t border-b border-hairline">
                  {HOUSING_DATA_BARS.map((row) => (
                    <div key={row.label} className="py-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-sm sm:text-base font-medium text-ink">{row.label}</h3>
                        <span className="font-mono tabular-nums text-xl font-semibold text-ink shrink-0">
                          {row.value}
                        </span>
                      </div>
                      <div className="mt-3 h-2 w-full bg-mist rounded-xs overflow-hidden">
                        <div
                          className="h-full bg-civic transition-all duration-500"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-ink-muted">{row.note}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-ink-muted">
                  Sources: KNBS 2023/24 Kenya Housing Survey, World Bank Kenya Economic Update, and
                  State Department for Housing sector reports.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 02. THE OLD WAY VS SHARED TRUTH ================= */}
        <section className="bg-canvas py-20 lg:py-28 border-t border-hairline">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-civic tracking-wide mb-3">
                    02. The Problem Today
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl leading-[1.12] tracking-tight text-ink">
                    Fifteen houses. Fifteen SMS texts. Zero proof.
                  </h2>
                  <p className="mt-5 text-[15px] leading-[1.7] text-ink-muted">
                    Every end-month in private estates across Eldoret, Kisumu, Mombasa, and Nairobi,
                    the same argument repeats. Multiply one disputed notebook by 1,000 estates — or
                    by Affordable Housing nationwide — and daily administration breaks down.
                  </p>

                  {/* Contrast Table */}
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-hairline pt-8">
                    <div>
                      <h3 className="text-xs font-semibold text-amber-warn mb-3">The Old Way</h3>
                      <ul className="space-y-2.5 text-sm text-ink-muted leading-relaxed">
                        <li>Handwritten rent notebooks and lost SMS confirmations</li>
                        <li>&ldquo;I paid water — did I pay garbage?&rdquo; disputes</li>
                        <li>Paper notices taped to the security gate</li>
                        <li>Phone calls over broken taps with no photo log</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-civic mb-3">The BomaRent Way</h3>
                      <ul className="space-y-2.5 text-sm text-ink leading-relaxed">
                        <li>One itemized bill shared by landlord and tenant</li>
                        <li>M-Pesa payment with instant PDF receipt</li>
                        <li>Digital noticeboard with verified read receipts</li>
                        <li>Photo maintenance requests tracked until Fixed</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-hairline">
                  <p className="font-display italic text-xl text-ink leading-snug">
                    &ldquo;Tenant cannot say I didn&rsquo;t know. Landlord cannot say you
                    didn&rsquo;t pay.&rdquo;
                  </p>
                </div>
              </div>

              {/* Documentary Photo Stack */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
                <div className="flex flex-col">
                  <ResilientImage
                    src={MEDIA_ASSETS.oldWayLedger}
                    alt="Handwritten paper rent ledger notebook next to a smartphone on a timber desk"
                    fallbackTitle="Manual Rent Ledger"
                    containerClassName="flex-1 min-h-[260px] rounded-lg border border-hairline"
                  />
                  <p className="mt-2 text-xs text-ink-muted">
                    Paper notebooks & fragmented SMS logs
                  </p>
                </div>
                <div className="flex flex-col">
                  <ResilientImage
                    src={MEDIA_ASSETS.eldoretFlats}
                    alt="Modern three-story private apartment building in the Eldoret highlands with forest green architectural trim"
                    fallbackTitle="Eldoret Private Estate"
                    containerClassName="flex-1 min-h-[260px] rounded-lg border border-hairline"
                  />
                  <p className="mt-2 text-xs text-ink-muted">
                    Private estate model · Eldoret Highlands
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 03. INTERACTIVE DUAL-SIDED SANDBOX ================= */}
        <DualSidedSandbox />

        {/* ================= 04. BOMA YANGU & AFFORDABLE HOUSING FIT ================= */}
        <section id="boma-yangu" className="bg-surface py-20 lg:py-28 border-t border-hairline">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-civic tracking-wide mb-3">
                04. National Alignment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] leading-[1.12] tracking-tight text-ink">
                Built to sit directly beside Boma Yangu
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted max-w-2xl">
                Boma Yangu registers citizens, mobilizes savings, and allocates keys. BomaRent takes
                over the morning after allocation — managing rent or tenant-purchase instalments,
                utilities, notices, and maintenance with equal transparency for government and
                resident.
              </p>
            </div>

            {/* Clean Two-Phase Progression */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 border border-hairline rounded-lg overflow-hidden">
              <div className="p-7 sm:p-8 bg-canvas md:border-r border-b md:border-b-0 border-hairline">
                <p className="text-xs font-medium text-ink-muted">Phase 1 · Allocation Platform</p>
                <h3 className="font-display text-2xl text-ink mt-2">Boma Yangu</h3>
                <p className="mt-3 text-sm font-medium text-ink">
                  Register · Save · Get Allocated
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Already guiding over 1.37 million registered citizens into structured savings and
                  integrated estates including Mukuru, Eldoret Pioneer, and Machakos.
                </p>
              </div>
              <div className="p-7 sm:p-8 bg-civic-soft/40">
                <p className="text-xs font-medium text-civic">Phase 2 · Post-Allocation System</p>
                <h3 className="font-display text-2xl text-ink mt-2">BomaRent</h3>
                <p className="mt-3 text-sm font-medium text-civic">
                  Pay · Live · Maintain · Prove
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Start with private landlords today. Scale seamlessly across county and national
                  Affordable Housing estates tomorrow with one unified resident ledger.
                </p>
              </div>
            </div>

            {/* Integrated Community Image + Live Programme Milestones */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col">
                <ResilientImage
                  src={MEDIA_ASSETS.bomaYanguCommunity}
                  alt="Integrated East African urban residential community with landscaped courtyard, walkways, and ground-floor retail shops"
                  fallbackTitle="Integrated Affordable Housing Community"
                  containerClassName="flex-1 min-h-[280px] lg:min-h-[380px] rounded-lg border border-hairline"
                />
                <p className="mt-2.5 text-xs text-ink-muted">
                  Integrated estate communities combine homes, ECDE centres, retail strips, and
                  shared services — all requiring transparent monthly management.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between">
                <div className="divide-y divide-hairline border-t border-b border-hairline">
                  {BOMA_YANGU_MILESTONES.map((item) => (
                    <div key={item.label} className="py-5">
                      <p className="font-mono tabular-nums text-2xl font-semibold text-ink">
                        {item.figure}
                      </p>
                      <p className="text-sm font-medium text-ink mt-1">{item.label}</p>
                      <p className="text-xs text-ink-muted mt-0.5">{item.note}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-ink-muted">
                  Public milestones reported by the State Department for Housing and Urban
                  Development & Boma Yangu portal (2025–2026).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 05. REVOLVING REVENUE ENGINE ================= */}
        <RevenueEngine />

        {/* ================= 06. EXECUTIVE MEMORANDUM & GUIDANCE ================= */}
        <GuidanceRequestSection />
      </main>

      {/* ================= QUIET FOOTER ================= */}
      <footer className="border-t border-hairline bg-surface py-12 no-print">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-display text-lg font-semibold text-ink">BomaRent</p>
              <p className="text-xs text-ink-muted mt-1">
                One Home. Two Sides. Total Transparency. · Eldoret, Kenya
              </p>
            </div>
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6 text-xs font-medium text-ink-muted"
            >
              <a href="#the-gap" className="hover:text-ink transition-colors">
                The Gap
              </a>
              <a href="#live-demo" className="hover:text-ink transition-colors">
                Live Demo
              </a>
              <a href="#boma-yangu" className="hover:text-ink transition-colors">
                Boma Yangu
              </a>
              <a href="#economics" className="hover:text-ink transition-colors">
                Economics
              </a>
              <a href="#the-memo" className="hover:text-ink transition-colors">
                The Memo
              </a>
            </nav>
          </div>
          <div className="mt-8 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-ink-muted">
            <p>
              Prepared by Treavor Kiprop, Founder of BomaRent, for policy review and guidance.
            </p>
            <p>
              Interactive sandbox simulates M-Pesa STK push and receipt generation locally in your
              browser.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
