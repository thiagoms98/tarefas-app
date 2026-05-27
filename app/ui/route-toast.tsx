"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

const toastMessages: Record<string, string> = {
  login: "Login realizado com sucesso.",
  signup: "Conta criada com sucesso.",
  logout: "Voce saiu da conta.",
};

export default function RouteToast() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const lastKey = useRef("");

  useEffect(() => {
    const key = searchParams.get("toast");
    if (!key || key === lastKey.current) return;

    const message = toastMessages[key];
    if (message) {
      toast.success(message);
      lastKey.current = key;

      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("toast");
      const nextQuery = nextParams.toString();
      router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, {
        scroll: false,
      });
    }
  }, [pathname, router, searchParams]);

  return null;
}
