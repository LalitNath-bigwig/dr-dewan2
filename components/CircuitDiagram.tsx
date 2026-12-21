"use client";

import { useState } from "react";

type Mode = "VV" | "VA";

const copy: Record<Mode, { title: string; returnTo: string; caption: string }> = {
  VV: {
    title: "VV-ECMO — lung support",
    returnTo: "returns to a vein",
    caption:
      "Blood is drawn from a large vein, oxygenated and warmed, then returned to a vein. The patient's own heart keeps pumping.",
  },
  VA: {
    title: "VA-ECMO — heart and lung support",
    returnTo: "returns to an artery",
    caption:
      "Blood is drawn from a vein and returned to an artery, so the machine takes over the pumping work of the heart as well as the lungs.",
  },
};

export function CircuitDiagram({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<Mode>("VV");
  const c = copy[mode];
  const heartOn = mode === "VA";

  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="text-lg font-bold text-ink">{c.title}</figcaption>
        <div role="group" aria-label="ECMO type" className="inline-flex rounded-lg bg-blue-wash p-1">
          {(["VV", "VA"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`min-h-9 rounded-lg px-3.5 text-sm font-medium transition-colors duration-200 ${
                mode === m ? "bg-surface text-ink shadow-sm" : "text-blue-deep hover:text-ink"
              }`}
            >
              {m}-ECMO
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 560 340"
        role="img"
        aria-label={`Diagram: ${c.title}. ${c.caption}`}
        className="mt-4 h-auto w-full"
      >
        {/* Patient */}
        <rect x="24" y="30" width="196" height="290" rx="90" fill="#f2f7fe" stroke="#cfdbeb" />
        <text x="122" y="22" textAnchor="middle" className="fill-muted text-[12px]" fontFamily="inherit">
          Patient
        </text>
        {/* lungs */}
        <g
          fill="#eaf2fd"
          stroke="#1767d6"
          strokeWidth="1.5"
        >
          <path d="M112 92c-26 4-44 40-44 82 0 26 10 40 26 40 14 0 22-10 22-30V98c0-4-1-6-4-6z" />
          <path d="M132 92c26 4 44 40 44 82 0 26-10 40-26 40-14 0-22-10-22-30V98c0-4 1-6 4-6z" />
        </g>
        <text x="122" y="244" textAnchor="middle" className="fill-blue-deep text-[11px] font-medium" fontFamily="inherit">
          Lungs rest
        </text>
        {/* heart */}
        <path
          transform="translate(0 8)"
          d="M122 206c-10-8-20-14-20-24 0-6 5-11 11-11 4 0 7 2 9 5 2-3 5-5 9-5 6 0 11 5 11 11 0 10-10 16-20 24z"
          fill={heartOn ? "#c0434c" : "#f3d9db"}
          stroke="#c0434c"
          strokeWidth="1.2"
          style={{ transition: "fill 300ms" }}
        />
        <text
          x="122"
          y="262"
          textAnchor="middle"
          className="text-[11px] font-medium"
          fill={heartOn ? "#8f1821" : "#5a6a7e"}
          fontFamily="inherit"
        >
          {heartOn ? "Heart supported" : "Heart pumps on its own"}
        </text>

        {/* Drainage: vein → pump (venous colour) */}
        <path d="M200 286 H346" fill="none" stroke="#5b7394" strokeWidth="5" strokeLinecap="round" />
        <path className="flow" d="M200 286 H346" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <text x="270" y="308" textAnchor="middle" className="fill-muted text-[11px]" fontFamily="inherit">
          low-oxygen blood out (vein)
        </text>

        {/* Pump */}
        <circle cx="376" cy="286" r="30" fill="#fff" stroke="#0d1f3c" strokeWidth="1.5" />
        <path d="M376 266 L390 296 H362 Z" fill="none" stroke="#0d1f3c" strokeWidth="1.5" />
        <text x="420" y="290" className="fill-ink text-[12px] font-medium" fontFamily="inherit">
          Pump
        </text>

        {/* pump → oxygenator */}
        <path d="M376 256 V196" fill="none" stroke="#5b7394" strokeWidth="5" strokeLinecap="round" />
        <path className="flow" d="M376 256 V196" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />

        {/* Oxygenator */}
        <rect x="336" y="120" width="80" height="74" rx="10" fill="#eaf2fd" stroke="#1767d6" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="346" x2="406" y1={134 + i * 12} y2={134 + i * 12} stroke="#1767d6" strokeOpacity="0.45" />
        ))}
        <text x="430" y="146" className="fill-ink text-[12px] font-medium" fontFamily="inherit">
          Oxygenator
        </text>
        <text x="430" y="162" className="fill-muted text-[11px]" fontFamily="inherit">
          + O₂ · − CO₂
        </text>
        {/* Heater */}
        <rect x="430" y="174" width="70" height="26" rx="6" fill="#fff" stroke="#cfdbeb" />
        <text x="465" y="191" textAnchor="middle" className="fill-muted text-[11px]" fontFamily="inherit">
          Heater
        </text>

        {/* Return: oxygenator → patient (arterialised colour) */}
        <path d="M376 120 V70 H200" fill="none" stroke="#c0434c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path className="flow" d="M376 120 V70 H200" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="290" y="54" textAnchor="middle" className="fill-ink text-[11px] font-medium" fontFamily="inherit">
          oxygen-rich blood {c.returnTo}
        </text>
      </svg>

      {!compact && <p className="mt-3 text-body-sm leading-relaxed text-muted">{c.caption}</p>}
    </figure>
  );
}
