"use client";

import { useActionState, useEffect, useRef } from "react";
import { createTask, TaskState } from "@/app/actions/tasks";
import toast from "react-hot-toast";

const initialState: TaskState = undefined;

export default function TaskForm() {
  const [state, action, pending] = useActionState(createTask, initialState);
  const lastErrorKey = useRef("");
  useEffect(() => {
    if (state?.message) {
      toast.success(state.message);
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
    <form action={action} className="mt-6 grid gap-4 md:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
          Titulo
        </label>
        <input
          name="title"
          placeholder="Entregar o fluxo de onboarding"
          required
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-white placeholder:text-(--muted) focus:outline-none focus:ring-2 focus:ring-(--accent)"
        />
        {state?.fieldErrors?.title && (
          <p className="text-xs text-rose-300">
            {state.fieldErrors.title.join(" ")}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
          Data limite
        </label>
        <input
          name="dueDate"
          type="date"
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-(--accent)"
        />
      </div>
      <div className="flex flex-col gap-2 md:col-span-2">
        <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
          Notas
        </label>
        <textarea
          name="description"
          rows={3}
          placeholder="Detalhes, restricoes ou proximos passos."
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-white placeholder:text-(--muted) focus:outline-none focus:ring-2 focus:ring-(--accent)"
        />
      </div>
      <input type="hidden" name="status" value="TODO" />
      {state?.message && (
        <p className="text-sm text-emerald-200 md:col-span-2">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn-accent w-full rounded-2xl py-3 text-sm font-semibold uppercase tracking-[0.3em] md:col-span-2"
      >
        {pending ? "Salvando..." : "Adicionar tarefa"}
      </button>
    </form>
  );
}
