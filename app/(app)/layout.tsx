import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { requireUser } from "@/app/lib/auth";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="app-shell">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(107,226,179,0.15)] text-lg font-semibold text-(--accent)">
            TF
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-(--muted)">
              TaskFlow
            </p>
            <p className="text-base font-semibold">Ola, {user.name}</p>
          </div>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/tasks"
            className="text-(--muted) transition hover:text-white"
          >
            Tarefas
          </Link>
          <Link
            href="/profile"
            className="text-(--muted) transition hover:text-white"
          >
            Perfil
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="rounded-full border border-(--panel-border) px-4 py-2 text-xs uppercase tracking-[0.3em] text-(--muted) transition hover:border-(--accent) hover:text-white"
            >
              Sair
            </button>
          </form>
        </nav>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-16">
        {children}
      </main>
    </div>
  );
}
