export default function Wallet({ account, shortAccount, tokenBalance }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-200">
            Wallet
          </div>
          <h2 className="mt-3 text-xl font-semibold text-white">Connected account</h2>
          <p className="mt-1 text-sm text-slate-300">Your MetaMask wallet is linked to the dApp.</p>
        </div>

        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-200">
          Active
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Wallet address</div>
        <div className="mt-2 font-mono text-sm text-slate-100 break-all">{shortAccount || account}</div>
      </div>

      <div className="mt-4 rounded-2xl bg-gradient-to-r from-indigo-500/15 via-violet-500/15 to-cyan-400/15 p-[1px]">
        <div className="rounded-2xl bg-slate-950/70 px-4 py-3">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Token balance</div>
          <div className="mt-1 text-lg font-semibold text-white">{tokenBalance}</div>
        </div>
      </div>
    </div>
  );
}