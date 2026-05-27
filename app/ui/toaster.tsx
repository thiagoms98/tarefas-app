"use client";

import { Toaster } from "react-hot-toast";

export default function AppToaster() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        className:
          "panel rounded-2xl border border-(--panel-border) text-sm text-foreground",
        success: {
          className:
            "panel rounded-2xl border border-emerald-400/40 text-sm text-emerald-100",
        },
        error: {
          className:
            "panel rounded-2xl border border-rose-400/40 text-sm text-rose-100",
        },
      }}
    />
  );
}
