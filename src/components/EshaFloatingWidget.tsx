"use client";

import { useState } from "react";
import EshaChat from "./EshaChat";

export default function EshaFloatingWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[28rem] w-80 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl sm:w-96">
          <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-900 px-4 py-3 text-white">
            <div>
              <p className="text-sm font-semibold">Esha</p>
              <p className="text-xs text-neutral-300">Your AI jewellery designer</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1 text-neutral-300 hover:bg-neutral-800 hover:text-white"
            >
              ✕
            </button>
          </div>
          <div className="min-h-0 flex-1">
            <EshaChat />
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-neutral-800"
      >
        <span aria-hidden>✦</span>
        {open ? "Close" : "Ask Esha"}
      </button>
    </div>
  );
}
