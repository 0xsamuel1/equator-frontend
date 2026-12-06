import Link from 'next/link';
import { OnboardingFlow } from '@/components/onboarding-flow';

const trustPoints = [
  ['01', 'Create an RFQ', 'Set your pair, notional, and tenor without noisy screens.'],
  ['02', 'Price together', 'Let qualified desks compete with transparent, comparable quotes.'],
  ['03', 'Settle on Stellar', 'USDC escrow and settlement state remain verifiable on-chain.'],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7 lg:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight text-white">
          equator<span className="text-sky-400">.</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#how-it-works" className="transition hover:text-white">How it works</a>
          <a href="#onboarding" className="transition hover:text-white">Get started</a>
          <Link href="/importer" className="transition hover:text-white">Importer portal</Link>
          <Link href="/desk" className="transition hover:text-white">Desk terminal</Link>
        </div>
        <a href="#onboarding" className="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:border-sky-400 hover:text-sky-300">
          Get started
        </a>
      </nav>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="relative max-w-4xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Built on Stellar Soroban · Testnet ready
          </p>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl">
            Institutional FX hedging, <span className="text-sky-400">without the opacity.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400 sm:text-xl">
            Equator connects corporate importers and OTC liquidity desks to negotiate transparent FX forwards, lock USDC collateral, and settle with an on-chain audit trail.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#onboarding" className="rounded-xl bg-sky-500 px-6 py-3.5 text-center font-semibold text-white shadow-lg shadow-sky-900/30 transition hover:bg-sky-400">
              Find your workspace
            </a>
            <Link href="/importer" className="rounded-xl border border-slate-700 px-6 py-3.5 text-center font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-900">
              Explore importer portal →
            </Link>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto grid w-full max-w-6xl gap-4 px-6 pb-24 md:grid-cols-3 lg:px-8">
        {trustPoints.map(([number, title, description]) => (
          <article key={number} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            <span className="text-sm font-semibold text-sky-400">{number}</span>
            <h2 className="mt-8 text-xl font-semibold text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
          </article>
        ))}
      </section>

      <OnboardingFlow />

      <footer className="border-t border-slate-800 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>Equator Finance · Transparent forwards for emerging markets</span>
          <span>USDC settlement powered by Stellar</span>
        </div>
      </footer>
    </main>
  );
}
