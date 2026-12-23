import { requireStaff } from "@/lib/admin/auth";
import { contactsEnabled } from "@/lib/contacts/registry";
import Contacts from "./Contacts";
import "./contacts.css";

export default async function ContactRegistry() {
  await requireStaff();
  if (!contactsEnabled()) return <section><h1>Contacts</h1><p role="status">The contact registry is not enabled in this environment.</p></section>;
  return <Contacts />;
}
