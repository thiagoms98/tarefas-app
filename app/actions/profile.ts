"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/app/lib/db";
import { requireUser } from "@/app/lib/auth";
import { profileSchema } from "@/app/lib/validation";

export type ProfileState =
  | {
      message?: string;
      fieldErrors?: {
        name?: string[];
      };
    }
  | undefined;

export async function updateProfile(prevState: ProfileState, formData: FormData) {
  const user = await requireUser();

  const parsed = profileSchema.safeParse({
    name: formData.get("name"),
  });

  if (!parsed.success) {
    return { fieldErrors: parsed.error.flatten().fieldErrors };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      name: parsed.data.name,
    },
  });

  revalidatePath("/profile");
  return { message: "Perfil atualizado." };
}
