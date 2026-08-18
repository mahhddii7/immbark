import React, { useMemo } from "react";
import { ArrowRight, Menu, ShieldCheck, Plane, Globe } from "lucide-react";
import Image from "next/image";

// Brand palette — unchanged from the original site (pixel-sampled).
// Only these two hues are used anywhere in this component.
const GREEN = "#1F514C";
const WHITE = "#FFFFFF";

function Barcode() {
  const bars = useMemo(
    () => [
      2, 1, 3, 1, 1, 2, 4, 1, 2, 3, 1, 1, 2, 1, 3, 4, 1, 2, 1, 3, 2, 1, 1, 4, 2,
      3, 1, 2,
    ],
    [],
  );
  let x = 0;
  return (
    <svg
      width="110"
      height="24"
      viewBox="0 0 110 24"
      style={{ display: "block", flexShrink: 0 }}
    >
      {bars.map((w, i) => {
        const rectX = x;
        x += w * 2 + 2;
        return (
          <rect
            key={i}
            x={rectX}
            y={0}
            width={w}
            height={24}
            fill={WHITE}
            opacity={0.5}
          />
        );
      })}
    </svg>
  );
}

export default function ImmbarkHero() {
  const headlineLines = [
    "Immigration, reimagined—",
    "powered by smart tech,",
    "designed by lawyers.",
  ];

  return (
    <div
      style={{ background: WHITE, minHeight: "100vh" }}
      className="w-full flex flex-col items-center"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

        .imb-serif { font-family: 'IBM Plex Serif', Georgia, serif; }
        .imb-sans  { font-family: 'IBM Plex Sans', system-ui, sans-serif; }
        .imb-mono  { font-family: 'IBM Plex Mono', ui-monospace, monospace; }

        .imb-perspective { perspective: 900px; }
        .imb-flap-line { position: relative; overflow: hidden; transform-origin: top center; }
        .imb-flap-line::after {
          content: "";
          position: absolute;
          left: 0; right: 0; top: 50%;
          height: 1px;
          background: rgba(255,255,255,0.14);
          z-index: 0;
        }
        .imb-flap-text { position: relative; z-index: 1; display: inline-block; }

        @keyframes imbFlap {
          0%   { transform: rotateX(-100deg); opacity: 0; }
          55%  { transform: rotateX(8deg);    opacity: 1; }
          100% { transform: rotateX(0deg);    opacity: 1; }
        }
        @keyframes imbRise {
          0%   { opacity: 0; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes imbStamp {
          0%   { transform: scale(2.1) rotate(-20deg); opacity: 0; }
          60%  { transform: scale(0.92) rotate(-7deg); opacity: 1; }
          80%  { transform: scale(1.05) rotate(-9deg); }
          100% { transform: scale(1) rotate(-8deg);    opacity: 1; }
        }
        @keyframes imbTag {
          0%   { transform: translate(-14px, 14px) rotate(-6deg); opacity: 0; }
          100% { transform: translate(0,0) rotate(-6deg);         opacity: 1; }
        }
        @keyframes imbKen {
          0%   { transform: scale(1); }
          100% { transform: scale(1.045); }
        }
        @keyframes imbSweep {
          0%   { transform: translateX(-120%); }
          100% { transform: translateX(220%); }
        }

        .imb-anim-flap  { animation: imbFlap 640ms cubic-bezier(.2,.75,.25,1) both; }
        .imb-anim-rise  { animation: imbRise 560ms ease-out both; }
        .imb-anim-stamp { animation: imbStamp 620ms cubic-bezier(.3,.6,.3,1) both; }
        .imb-anim-tag   { animation: imbTag 520ms ease-out both; }
        .imb-anim-ken   { animation: imbKen 22s ease-in-out infinite alternate; }

        .imb-btn-primary:hover .imb-sweep { animation: imbSweep 900ms ease-in-out; }

        @media (prefers-reduced-motion: reduce) {
          .imb-anim-flap, .imb-anim-rise, .imb-anim-stamp, .imb-anim-tag, .imb-anim-ken {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Nav */}
      <nav
        className="w-full flex items-center justify-between px-6 py-7"
        style={{ maxWidth: 1280 }}
      >
        <div className="flex items-center gap-2.5">
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "9999px",
              background: GREEN,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Globe size={18} color={WHITE} strokeWidth={1.8} />
            <Plane
              size={14}
              color={WHITE}
              style={{
                position: "absolute",
                top: 2,
                right: 0,
                transform: "rotate(-40deg)",
              }}
            />
          </div>
          <span
            className="imb-serif"
            style={{ fontSize: 22, fontWeight: 600, color: GREEN }}
          >
            Immbark
          </span>
        </div>
        <Menu size={22} color={GREEN} />
      </nav>

      {/* Hero card */}
      <section
        className="imb-perspective w-full"
        style={{
          maxWidth: 1280,
          width: "calc(100% - 32px)",
          background: GREEN,
          borderRadius: 32,
          position: "relative",
          overflow: "hidden",
          marginBottom: 40,
        }}
      >
        {/* document-grid texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            pointerEvents: "none",
          }}
        />

        {/* ticket punch notches */}
        <div
          className="hidden lg:block"
          style={{
            position: "absolute",
            left: "62%",
            top: -12,
            width: 24,
            height: 24,
            borderRadius: "9999px",
            background: WHITE,
          }}
        />
        <div
          className="hidden lg:block"
          style={{
            position: "absolute",
            left: "62%",
            bottom: -12,
            width: 24,
            height: 24,
            borderRadius: "9999px",
            background: WHITE,
          }}
        />

        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ position: "relative", zIndex: 1 }}
        >
          {/* left column */}
          <div className="flex flex-col p-6 sm:p-8 lg:p-12">
            {/* ticket eyebrow row */}
            <div
              className="imb-anim-rise flex items-center justify-between mb-7"
              style={{ animationDelay: "60ms" }}
            >
              <div
                className="imb-anim-stamp"
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "9999px",
                  border: "1.5px dashed rgba(255,255,255,0.55)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  animationDelay: "760ms",
                }}
              >
                <span
                  className="imb-serif"
                  style={{
                    color: WHITE,
                    fontSize: 18,
                    fontWeight: 700,
                    lineHeight: 1,
                  }}
                >
                  4.9
                </span>
                <span
                  className="imb-mono"
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    fontSize: 8,
                    letterSpacing: "0.12em",
                  }}
                >
                  RATED
                </span>
              </div>
              <div
                className="imb-mono text-right"
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: 12,
                  letterSpacing: "0.06em",
                }}
              >
                <div>APPLICATION IMB-2847</div>
                <div style={{ color: "rgba(255,255,255,0.45)", marginTop: 2 }}>
                  STATUS: BOARDING
                </div>
              </div>
            </div>

            {/* headline — split-flap reveal */}
            <h1
              className="imb-serif"
              style={{
                color: WHITE,
                fontWeight: 600,
                lineHeight: 1.06,
                letterSpacing: "-0.02em",
                fontSize: "clamp(2.3rem, 4.2vw + 0.7rem, 4.4rem)",
                margin: 0,
              }}
            >
              {headlineLines.map((line, i) => (
                <div key={i} className="imb-flap-line">
                  <span
                    className="imb-flap-text imb-anim-flap"
                    style={{ animationDelay: `${180 + i * 140}ms` }}
                  >
                    {line}
                  </span>
                </div>
              ))}
            </h1>

            {/* subhead */}
            <p
              className="imb-sans imb-anim-rise"
              style={{
                color: "rgba(255,255,255,0.82)",
                fontSize: 17,
                lineHeight: 1.6,
                maxWidth: 480,
                marginTop: 22,
                animationDelay: "620ms",
              }}
            >
              Our platform streamlines the application process and connects you
              with licensed immigration attorneys — clear pricing, no guesswork,
              no hidden fees.
            </p>

            {/* CTAs */}
            <div
              className="imb-anim-rise flex flex-wrap items-center gap-3.5 mt-8"
              style={{ animationDelay: "740ms" }}
            >
              <button
                className="imb-btn-primary imb-sans"
                style={{
                  background: WHITE,
                  color: GREEN,
                  border: "none",
                  borderRadius: "9999px",
                  padding: "6px 6px 6px 24px",
                  fontWeight: 600,
                  fontSize: 15,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                  height: 52,
                }}
              >
                <span style={{ position: "relative", zIndex: 1 }}>
                  Apply Now
                </span>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "9999px",
                    background: GREEN,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <ArrowRight size={16} color={WHITE} />
                </span>
                <span
                  className="imb-sweep"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "40%",
                    height: "100%",
                    background: "rgba(31,81,76,0.12)",
                    transform: "translateX(-120%)",
                    zIndex: 0,
                  }}
                />
              </button>

              <button
                className="imb-sans"
                style={{
                  background: "transparent",
                  color: WHITE,
                  border: "1.5px solid rgba(255,255,255,0.5)",
                  borderRadius: "9999px",
                  padding: "0 26px",
                  height: 52,
                  fontWeight: 600,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                Consult with Lawyer
              </button>
            </div>

            {/* ticket footer strip */}
            <div
              className="imb-anim-rise flex items-center justify-between imb-mono flex-wrap gap-3"
              style={{
                marginTop: 36,
                paddingTop: 16,
                borderTop: "1px dashed rgba(255,255,255,0.25)",
                color: "rgba(255,255,255,0.5)",
                fontSize: 10,
                letterSpacing: "0.07em",
                animationDelay: "900ms",
              }}
            >
              <span>NO FEES UNTIL APPROVED · 24/7 CASE TRACKING</span>
              <Barcode />
            </div>
          </div>

          {/* right column — photo */}
          <div className="relative flex items-stretch p-4 sm:p-6 lg:pl-0 lg:pr-6 lg:py-6">
            <div
              className="hidden lg:block"
              style={{
                width: 1,
                background:
                  "repeating-linear-gradient(to bottom, rgba(255,255,255,0.35) 0 6px, transparent 6px 16px)",
                margin: "8px 24px 8px 0",
              }}
            />
            <div
              style={{
                position: "relative",
                flex: 1,
                borderRadius: 24,
                overflow: "hidden",
                minHeight: 380,
              }}
            >
              <Image
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  position: "absolute",
                  inset: 0,
                }}
                className="imb-anim-ken"
                src="/picture.avif"
                alt="Attorney reviewing an application on a tablet"
                width={900}
                height={80}
              />
              <div
                className="imb-anim-tag imb-mono"
                style={{
                  position: "absolute",
                  left: 18,
                  bottom: 18,
                  background: WHITE,
                  color: GREEN,
                  borderRadius: 10,
                  padding: "8px 12px",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  animationDelay: "1080ms",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
                }}
              >
                <ShieldCheck size={14} />
                ATTORNEY VERIFIED
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
