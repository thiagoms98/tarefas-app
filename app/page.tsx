import { redirect } from "next/navigation";
import { getSessionUser } from "@/app/lib/auth";

export default async function Home() {
  const user = await getSessionUser();
  redirect(user ? "/tasks" : "/login");
}
