"use server";

import { revalidatePath } from "next/cache";
import { notFound } from "next/navigation";
import { prisma } from "@/app/lib/db";
import { requireUser } from "@/app/lib/auth";
import { taskSchema } from "@/app/lib/validation";

export type TaskState =
  | {
      message?: string;
      fieldErrors?: {
        title?: string[];
        description?: string[];
        dueDate?: string[];
        status?: string[];
      };
    }
  | undefined;

function parseDueDate(value: unknown) {
  if (typeof value !== "string" || value.trim().length === 0) return null;
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export async function createTask(prevState: TaskState, formData: FormData) {
  const user = await requireUser();

  const parsed = taskSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    status: formData.get("status") ?? "TODO",
    dueDate: formData.get("dueDate"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const dueDate = parseDueDate(parsed.data.dueDate);

  await prisma.task.create({
    data: {
      userId: user.id,
      title: parsed.data.title,
      description: parsed.data.description || null,
      status: parsed.data.status,
      dueDate,
    },
  });

  revalidatePath("/tasks");
  return { message: "Tarefa criada." };
}

export async function updateTask(
  taskId: string,
  prevState: TaskState,
  formData: FormData
) {
  const user = await requireUser();

  const parsed = taskSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    status: formData.get("status") ?? "TODO",
    dueDate: formData.get("dueDate"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const task = await prisma.task.findFirst({
    where: { id: taskId, userId: user.id },
  });

  if (!task) {
    notFound();
  }

  const dueDate = parseDueDate(parsed.data.dueDate);

  await prisma.task.update({
    where: { id: taskId },
    data: {
      title: parsed.data.title,
      description: parsed.data.description || null,
      status: parsed.data.status,
      dueDate,
    },
  });

  revalidatePath(`/tasks/${taskId}`);
  revalidatePath("/tasks");
  return { message: "Tarefa atualizada." };
}

export async function deleteTask(
  taskId: string,
  prevState: { message?: string } | undefined,
  _formData: FormData
) {
  const user = await requireUser();

  await prisma.task.deleteMany({
    where: { id: taskId, userId: user.id },
  });

  revalidatePath("/tasks");
  return { message: "Tarefa excluida." };
}
