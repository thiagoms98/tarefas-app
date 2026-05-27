"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/app/lib/db";
import { createSession, clearSession } from "@/app/lib/auth";
import { loginSchema, signupSchema } from "@/app/lib/validation";

export type AuthState =
  | {
      message?: string;
      fieldErrors?: {
        name?: string[];
        email?: string[];
        password?: string[];
      };
    }
  | undefined;

export async function signup(prevState: AuthState, formData: FormData) {
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { name, email, password } = parsed.data;
  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    return { message: "Email ja esta em uso." };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
    },
  });

  await createSession(user.id);
  redirect("/tasks?toast=signup");
}

export async function login(prevState: AuthState, formData: FormData) {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return { message: "Credenciais invalidas." };
  }

  const matches = await bcrypt.compare(password, user.passwordHash);

  if (!matches) {
    return { message: "Credenciais invalidas." };
  }

  await createSession(user.id);
  redirect("/tasks?toast=login");
}

export async function logout() {
  await clearSession();
  redirect("/login?toast=logout");
}
