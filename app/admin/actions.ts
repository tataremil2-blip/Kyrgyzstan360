"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { authClient, requireStaff, safeAdminPath } from "@/lib/admin/auth";
import { database } from "@/lib/travel-requests/database";
import { deliverTripNotifications } from "@/lib/travel-requests/notifications";
import { statuses, uuidPattern } from "@/lib/travel-requests/validation";

function safeExceptionName(message: string) {
  return message.match(/^([A-Za-z][A-Za-z0-9]{0,31}):/)?.[1] ?? "unknown";
}

function safeErrorCode(code: string | undefined) {
  return code && /^[A-Z0-9_]{1,24}$/.test(code) ? code : "unknown";
}

export async function googleLogin() {
  const origin = process.env.APP_BASE_URL;
  if (!origin || origin !== "https://www.kyrgyzstan360.com") redirect("/admin/login?authError=unavailable");
  const client = await authClient();
  const { data, error } = await client.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: origin + "/admin/auth/callback",
      queryParams: { prompt: "select_account" },
    },
  });
  if (error || !data.url || new URL(data.url).origin !== process.env.NEXT_PUBLIC_SUPABASE_URL) {
    redirect("/admin/login?authError=unavailable");
  }
  redirect(data.url);
}

export async function login(form: FormData) {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  let authorized = false;
  let stage = "input_validation";
  if (email && email.length <= 254 && password && password.length <= 1024) {
    try {
      stage = "create_auth_client";
      const supabase = await authClient();
      stage = "password_authentication";
      const result = await supabase.auth.signInWithPassword({ email, password });
      if (!result.error && result.data.user) {
        stage = "active_staff_lookup";
        const lookupStartedAt = Date.now();
        const staff = await database().from("staff_members").select("user_id")
          .eq("user_id", result.data.user.id).eq("active", true).maybeSingle();
        authorized = !staff.error && !!staff.data;
        if (staff.error) {
          console.error("CRM login staff lookup failed", {
            stage,
            code: safeErrorCode(staff.error.code),
            durationMs: Date.now() - lookupStartedAt,
            ...(staff.status === 0 ? { exceptionName: safeExceptionName(staff.error.message) } : {}),
          });
        } else if (!staff.data) {
          console.error("CRM login denied", { stage, reason: "active_staff_record_not_found" });
        }
        if (!authorized) {
          try { const { diagnosePreviewConnection } = await import("@/lib/admin/preview-connection"); await diagnosePreviewConnection(); } catch { /* Keep failed authorization unchanged. */ }
          stage = "local_signout";
          const signedOut = await supabase.auth.signOut({ scope: "local" });
          if (signedOut.error) {
            console.error("CRM login local signout failed", {
              stage,
              code: signedOut.error.code || "unknown",
              status: signedOut.error.status,
            });
          }
        }
      } else if (result.error) {
        console.error("CRM login rejected by Supabase Auth", {
          stage,
          code: result.error.code || "unknown",
          status: result.error.status,
        });
      }
    } catch {
      console.error("CRM login check failed", { stage, error: "unexpected_server_error" });
    }
  }
  redirect(authorized ? "/admin" : "/admin/login?error=1");
}

export async function logout() {
  const supabase = await authClient();
  await supabase.auth.signOut({ scope: "local" });
  const jar = await cookies();
  for (const cookie of jar.getAll()) {
    if (cookie.name.startsWith("sb-") && cookie.name.endsWith("-auth-token")) jar.delete(cookie.name);
  }
  redirect("/admin/login");
}

export async function setPassword(form: FormData) {
  const password = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");
  const next = safeAdminPath(String(form.get("next") ?? null));
  if (password.length < 12 || password.length > 128 || password !== confirm) redirect("/admin/auth/complete?error=password");
  const supabase = await authClient();
  const current = await supabase.auth.getUser();
  if (current.error || !current.data.user) redirect("/admin/login?authError=expired");
  const updated = await supabase.auth.updateUser({ password });
  if (updated.error || !updated.data.user) redirect("/admin/auth/complete?error=password");
  const staff = await database().from("staff_members").select("user_id")
    .eq("user_id", updated.data.user.id).eq("active", true).maybeSingle();
  if (staff.error || !staff.data) {
    await supabase.auth.signOut({ scope: "local" });
    redirect("/admin/login?authError=unauthorized");
  }
  redirect(next);
}

export async function updateRequest(id: string, form: FormData) {
  const staff = await requireStaff();
  if (!uuidPattern.test(id)) return;
  const status = String(form.get("status") ?? "");
  const manager = String(form.get("manager") ?? "");
  const note = String(form.get("note") ?? "").trim();
  const path = "/admin/requests/" + id;
  if (!statuses.some((value) => value === status) || (manager && !uuidPattern.test(manager)) || note.length > 3000) redirect(path + "?result=error");
  const date = String(form.get("next_contact") ?? "");
  if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date)) redirect(path + "?result=error");
  const result = await database().rpc("update_travel_request", {
    ...(form.has("next_contact") ? { p_next_contact: date || null } : {}),
    p_actor: staff.user_id, p_id: id, p_status: status, p_manager: manager || null, p_note: note,
  });
  if (result.error) redirect(path + "?result=error");
  revalidatePath("/admin");
  redirect(path + "?result=saved");
}

export async function retryNotification(requestId: string, jobId: string) {
  await requireStaff();
  if (!uuidPattern.test(requestId) || !uuidPattern.test(jobId)) return;
  const db = database();
  const path = "/admin/requests/" + requestId;
  const card = await db.from("travel_requests").select("reference_number").eq("id", requestId).single();
  if (card.error || !card.data) redirect(path + "?result=error");
  const retry = await db.from("notification_jobs").update({
    state: "pending", attempts: 0, available_at: new Date().toISOString(), error_code: null,
  }).eq("id", jobId).eq("request_id", requestId).in("state", ["failed", "pending"])
    .gt("attempts", 0).select("id").maybeSingle();
  if (retry.error || !retry.data) redirect(path + "?result=error");
  try { await deliverTripNotifications(card.data.reference_number); }
  catch { console.error("Manual notification processing failed"); }
  redirect(path + "?result=retry");
}
