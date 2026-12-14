import { Instagram, Mail, Phone, type LucideIcon } from "lucide-react";

import type { TKey } from "@/lib/i18n";

export type Channel = {
  label: TKey;
  /** Shown as-is in both languages. */
  value: string;
  href: string;
  icon: LucideIcon;
  /** Opens in a new tab (web links, not mailto:/tel:). */
  external?: boolean;
};

/**
 * The contact channels, shown on /contact and in the site footer.
 * Edit them here; labels live in src/lib/i18n.tsx.
 */
export const CHANNELS: Channel[] = [
  {
    label: "contact.email.label",
    value: "constellio.net@gmail.com",
    href: "mailto:constellio.net@gmail.com",
    icon: Mail,
  },
  {
    label: "contact.instagram.label",
    value: "@constellio_net",
    href: "https://www.instagram.com/constellio_net/",
    icon: Instagram,
    external: true,
  },
  {
    label: "contact.phone.label",
    value: "+40 754 386 331",
    href: "tel:+40754386331",
    icon: Phone,
  },
];
