// Fail closed even if another branch is pointed at this test project.
export function partnersPreview() {
  return process.env.VERCEL_ENV === "preview" &&
    process.env.VERCEL_GIT_COMMIT_REF === "codex/b2b-partners-preview-1223" &&
    process.env.NEXT_PUBLIC_SUPABASE_URL === "https://epyifhlwdhzlpfpnavkg.supabase.co" &&
    !!process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.startsWith("sb_publishable_");
}
