"use client";

import AppToaster from "@/app/ui/toaster";
import RouteToast from "@/app/ui/route-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <AppToaster />
      <RouteToast />
    </>
  );
}
