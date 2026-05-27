"use client";

import { useActionState, useEffect, useRef } from "react";
import { updateProfile, ProfileState } from "@/app/actions/profile";
import toast from "react-hot-toast";

type ProfileFormProps = {
  name: string;
  email: string;
};

const initialState: ProfileState = undefined;

export default function ProfileForm({ name, email }: ProfileFormProps) {
  const [state, action, pending] = useActionState(updateProfile, initialState);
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
          Nome
        </label>
        <input
          name="name"
          defaultValue={name}
          required
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-(--accent)"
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
          value={email}
          readOnly
          className="panel-soft rounded-2xl px-4 py-3 text-sm text-(--muted)"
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
        {pending ? "Salvando..." : "Salvar perfil"}
      </button>
    </form>
  );
}
