"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { signup } from "@/app/actions/auth";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const [state, action, pending] = useActionState(signup, undefined);
  const lastErrorKey = useRef("");
  useEffect(() => {
    if (state?.message) {
      toast.error(state.message);
    }
  }, [state?.message]);

  useEffect(() => {
    const fieldErrors = state?.fieldErrors;
    const errorKey = JSON.stringify(fieldErrors ?? {});
    if (!fieldErrors || errorKey === lastErrorKey.current) return;

    const messages = Object.values(fieldErrors).flat().filter(Boolean);
    if (messages.length > 0) {
      toast.error(messages.join(" "));
    }
    lastErrorKey.current = errorKey;
  }, [state?.fieldErrors]);

  return (
    <div className="app-shell flex min-h-screen items-center justify-center px-6 py-16">
      <div className="panel w-full max-w-md rounded-3xl p-8">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.4em] text-(--muted)">
            Inicio TaskFlow
          </p>
          <h1 className="mt-3 text-3xl font-semibold">Criar conta</h1>
          <p className="text-sm text-(--muted)">
            Crie um fluxo de tarefas calmo e focado.
          </p>
        </div>
        <form action={action} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
              Nome
            </label>
            <input
              name="name"
              required
              placeholder="Seu nome"
              className="panel-soft rounded-2xl px-4 py-3 text-sm text-white placeholder:text-(--muted) focus:outline-none focus:ring-2 focus:ring-(--accent)"
            />
            {state?.fieldErrors?.name && (
              <p className="text-xs text-rose-300">
                {state.fieldErrors.name.join(" ")}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              placeholder="voce@email.com"
              className="panel-soft rounded-2xl px-4 py-3 text-sm text-white placeholder:text-(--muted) focus:outline-none focus:ring-2 focus:ring-(--accent)"
            />
            {state?.fieldErrors?.email && (
              <p className="text-xs text-rose-300">
                {state.fieldErrors.email.join(" ")}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
              Senha
            </label>
            <input
              name="password"
              type="password"
              required
              placeholder="Pelo menos 8 caracteres"
              className="panel-soft rounded-2xl px-4 py-3 text-sm text-white placeholder:text-(--muted) focus:outline-none focus:ring-2 focus:ring-(--accent)"
            />
            {state?.fieldErrors?.password && (
              <p className="text-xs text-rose-300">
                {state.fieldErrors.password.join(" ")}
              </p>
            )}
          </div>
          {state?.message && (
            <p className="text-sm text-rose-200">{state.message}</p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="btn-accent mt-2 rounded-2xl py-3 text-sm font-semibold uppercase tracking-[0.3em] transition hover:opacity-90 disabled:opacity-60"
          >
            {pending ? "Criando..." : "Criar conta"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-(--muted)">
          Ja tem conta?{" "}
          <Link href="/login" className="text-white hover:text-(--accent)">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}
