import React from "react";

export default function Modal({
  title = "",
  message = "",
  onClose = () => {},
  actions = null,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm" onClick={onClose}>
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900/90 p-6 shadow-2xl shadow-black/40" onClick={(e) => e.stopPropagation()}>
        <div className="mb-2 flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <button className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:bg-white/10" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="mb-5 text-sm leading-6 text-slate-300">{message}</div>

        <div className="flex justify-end gap-2">
          {actions ? (
            actions
          ) : (
            <button className="rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110" onClick={onClose}>
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
