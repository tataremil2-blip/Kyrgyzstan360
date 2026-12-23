import { googleLogin, login } from "../actions";
import Link from "next/link";
import { staffPreviewUnavailable } from "@/lib/admin/auth";
import { partnersPreview } from "@/lib/b2b/access";
import { redirect } from "next/navigation";

export default async function Login({ searchParams }: PageProps<"/admin/login">) {
  if (partnersPreview() && !process.env.SUPABASE_SECRET_KEY?.trim()) redirect("/admin/partners");
  const { error, authError } = await searchParams;
  if (staffPreviewUnavailable()) return <section className="crm-login">
    <h1>Contacts preview</h1>
    <p>Staff sign-in is disabled until the test database is connected. The demo uses sample contacts only.</p>
    <a href="/contacts-demo.html">View sample contacts →</a>
  </section>;
  return <section className="crm-login">
    <h1>Staff sign in</h1>
    {error && <p role="alert">Unable to sign in. Check your credentials and staff access.</p>}
    {authError && <p role="alert">{authError === "unauthorized" ? "Выберите Google-аккаунт с доступом к CRM." : "Не удалось войти. Повторите вход или запросите новую ссылку."}</p>}
    {process.env.APP_BASE_URL === "https://www.kyrgyzstan360.com" &&
      <form action={googleLogin} className="crm-google"><button>Войти через Google</button></form>}
    <Link href="/admin/auth/recovery">Forgot password?</Link>
    <form action={login}>
      <label>Email<input type="email" name="email" autoComplete="username" required /></label>
      <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
      <button>Sign in</button>
    </form>
  </section>;
}
