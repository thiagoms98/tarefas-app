import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/app/lib/db";
import { requireUser } from "@/app/lib/auth";
import TaskEditForm from "@/app/(app)/tasks/[id]/task-edit-form";

export default async function TaskDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const user = await requireUser();
  const { id } = params;

  const task = await prisma.task.findFirst({
    where: { id, userId: user.id },
  });

  if (!task) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/tasks"
        className="text-xs uppercase tracking-[0.3em] text-(--muted) hover:text-white"
      >
        Voltar para tarefas
      </Link>
      <section className="panel rounded-3xl p-8">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.4em] text-(--muted)">
            Detalhe da tarefa
          </p>
          <h1 className="mt-3 text-3xl font-semibold">Refinar tarefa</h1>
          <p className="text-sm text-(--muted)">
            Ajuste status, notas ou data limite conforme as prioridades mudam.
          </p>
        </div>
        <TaskEditForm
          taskId={task.id}
          title={task.title}
          description={task.description}
          status={task.status}
          dueDate={task.dueDate}
        />
      </section>
    </div>
  );
}
