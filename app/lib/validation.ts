import { z } from "zod";

export const signupSchema = z.object({
  name: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres."),
  email: z.string().trim().email("Informe um email valido."),
  password: z
    .string()
    .min(8, "Senha deve ter pelo menos 8 caracteres.")
    .regex(/[A-Z]/, "Senha deve incluir uma letra maiuscula.")
    .regex(/[a-z]/, "Senha deve incluir uma letra minuscula.")
    .regex(/[0-9]/, "Senha deve incluir um numero."),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Informe um email valido."),
  password: z.string().min(1, "Senha e obrigatoria."),
});

export const taskSchema = z.object({
  title: z.string().trim().min(1, "Titulo e obrigatorio.").max(120),
  description: z.string().trim().max(1000).optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
  dueDate: z.string().optional(),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres.").max(80),
});
