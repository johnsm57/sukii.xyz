"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, ExternalLink } from "lucide-react";
import { useSearchParams } from "next/navigation";

// Shared referral links look like https://www.sukii.xyz/luci?ref=AB12CD34EF.
// The page stays static: the code is read in the browser, and the app checks it at sign-up.
const CODE_PATTERN = /^[A-F0-9]{10}$/;
const APP_LINK = (code) => `thaimassageapp://referral?code=${encodeURIComponent(code)}`;

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and some in-app browsers: fall back to a temporary text field.
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(field);
    return copied;
  }
};

// The app link only works on a phone with Luci installed; on a computer it does nothing.
// iPadOS reports itself as a Mac, so touch support is checked too.
// Lower-left floating placement on desktop (inline so it can't be overridden by page CSS)
const FLOATING_STYLE = { position: "fixed", left: 32, bottom: 32, zIndex: 60, width: 380 };

const isPhoneOrTablet = () =>
  /android|iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export default function ReferralInvite() {
  const searchParams = useSearchParams();
  const [copied, setCopied] = useState(false);
  const [showAppLink, setShowAppLink] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const copiedTimer = useRef(null);
  const code = (searchParams.get("ref") || searchParams.get("code") || "").trim().toUpperCase();

  // Decided after mount so the server and browser render the same markup.
  useEffect(() => {
    setShowAppLink(isPhoneOrTablet());
    // Desktop gets the floating card; decided after mount and kept in sync on resize.
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => {
      mq.removeEventListener?.("change", sync);
      clearTimeout(copiedTimer.current);
    };
  }, []);

  if (!CODE_PATTERN.test(code) || dismissed) return null;

  const onCopy = async () => {
    if (await copyText(code)) {
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  const card = (
    // Same look as the app's Refer & Earn card: gradient, big gift, frosted code box,
    // floating card + bobbing corner emojis + shine sweep (motion off for reduced-motion users).
    <div
      className={`ref-card-wrap text-left ${isDesktop ? "" : "mb-8 w-full max-w-md mx-auto"}`}
      style={isDesktop ? FLOATING_STYLE : undefined}
      data-purpose="referral-invite"
      role="complementary"
      aria-label="Referral invite"
    >
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss invite"
        className={`${isDesktop ? "flex" : "hidden"} absolute -top-3 -right-3 z-10 h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 text-sm font-bold shadow-md ring-1 ring-pink-100 transition hover:bg-pink-50`}
      >
        ✕
      </button>
      <span className="ref-emoji ref-emoji-tr" aria-hidden="true">✨</span>
      <span className="ref-emoji ref-emoji-bl" aria-hidden="true">🎉</span>

      <div className="ref-card relative overflow-hidden rounded-[26px] p-5 md:p-6 text-white">
        <span className="ref-shine" aria-hidden="true" />

        <div className="relative flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl md:text-[26px] font-extrabold leading-tight tracking-tight">
              Join Luci with a friend&apos;s code
            </h2>
            <p className="mt-1 text-sm text-white/90 leading-snug">
              Enter this code when you sign up in the app.
            </p>
          </div>
          <span className="ref-gift shrink-0 text-5xl md:text-6xl leading-none" aria-hidden="true">🎁</span>
        </div>

        <div className="relative mt-4 flex items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-white/60 bg-white/15 py-2.5 pl-4 pr-2.5">
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-white/80">Referral code</p>
            <p className="truncate text-2xl md:text-[28px] font-extrabold tracking-[0.18em] select-all">{code}</p>
          </div>
          <button
            type="button"
            onClick={onCopy}
            aria-label={copied ? "Copied" : "Copy referral code"}
            title={copied ? "Copied" : "Copy code"}
            className={`shrink-0 inline-flex items-center justify-center rounded-full w-11 h-11 shadow-md transition-all active:scale-95 ${
              copied ? "bg-emerald-50 text-emerald-700" : "bg-white text-brand-pink hover:bg-pink-50"
            }`}
          >
            {copied ? <Check size={18} strokeWidth={2.75} aria-hidden="true" /> : <Copy size={18} strokeWidth={2.5} aria-hidden="true" />}
            <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
          </button>
        </div>

        <div className="relative mt-3 flex flex-col sm:flex-row gap-2.5">
          {showAppLink ? (
            <a
              href={APP_LINK(code)}
              className="w-full sm:w-auto sm:flex-1 shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/15 min-h-12 px-5 text-sm font-bold text-white transition-all hover:bg-white/25"
            >
              <ExternalLink size={16} strokeWidth={2.5} aria-hidden="true" /> Open in Luci app
            </a>
          ) : null}
          <a
            href="#download-section"
            className="w-full sm:w-auto sm:flex-1 shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white min-h-12 px-5 text-sm font-extrabold text-brand-pink shadow-md transition-all hover:bg-pink-50 active:scale-[0.98]"
          >
            Get the app <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );

  // Desktop: render into <body> so no transformed/filtered ancestor on the page can
  // turn `position: fixed` into "fixed to that ancestor" (which pushed it to the right).
  return isDesktop ? createPortal(card, document.body) : card;
}
