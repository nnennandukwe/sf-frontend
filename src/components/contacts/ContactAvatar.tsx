"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { avatarHue, initials } from "@/lib/contacts/format";
import type { Contact } from "@/lib/contacts/types";

const SIZES = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
} as const;

const IMAGE_SIZES = { sm: 32, md: 40, lg: 56 } as const;

/** Profile image with a stable generated portrait and an initials fallback. */
export default function ContactAvatar({
  contact,
  size = "md",
}: {
  contact: Pick<Contact, "id" | "first_name" | "last_name" | "email">;
  size?: keyof typeof SIZES;
}) {
  const imageUrl = `https://api.dicebear.com/9.x/personas/png?seed=contact-${contact.id}&size=128`;
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const style = {
    "--avatar-hue": avatarHue(contact.email),
  } as CSSProperties;

  return (
    <span
      aria-hidden="true"
      style={style}
      className={`contact-avatar relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full font-display font-semibold ${SIZES[size]}`}
    >
      {initials(contact)}
      {failedUrl !== imageUrl ? (
        <Image
          src={imageUrl}
          alt=""
          width={IMAGE_SIZES[size]}
          height={IMAGE_SIZES[size]}
          sizes={`${IMAGE_SIZES[size]}px`}
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : null}
    </span>
  );
}
