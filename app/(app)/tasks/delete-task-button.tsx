"use client";

import { useActionState, useEffect } from "react";
import { deleteTask } from "@/app/actions/tasks";
import toast from "react-hot-toast";

const initialState: { message?: string } | undefined = undefined;

type DeleteTaskButtonProps = {
  taskId: string;
};

export default function DeleteTaskButton({ taskId }: DeleteTaskButtonProps) {
  const [state, action, pending] = useActionState(
    deleteTask.bind(null, taskId),
    initialState
  );

  useEffect(() => {
    if (state?.message) {
      toast.success(state.message);
    }
  }, [state?.message]);

  return (
    <form action={action}>
      <button
        type="submit"
        disabled={pending}
        className="rounded-full border border-rose-500/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-rose-200 transition hover:border-rose-400 disabled:opacity-60"
      >
        {pending ? "Excluindo..." : "Excluir"}
      </button>
    </form>
  );
}
