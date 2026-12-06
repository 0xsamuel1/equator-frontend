'use client';

import Link from 'next/link';
import { useState } from 'react';

type Persona = 'importer' | 'desk';

const personaCopy = {
  importer: {
    label: 'Corporate importer',
    description: 'Create an RFQ, compare institutional quotes, and fund a Soroban escrow from one calm, auditable workspace.',
    href: '/importer',
    cta: 'Open importer portal',
  },
  desk: {
    label: 'OTC liquidity desk',
    description: 'See live importer demand, price the risk you understand, and fund matched forwards with a clear on-chain trail.',
    href: '/desk',
    cta: 'Open desk terminal',
  },
} satisfies Record<Persona, { label: string; description: string; href: string; cta: string }>;

export function OnboardingFlow() {
  const [persona, setPersona] = useState<Persona | null>(null);
  const [step, setStep] = useState(1);
  const [company, setCompany] = useState('');
  const [pair, setPair] = useState('NGN/USD');
  const [wallet, setWallet] = useState('');
  const selected = persona ? personaCopy[persona] : null;
  const canContinue = step === 1 ? Boolean(persona) : step === 2 ? company.trim().length > 1 : wallet.trim().length > 20;
  const stepClass = (index: number) => step > index ? 'border-emerald-400 bg-emerald-400/10 text-emerald-300' : step === index ? 'border-sky-400 bg-sky-400/10 text-sky-300' : 'border-slate-700 text-slate-500';
  const reset = () => { setPersona(null); setStep(1); setCompany(''); setPair('NGN/USD'); setWallet(''); };

  return (
    <section id="onboarding" className="mx-auto w-full max-w-6xl px-6 pb-24 lg:px-8">
      <div className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-sky-950/20 md:p-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">Start in three steps</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">A focused workspace for every side of the trade.</h2>
            <p className="mt-4 max-w-md text-slate-400">Tell us how you participate. We will take you directly to the tools that fit your workflow.</p>
          </div>
          <ol className="space-y-5">
            {['Choose your workspace', 'Add your trading context', 'Connect and start'].map((label, index) => (
              <li key={label} className="flex items-center gap-4">
                <span className={'flex h-9 w-9 items-center justify-center rounded-full border text-sm font-bold ' + stepClass(index + 1)}>{step > index + 1 ? '✓' : index + 1}</span>
                <span className={step === index + 1 ? 'text-white' : 'text-slate-500'}>{label}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6 md:p-8">
          {step === 1 && (
            <div>
              <p className="text-sm text-slate-400">I am joining as a…</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {(Object.keys(personaCopy) as Persona[]).map((key) => {
                  const item = personaCopy[key];
                  const active = persona === key;
                  return (
                    <button type="button" key={key} onClick={() => setPersona(key)} className={'rounded-2xl border p-5 text-left transition ' + (active ? 'border-sky-400 bg-sky-400/10' : 'border-slate-800 bg-slate-900 hover:border-slate-600')} aria-pressed={active}>
                      <span className="text-2xl">{key === 'importer' ? '⌁' : '◈'}</span>
                      <h3 className="mt-4 font-semibold text-white">{item.label}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && selected && (
            <div>
              <p className="text-sm text-slate-400">Personalise your {selected.label.toLowerCase()} workspace.</p>
              <label className="mt-6 block text-sm font-medium text-slate-300" htmlFor="company-name">Company or desk name</label>
              <input id="company-name" value={company} onChange={(event) => setCompany(event.target.value)} placeholder={persona === 'importer' ? 'Acme Imports Ltd.' : 'Northstar OTC Desk'} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none ring-sky-400 focus:ring-2" />
              <label className="mt-5 block text-sm font-medium text-slate-300" htmlFor="currency-pair">First currency pair</label>
              <select id="currency-pair" value={pair} onChange={(event) => setPair(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none ring-sky-400 focus:ring-2">
                <option>NGN/USD</option><option>ARS/USD</option><option>COP/USD</option><option>BRL/USD</option>
              </select>
            </div>
          )}

          {step === 3 && selected && (
            <div>
              <p className="text-sm text-slate-400">One last step before you enter your workspace.</p>
              <h3 className="mt-4 text-2xl font-bold text-white">{selected.label}</h3>
              <p className="mt-2 text-sm text-slate-400">{company} · {pair}</p>
              <label className="mt-7 block text-sm font-medium text-slate-300" htmlFor="wallet-address">Stellar wallet address</label>
              <input id="wallet-address" value={wallet} onChange={(event) => setWallet(event.target.value)} placeholder="G…" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 font-mono text-sm text-white outline-none ring-sky-400 focus:ring-2" />
              <p className="mt-3 text-xs leading-5 text-slate-500">You can connect Freighter from the portal. This address only helps us prepare your workspace.</p>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            {step > 1 ? <button type="button" onClick={() => setStep(step - 1)} className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-400 hover:text-white">Back</button> : <span />}
            {step < 3 ? (
              <button type="button" disabled={!canContinue} onClick={() => setStep(step + 1)} className="rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-500">Continue</button>
            ) : (
              <Link href={selected?.href ?? '/'} className={'rounded-xl px-5 py-3 text-sm font-semibold transition ' + (canContinue ? 'bg-sky-500 text-white hover:bg-sky-400' : 'pointer-events-none bg-slate-700 text-slate-500')}>{selected?.cta ?? 'Continue'}</Link>
            )}
          </div>
          {step === 3 && <button type="button" onClick={reset} className="mt-4 w-full text-center text-xs text-slate-600 hover:text-slate-400">Start over</button>}
        </div>
      </div>
    </section>
  );
}
