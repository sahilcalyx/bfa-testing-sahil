"use client";

import React from "react";

const ITEMS = [
  {
    n: "01",
    title: "1-2-1 meetings",
    note: "Direct time with the people shaping the market.",
  },
  {
    n: "02",
    title: "Networking sessions",
    note: "Rooms built for conversations that continue after the night.",
  },
  {
    n: "03",
    title: "Exhibit space",
    note: "A dedicated place to show the work, not just talk about it.",
  },
  {
    n: "04",
    title: "Brand-building",
    note: "A stage that puts your name in front of the industry.",
  },
  {
    n: "05",
    title: "Thought-leadership",
    note: "Share the ideas that will define the next chapter.",
  },
];

/**
 * Light showcase for the BFA 2027 “why attend” column.
 * Manrope only, sits on the white page — no dark panel.
 */
const BFA27Showcase = () => {
  return (
    <div className="bfa27-showcase w-full max-w-[480px]">
      <style>{`
        .bfa27-section .bfa27-showcase,
        .bfa27-section .bfa27-showcase * {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
        }
      `}</style>

      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-white via-[#fffdf6] to-white px-6 py-7 sm:px-8 sm:py-8">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(224,180,90,0.22)_0%,transparent_68%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(14,16,61,0.05)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bfa-goldDeep">
            The evening, up close
          </p>

          <div className="mt-3 flex items-end justify-between gap-4">
            <h3 className="m-0 text-[2.6rem] font-extrabold leading-none tracking-[-0.04em] text-bfa-navy sm:text-[3.1rem]">
              2027
            </h3>
            <p className="mb-1 max-w-[11rem] text-right text-[12px] font-medium leading-snug text-bfa-navy/55">
              Five reasons the room is worth being in.
            </p>
          </div>

          <div className="mt-5 h-px w-full bg-gradient-to-r from-bfa-goldMid via-bfa-goldMid/40 to-transparent" />

          <ul className="mt-2 list-none p-0">
            {ITEMS.map((item) => (
              <li
                key={item.n}
                className="group grid grid-cols-[2.4rem_1fr] items-start gap-3 border-b border-bfa-navy/[0.06] py-3.5 last:border-b-0"
              >
                <span className="pt-0.5 text-[11px] font-bold tracking-[0.08em] text-bfa-goldDeep">
                  {item.n}
                </span>
                <div>
                  <p className="m-0 text-[15px] font-bold leading-tight text-bfa-navy transition-colors duration-300 group-hover:text-bfa-goldDeep sm:text-base">
                    {item.title}
                  </p>
                  <p className="mb-0 mt-1 text-[13px] font-medium leading-relaxed text-bfa-navy/55">
                    {item.note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BFA27Showcase;
