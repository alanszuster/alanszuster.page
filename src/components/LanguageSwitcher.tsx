"use client";

import React from "react";

type Props = {
  /** Where the link goes: the same page in the other language. */
  href: string;
  /** Short text shown in the pill, e.g. "PL". */
  label: string;
  /** Name of the target language, in that language, e.g. "Polski". */
  name: string;
  /** BCP 47 code of the target language. */
  lang: string;
};

/**
 * Link to the same page in the other language. On the home page it keeps the
 * section the visitor is reading (the #hash that the scroll spy keeps up to
 * date), so switching language does not throw them back to the top.
 */
export default function LanguageSwitcher({ href, label, name, lang }: Props) {
  return (
    <a
      href={href}
      hrefLang={lang}
      lang={lang}
      className="lang-switch"
      // The visible text ("PL") must be part of the accessible name.
      aria-label={`${label} (${name})`}
      title={name}
      onClick={(e) => {
        // Carry the current section over; the browser then follows the link.
        const { hash } = window.location;
        if (hash && !href.includes("#")) e.currentTarget.href = `${href}${hash}`;
      }}
    >
      {label}
    </a>
  );
}
