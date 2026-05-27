import Link from "next/link";
import { prisma } from "@/app/lib/db";
import { requireUser } from "@/app/lib/auth";
import TaskForm from "@/app/(app)/tasks/task-form";
import DeleteTaskButton from "@/app/(app)/tasks/delete-task-button";

const statusLabel: Record<string, string> = {
  TODO: "A fazer",
  IN_PROGRESS: "Em andamento",
  DONE: "Concluida",
};

export default async function TasksPage() {
  const user = await requireUser();
  const tasks = await prisma.task.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-8">
      <section className="panel rounded-3xl p-8">
        <div className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.4em] text-(--muted)">
            Centro de controle
          </p>
          <h1 className="text-3xl font-semibold">Suas tarefas</h1>
          <p className="text-sm text-(--muted)">
            Capture cada tarefa e foque no que importa agora.
          </p>
        </div>
        <TaskForm />
      </section>

      <section className="grid gap-4">
        {tasks.length === 0 ? (
          <div className="panel rounded-3xl p-8 text-sm text-(--muted)">
            Nenhuma tarefa ainda. Adicione sua primeira tarefa acima.
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="panel rounded-2xl p-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-semibold text-white">
                    {task.title}
                  </h2>
                  <span className="rounded-full border border-(--panel-border) px-3 py-1 text-xs uppercase tracking-[0.2em] text-(--muted)">
                    {statusLabel[task.status]}
                  </span>
                  {task.dueDate && (
                    <span className="text-xs text-(--muted)">
                      Vence em {task.dueDate.toLocaleDateString("pt-BR")}
                    </span>
                  )}
                </div>
                {task.description && (
                  <p className="text-sm text-(--muted)">
                    {task.description}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href={`/tasks/${task.id}`}
                  className="rounded-full border border-(--panel-border) px-4 py-2 text-xs uppercase tracking-[0.3em] text-(--muted) transition hover:border-(--accent) hover:text-white"
                >
                  Abrir
                </Link>
                <DeleteTaskButton taskId={task.id} />
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
