"use client";

import { useEffect, useRef, useState } from "react";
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
const isPhoneOrTablet = () =>
  /android|iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export default function ReferralInvite() {
  const searchParams = useSearchParams();
  const [copied, setCopied] = useState(false);
  const [showAppLink, setShowAppLink] = useState(false);
  const copiedTimer = useRef(null);
  const code = (searchParams.get("ref") || searchParams.get("code") || "").trim().toUpperCase();

  // Decided after mount so the server and browser render the same markup.
  useEffect(() => {
    setShowAppLink(isPhoneOrTablet());
    return () => clearTimeout(copiedTimer.current);
  }, []);

  if (!CODE_PATTERN.test(code)) return null;

  const onCopy = async () => {
    if (await copyText(code)) {
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="mb-8 rounded-3xl border border-pink-100 bg-white/90 backdrop-blur-sm p-5 md:p-6 shadow-[0_10px_30px_rgba(240,98,146,0.15)] text-left max-w-md mx-auto lg:mx-0"
      data-purpose="referral-invite"
    >
      <p className="text-sm font-bold text-brand-pink mb-1">🎁 You&apos;ve been invited to Luci</p>
      <p className="text-sm text-gray-500 mb-4">Enter this referral code when you sign up in the app.</p>

      <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-pink-200 bg-brand-soft-pink px-4 py-3 mb-4">
        <span className="text-2xl md:text-3xl font-extrabold tracking-[0.2em] text-gray-900 select-all">{code}</span>
        <button
          type="button"
          onClick={onCopy}
          className="shrink-0 rounded-full bg-brand-pink px-4 py-2 text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95"
        >
          <span aria-live="polite">{copied ? "Copied!" : "Copy code"}</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        {showAppLink ? (
          <a
            href={APP_LINK(code)}
            className="flex-1 text-center rounded-full border border-pink-200 bg-white px-5 py-3 text-sm font-bold text-gray-900 transition-all hover:bg-pink-50"
          >
            Open in Luci app
          </a>
        ) : null}
        <a
          href="#download-section"
          className="flex-1 text-center rounded-full bg-gray-900 px-5 py-3 text-sm font-bold text-white transition-all hover:opacity-90"
        >
          Get the app
        </a>
      </div>
    </div>
  );
}
