export default function AdminPanel({ newPrice, setNewPrice, setPrice, newLimit, setNewLimit, setMaxTokens, disabled }) {
  return (
    <div className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-amber-400/10 via-white/5 to-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-100">
            Owner only
          </div>
          <h2 className="mt-3 text-xl font-semibold text-white">Admin Panel</h2>
          <p className="mt-1 text-sm text-slate-300">
            Update token price and purchase limits with owner permissions.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs font-semibold text-amber-100">
          Restricted
        </div>
      </div>

      <div className="mt-5 grid gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">New token price (ETH)</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="0.001"
            />

            <button
              className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${disabled ? 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-500' : 'bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/20 hover:-translate-y-0.5 hover:shadow-violet-500/30'}`}
              onClick={setPrice}
              disabled={disabled}
            >
              Change Price
            </button>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200">New max tokens per buy</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20"
              value={newLimit}
              onChange={(e) => setNewLimit(e.target.value)}
              placeholder="1000"
            />

            <button
              className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${disabled ? 'cursor-not-allowed border border-white/10 bg-white/5 text-slate-500' : 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/20 hover:-translate-y-0.5 hover:shadow-amber-500/30'}`}
              onClick={setMaxTokens}
              disabled={disabled}
            >
              Change Limit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}