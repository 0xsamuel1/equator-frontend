'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { connectFreighter, formatAddress, formatCurrency } from '@/lib/stellar';
import { getRfqSocket } from '@/lib/socket';

interface RFQItem {
  id: string;
  importerAddress: string;
  currencyPair: string;
  notionalUsd: number;
  maturityDays: number;
  status: string;
}

export default function DeskTerminal() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [rfqs, setRfqs] = useState<RFQItem[]>([]);
  const [selectedRfq, setSelectedRfq] = useState<RFQItem | null>(null);
  const [strikeRate, setStrikeRate] = useState<number>(1550);
  const [premiumPercent, setPremiumPercent] = useState<number>(2.5);

  useEffect(() => {
    const socket = getRfqSocket();

    socket.emit('get_open_rfqs', (openRfqs: RFQItem[]) => {
      if (Array.isArray(openRfqs)) {
        setRfqs(openRfqs);
      }
    });

    socket.on('rfq_broadcast', (newRfq: RFQItem) => {
      setRfqs((prev) => [newRfq, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleConnectWallet = async () => {
    const pubKey = await connectFreighter();
    if (pubKey) {
      setWalletAddress(pubKey);
    }
  };

  const handleOpenQuoteModal = (rfq: RFQItem) => {
    setSelectedRfq(rfq);
    if (rfq.currencyPair === 'NGN/USD') setStrikeRate(1550);
    else if (rfq.currencyPair === 'ARS/USD') setStrikeRate(950);
    else setStrikeRate(4000);
  };

  const handleSubmitQuote = () => {
    if (!selectedRfq) return;
    const socket = getRfqSocket();

    const payload = {
      rfqId: selectedRfq.id,
      deskAddress: walletAddress || 'GCD...DESK_DEFAULT',
      strikeRate,
      premiumPercent,
      deskMarginUsd: Math.round(selectedRfq.notionalUsd * 0.1),
    };

    socket.emit('submit_quote', payload, () => {
      setSelectedRfq(null);
      alert(`Quote submitted for ${selectedRfq.currencyPair} at strike ${strikeRate}!`);
    });
  };

  return (
    <div className="min-h-screen p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-white">OTC Market Maker Terminal</h1>
          <p className="text-slate-400 text-sm">Quote RFQs and manage institutional liquidity</p>
        </div>
        <div className="flex items-center gap-4">
          {walletAddress ? (
            <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-sky-400 font-mono text-xs">
              🔵 Desk: {formatAddress(walletAddress)}
            </div>
          ) : (
            <button
              onClick={handleConnectWallet}
              className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-md transition-all"
            >
              Connect Desk Wallet
            </button>
          )}
          <Link href="/" className="text-slate-400 hover:text-white text-sm">
            ← Home
          </Link>
        </div>
      </div>

      <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h2 className="text-xl font-semibold text-white">Live RFQ Order Flow</h2>
        {rfqs.length === 0 ? (
          <div className="text-slate-500 text-sm text-center py-12 border border-dashed border-slate-800 rounded-xl">
            Waiting for live RFQs broadcasted by importers...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
              <thead className="bg-slate-950 text-slate-300 uppercase text-xs">
                <tr>
                  <th className="p-3">RFQ ID</th>
                  <th className="p-3">Importer</th>
                  <th className="p-3">Pair</th>
                  <th className="p-3">Notional (USDC)</th>
                  <th className="p-3">Maturity</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {rfqs.map((rfq) => (
                  <tr key={rfq.id} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                    <td className="p-3 font-mono text-sky-400">{rfq.id}</td>
                    <td className="p-3 font-mono text-xs">{formatAddress(rfq.importerAddress)}</td>
                    <td className="p-3 font-semibold text-white">{rfq.currencyPair}</td>
                    <td className="p-3">{formatCurrency(rfq.notionalUsd)}</td>
                    <td className="p-3">{rfq.maturityDays} Days</td>
                    <td className="p-3 text-emerald-400 font-semibold">{rfq.status}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleOpenQuoteModal(rfq)}
                        className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-xs font-semibold shadow transition-all"
                      >
                        Quote Rate
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedRfq && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-md w-full space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Submit Quote for {selectedRfq.currencyPair}</h3>
              <button
                onClick={() => setSelectedRfq(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-950 p-3 rounded-lg text-xs space-y-1 text-slate-400">
                <div>Notional: <span className="text-white font-semibold">{formatCurrency(selectedRfq.notionalUsd)}</span></div>
                <div>Tenor: <span className="text-white font-semibold">{selectedRfq.maturityDays} Days</span></div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Quoted Strike Rate</label>
                <input
                  type="number"
                  value={strikeRate}
                  onChange={(e) => setStrikeRate(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Premium Fee (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={premiumPercent}
                  onChange={(e) => setPremiumPercent(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedRfq(null)}
                  className="w-1/2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-sm"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmitQuote}
                  className="w-1/2 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm shadow-lg transition-all"
                >
                  Submit Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
