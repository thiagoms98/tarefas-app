"use client";

import { useActionState, useEffect, useRef } from "react";
import { updateTask, TaskState } from "@/app/actions/tasks";
import type { TaskStatus } from "@prisma/client";
import toast from "react-hot-toast";

type TaskEditFormProps = {
  taskId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  dueDate: Date | null;
};

const initialState: TaskState = undefined;

export default function TaskEditForm({
  taskId,
  title,
  description,
  status,
  dueDate,
}: TaskEditFormProps) {
  const [state, action, pending] = useActionState(
    updateTask.bind(null, taskId),
    initialState
  );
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
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
          Titulo
        </label>
        <input
          name="title"
          defaultValue={title}
          required
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-(--accent)"
        />
        {state?.fieldErrors?.title && (
          <p className="text-xs text-rose-300">
            {state.fieldErrors.title.join(" ")}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
          Status
        </label>
        <select
          name="status"
          defaultValue={status}
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-(--accent)"
        >
          <option value="TODO">A fazer</option>
          <option value="IN_PROGRESS">Em andamento</option>
          <option value="DONE">Concluida</option>
        </select>
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
          Data limite
        </label>
        <input
          name="dueDate"
          type="date"
          defaultValue={dueDate ? dueDate.toISOString().slice(0, 10) : ""}
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-(--accent)"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label className="text-xs uppercase tracking-[0.3em] text-(--muted)">
          Notas
        </label>
        <textarea
          name="description"
          rows={5}
          defaultValue={description ?? ""}
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-(--accent)"
        />
      </div>
      {state?.message && (
        <p className="text-sm text-emerald-200">{state.message}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn-accent rounded-2xl py-3 text-sm font-semibold uppercase tracking-[0.3em]"
      >
        {pending ? "Salvando..." : "Salvar alteracoes"}
      </button>
    </form>
  );
}
