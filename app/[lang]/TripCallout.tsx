import type { ComponentProps, ReactNode } from "react";
import Messengers from "./Messengers";
import Link from "@/app/LocalizedLink";

type Action = {
  label: string;
  href: ComponentProps<typeof Link>["href"];
  variant?: "secondary";
};

type Props = {
  id?: string;
  eyebrow?: string;
  heading: string;
  children?: ReactNode;
} & ({ links: Action[]; inquiry?: never } | { links?: never; inquiry: ReactNode });

export default function TripCallout({ id, eyebrow, heading, children, links, inquiry }: Props) {
  return (
    <section id={id} className="k360-section k360-container trip-callout">
      <div className="trip-callout-copy">
        {eyebrow && <p className="k360-kicker">{eyebrow}</p>}
        <h2>{heading}</h2>
        {children}
      </div>
      <div className="trip-callout-actions">
        {links?.map(({ label, href, variant }) => (
          <Link key={label} href={href} className={variant === "secondary" ? "trip-callout-secondary" : "k360-primary-button"}>
            {label}
          </Link>
        ))}
        {inquiry}
        {!inquiry && <Messengers />}
      </div>
    </section>
  );
}
