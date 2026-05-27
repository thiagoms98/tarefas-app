import { requireUser } from "@/app/lib/auth";
import ProfileForm from "@/app/(app)/profile/profile-form";

export default async function ProfilePage() {
  const user = await requireUser();

  return (
    <section className="panel rounded-3xl p-8">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.4em] text-(--muted)">
          Perfil
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Configuracoes da conta</h1>
        <p className="text-sm text-(--muted)">
          Mantenha seus dados atualizados.
        </p>
      </div>
      <ProfileForm name={user.name} email={user.email} />
    </section>
  );
}
