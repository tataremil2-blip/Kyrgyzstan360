import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { authClient } from "@/lib/admin/auth";
import { partnerOwner, partnersPreview } from "@/lib/b2b/access";
import Partners from "../(protected)/partners/Partners";

export const dynamic = "force-dynamic";

async function enter(form: FormData) {
  "use server";
  if (!partnersPreview()) notFound();
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password || email.length > 254 || password.length > 1024) redirect("/admin/partners?error=1");
  const client = await authClient();
  const { error } = await client.auth.signInWithPassword({email,password});
  if (error) redirect("/admin/partners?error=1");
  const access = await client.rpc("k360_b2b_owner", {op:"access"});
  if (access.error || access.data !== true) {
    await client.auth.signOut({scope:"local"});
    redirect("/admin/partners?error=1");
  }
  redirect("/admin/partners");
}

async function exitPreview() {
  "use server";
  if (!partnersPreview()) notFound();
  const client = await authClient();
  await client.auth.signOut({scope:"local"});
  redirect("/admin/partners");
}

export default async function PartnerPage({searchParams}: PageProps<"/admin/partners">) {
  if (!partnersPreview()) notFound();
  if (!await partnerOwner()) {
    const {error} = await searchParams;
    return <section className="crm-login" lang="ru">
      <strong>Kyrgyzstan360 CRM · Preview</strong>
      <h1>B2B Partners</h1>
      <p>Войдите с почтой и паролем владельца тестовой CRM.</p>
      {error && <p role="alert">Войти не удалось. Проверьте почту и пароль от тестового аккаунта.</p>}
      <form action={enter}>
        <label>Электронная почта<input name="email" type="email" autoComplete="username" maxLength={254} required /></label>
        <label>Пароль<input name="password" type="password" autoComplete="current-password" maxLength={1024} required /></label>
        <button>Открыть B2B Partners</button>
      </form>
    </section>;
  }
  return <>
    <header className="crm-header"><Link href="/admin/partners">Kyrgyzstan360 CRM</Link>
      <span>Предпросмотр · Только для владельца</span>
      <form action={exitPreview}><button>Выйти</button></form>
    </header>
    <Partners />
  </>;
}
