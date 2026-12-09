"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";

const STORAGE_KEY = "ri27-bar-dismissed";
const HIDDEN_PREFIXES = ["/register-interest-2027", "/theme-prototype-2027", "/admin", "/jury", "/profile"];

// Dismissal lives in sessionStorage; exposed as an external store so the first
// client render already knows the answer (no flash, no setState-in-effect).
const listeners = new Set();
let memoryDismissed = false;
const readDismissed = () => {
  if (memoryDismissed) return true;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};
const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const writeDismissed = () => {
  memoryDismissed = true;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch {
    /* storage unavailable: memoryDismissed still hides it for this page load */
  }
  listeners.forEach((cb) => cb());
};

/**
 * Slim site-wide promo bar for BFA27 interest registration.
 * Fixed above the (fixed) site header; while mounted it pushes the header and
 * page down by its own height via the --ri27-bar-h CSS variable so nothing is covered.
 */
const Announcement2027Bar = () => {
  const { pathname } = useLocation();
  const barRef = useRef(null);
  // Server snapshot hides the bar so SSR markup never includes it.
  const dismissed = useSyncExternalStore(subscribe, readDismissed, () => true);

  const hiddenOnRoute = HIDDEN_PREFIXES.some((p) => pathname.startsWith(p));
  const visible = !dismissed && !hiddenOnRoute;

  useEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.style.setProperty("--ri27-bar-h", "0px");
      return undefined;
    }
    const el = barRef.current;
    if (!el) return undefined;

    const apply = () => root.style.setProperty("--ri27-bar-h", `${el.offsetHeight}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.setProperty("--ri27-bar-h", "0px");
    };
  }, [visible]);

  const dismiss = () => writeDismissed();

  if (!visible) return null;

  return (
    <>
      <style>{`
        body { padding-top: var(--ri27-bar-h, 0px); }
        .cs-site_header.cs-sticky-header { top: var(--ri27-bar-h, 0px) !important; }
        .ri27-announcement,
        .ri27-announcement * {
          font-family: "Manrope", "Segoe UI", sans-serif !important;
          line-height: 1.15 !important;
        }
        .ri27-announcement .ri27-lead {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700 !important;
          font-synthesis: weight !important;
          font-style: normal !important;
          letter-spacing: 0.01em !important;
          line-height: 1 !important;
          text-transform: none !important;
        }
        .ri27-announcement .ri27-announcement-register,
        .ri27-announcement .ri27-announcement-register span {
          color: #090a11 !important;
          background: linear-gradient(135deg, #faf5a9 0%, #e0b45a 46%, #9a6929 100%) !important;
          box-shadow: 0 6px 16px rgba(154, 105, 41, 0.35);
        }
        .ri27-announcement .ri27-announcement-register:hover,
        .ri27-announcement .ri27-announcement-register:focus-visible,
        .ri27-announcement .ri27-announcement-register:hover span,
        .ri27-announcement .ri27-announcement-register:focus-visible span {
          color: #090a11 !important;
          background: linear-gradient(135deg, #fffceb 0%, #faf5a9 40%, #c9953a 100%) !important;
        }
        @keyframes ri27-ping { 0% { transform: scale(0.6); opacity: 0.75; } 80%, 100% { transform: scale(1.9); opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ri27-ping { animation: none !important; opacity: 0; } }
      `}</style>

      <div
        ref={barRef}
        role="region"
        aria-label="Brit FinTech Awards 2027 announcement"
        className="ri27-announcement fixed inset-x-0 top-0 z-[1001] border-b border-bfa-goldMid/50 text-[#fffceb]"
        style={{
          background:
            "radial-gradient(70% 160% at 50% 130%, rgba(224,180,90,0.22), transparent 58%), linear-gradient(90deg, #090a11 0%, #0e103d 36%, #14163f 50%, #0e103d 64%, #090a11 100%)",
        }}
      >
        <div className="relative mx-auto flex w-full max-w-[1400px] items-center justify-center gap-2 px-3 py-1.5 pr-10 sm:gap-4 sm:px-6 sm:pr-11">
          <span className="hidden min-[420px]:inline-flex shrink-0 items-center gap-2 rounded-full border border-bfa-goldMid/55 bg-bfa-goldLight/10 py-1 pl-2 pr-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-bfa-goldLight sm:pr-3 sm:tracking-[0.2em]">
            <span className="relative grid h-3.5 w-3.5 place-items-center">
              <span className="ri27-ping absolute inline-flex h-full w-full rounded-full bg-bfa-goldMid opacity-70 [animation:ri27-ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite]" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-bfa-goldLight" />
            </span>
            <span className="hidden min-[480px]:inline">BFA27</span>
          </span>

          <p className="m-0 min-w-0 truncate text-[13px] leading-tight sm:text-sm">
            <span className="ri27-lead text-[15px] text-[#fffceb] min-[420px]:text-[16px] sm:text-[18px]">
              The next chapter begins.
            </span>
            <span className="hidden font-medium text-[#fffceb]/70 sm:inline">
              {" "}
              Register your interest for BFA27.
            </span>
          </p>

          <NavLink
            to="/register-interest-2027?src=announcement-bar"
            className="ri27-announcement-register group inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] no-underline transition duration-300 hover:-translate-y-px sm:px-3.5 sm:text-[12px] sm:tracking-[0.14em]"
          >
            Register
            <ArrowRight size={14} strokeWidth={2.6} className="transition group-hover:translate-x-0.5" />
          </NavLink>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss announcement"
            className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full border-0 bg-transparent text-bfa-goldLight/75 transition hover:bg-bfa-goldLight/15 hover:text-bfa-goldPale sm:right-3"
          >
            <X size={15} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </>
  );
};

export default Announcement2027Bar;
