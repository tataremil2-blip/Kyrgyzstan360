import { contactRequest } from "@/lib/contacts/admin";

export function POST(request: Request) {
  return contactRequest(request, "export");
}
