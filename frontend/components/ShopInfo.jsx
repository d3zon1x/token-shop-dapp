export default function ShopInfo({ info }) {
  const stats = [
    { label: "Token price", value: info.tokenPrice },
    { label: "Max tokens per buy", value: info.maxTokensPerBuy },
    { label: "Shop token balance", value: info.shopTokenBalance },
    { label: "Shop ETH balance", value: info.shopETHBalance },
  ];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
            Contract Stats
          </div>
          <h2 className="mt-3 text-xl font-semibold text-white">Shop information</h2>
          <p className="mt-1 text-sm text-slate-300">Live contract data from the Flask backend.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200">
          {String(info.connected ? "Connected" : "Offline")}
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Token address</div>
          <div className="mt-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2 font-mono text-sm text-slate-100 break-all">
            {info.tokenAddress}
          </div>
          {info.shortTokenAddress && <div className="mt-2 text-xs text-slate-400">Preview: {info.shortTokenAddress}</div>}
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Shop address</div>
          <div className="mt-2 rounded-xl border border-white/10 bg-black/30 px-3 py-2 font-mono text-sm text-slate-100 break-all">
            {info.shopAddress}
          </div>
          {info.shortShopAddress && <div className="mt-2 text-xs text-slate-400">Preview: {info.shortShopAddress}</div>}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</div>
              <div className="mt-2 text-lg font-semibold text-white">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}