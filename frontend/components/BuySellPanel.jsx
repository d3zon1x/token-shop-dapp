export default function BuySellPanel({ buyAmount, setBuyAmount, buyTokens, approveTokens, sellTokens, disabled }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Trading actions
          </div>
          <h2 className="mt-3 text-xl font-semibold text-white">Buy / Approve / Sell</h2>
          <p className="mt-1 text-sm text-slate-300">
            Sell requires approval first because the shop must be allowed to transfer tokens from your wallet.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300">
          Single input flow
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">Token amount</label>
          <input
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
            value={buyAmount}
            onChange={(e) => setBuyAmount(e.target.value)}
            placeholder="10"
          />
          <p className="mt-2 text-xs text-slate-400">Enter the token amount you want to buy or sell. Approve is needed before selling.</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <button
            className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${disabled ? 'cursor-not-allowed bg-slate-700 text-slate-400' : 'bg-gradient-to-r from-indigo-500 to-cyan-400 text-white shadow-lg shadow-cyan-500/20 hover:-translate-y-0.5 hover:shadow-cyan-500/30'}`}
            onClick={buyTokens}
            disabled={disabled}
          >
            Buy tokens
          </button>

          <button
            className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${disabled ? 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-500' : 'border border-amber-400/30 bg-amber-400/10 text-amber-100 hover:bg-amber-400/20'}`}
            onClick={approveTokens}
            disabled={disabled}
          >
            Approve
          </button>

          <button
            className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${disabled ? 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-500' : 'border border-emerald-400/30 bg-emerald-400/10 text-emerald-100 hover:bg-emerald-400/20'}`}
            onClick={sellTokens}
            disabled={disabled}
          >
            Sell tokens
          </button>
        </div>
      </div>
    </div>
  );
}