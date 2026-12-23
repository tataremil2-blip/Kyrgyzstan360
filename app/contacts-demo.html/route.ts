import {readFile} from "node:fs/promises";
import {join} from "node:path";

// This document is an inert design fixture. It never imports the admin API, DB or sessions.
export const dynamic="force-dynamic";
export async function GET() {
  if(process.env.VERCEL_ENV!=="preview" || process.env.VERCEL_GIT_COMMIT_REF!=="feature/crm-contact-registry")
    return new Response(null,{status:404});
  const html=await readFile(join(process.cwd(),"docs/contacts-demo/index.html"),"utf8");
  return new Response(html,{headers:{
    "Content-Type":"text/html; charset=utf-8",
    "Cache-Control":"private, no-store",
    "Referrer-Policy":"no-referrer",
    "X-Robots-Tag":"noindex, nofollow, noarchive",
    "Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'",
  }});
}
