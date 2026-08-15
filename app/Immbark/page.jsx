"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";

function GradientBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Blob 1 */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 40, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(20,184,166,0.6) 0%, transparent 70%)",
        }}
      />

      {/* Blob 2 */}
      <motion.div
        animate={{
          x: [0, -80, 60, 0],
          y: [0, 100, -40, 0],
          scale: [1, 0.8, 1.3, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(13,148,136,0.5) 0%, transparent 70%)",
        }}
      />

      {/* Blob 3 - accent */}
      <motion.div
        animate={{
          x: [0, 60, -80, 0],
          y: [0, -60, 60, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)",
        }}
      />

      {/* Floating particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.sin(i) * 50, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
          className="absolute w-1 h-1 bg-white/40 rounded-full"
          style={{
            left: `${(i * 8) % 100}%`,
            top: `${(i * 13) % 100}%`,
          }}
        />
      ))}
    </div>
  );
}

function AnimatedCounter({ target, decimals = 0, duration = 2 }) {
  const [count, setCount] = useState(0);
  const [ref, setRef] = useState(null);

  useEffect(() => {
    if (!ref) return;
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(easeOut * target);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animationFrame = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(ref);
    return () => {
      observer.disconnect();
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [target, duration, ref]);

  return <span ref={setRef}>{count.toFixed(decimals)}</span>;
}

function MagneticButton({ children, variant, href }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = (e.clientX - centerX) * 0.3;
    const distanceY = (e.clientY - centerY) * 0.3;
    x.set(distanceX);
    y.set(distanceY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isPrimary = variant === "primary";

  const buttonContent = (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: xSpring, y: ySpring }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className={`relative inline-flex items-center justify-center gap-3 h-14 px-7 md:px-8 rounded-full font-semibold text-sm md:text-base overflow-hidden transition-colors ${
        isPrimary
          ? "bg-white text-[#0d9488] shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.2)]"
          : "bg-transparent text-white border-2 border-white/40 hover:bg-white hover:text-[#0d9488] hover:border-white backdrop-blur-sm"
      }`}
    >
      {/* Shine effect */}
      {isPrimary && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0d9488]/10 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );

  if (href) {
    return <a href={href}>{buttonContent}</a>;
  }
  return buttonContent;
}

export default function ImmbarkHero() {
  const containerRef = useRef(null);
  const [isMounted, setIsMounted] = useState(false);

  // Parallax scroll effect
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 500], [0, -80]);
  const textY = useTransform(scrollY, [0, 500], [0, -30]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.6]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const headlineWords = [
    { text: "Immigration,", style: "serif" },
    { text: "reimagined", style: "serif italic" },
    { text: "—", style: "divider" },
    { text: "powered", style: "sans" },
    { text: "by", style: "sans" },
    { text: "smart tech,", style: "tech" },
    { text: "designed", style: "sans" },
    { text: "by lawyers.", style: "serif" },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full max-w-[1400px] mx-auto px-4 md:px-8 py-6 md:py-10"
    >
      <motion.div
        style={{ opacity }}
        className="relative overflow-hidden rounded-[45px] md:rounded-[60px] bg-gradient-to-br from-[#0d9488] via-[#0f766e] to-[#115e59] shadow-[0_30px_80px_rgba(13,148,136,0.35),0_10px_40px_rgba(0,0,0,0.1)] min-h-[580px] md:min-h-[640px]"
      >
        {/* Animated gradient blobs */}
        <GradientBlobs />

        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
          <svg width="100%" height="100%" className="absolute inset-0">
            <defs>
              <pattern
                id="grid"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 60 0 L 0 0 0 60"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Animated SVG line accents */}
        <motion.svg
          className="absolute top-0 left-0 w-full h-full pointer-events-none z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <motion.path
            d="M 50 50 Q 150 150, 300 100 T 600 150"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.5, duration: 3, ease: "easeInOut" }}
          />
          <motion.path
            d="M 100 500 Q 300 400, 500 450 T 900 380"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 2, duration: 3, ease: "easeInOut" }}
          />
        </motion.svg>

        {/* Main content grid */}
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-4 md:gap-8 p-6 md:p-12 lg:p-16 min-h-[580px] md:min-h-[640px]">
          {/* LEFT: Text content */}
          <motion.div
            style={{ y: textY }}
            className="flex flex-col justify-center"
          >
            {/* Rating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-4 py-2 mb-8 backdrop-blur-xl bg-white/10 border border-white/20 rounded-full w-fit shadow-lg"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <motion.svg
                    key={i}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{
                      delay: 0.3 + i * 0.1,
                      duration: 0.4,
                      type: "spring",
                    }}
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-white font-medium text-sm">
                  <AnimatedCounter target={4.9} decimals={1} duration={1.5} />
                </span>
                <span className="text-white/70 text-sm font-light">/ 5</span>
              </div>
              <span className="h-3 w-px bg-white/30" />
              <span className="text-white/80 text-xs font-medium tracking-wide">
                Trusted by 10,000+ clients
              </span>
            </motion.div>

            {/* Headline - Word-by-word reveal */}
            <h1 className="font-serif mb-6 md:mb-8 leading-[0.95] tracking-[-0.03em]">
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {headlineWords.map((word, i) => {
                  if (word.style === "divider") {
                    return (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 0.6, scaleX: 1 }}
                        transition={{ delay: 0.8 + i * 0.08, duration: 0.8 }}
                        className="inline-block w-12 h-[2px] bg-white self-center origin-left mt-8 md:mt-12"
                      />
                    );
                  }
                  return (
                    <span
                      key={i}
                      className="overflow-hidden inline-block"
                      style={{
                        fontSize: "clamp(2.5rem, 6vw, 5rem)",
                      }}
                    >
                      <motion.span
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{
                          delay: 0.4 + i * 0.08,
                          duration: 0.8,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`inline-block text-white ${
                          word.style === "serif italic"
                            ? "italic font-medium"
                            : word.style === "serif"
                              ? "font-semibold"
                              : word.style === "tech"
                                ? "font-sans font-light"
                                : "font-sans font-light"
                        } ${word.style === "serif italic" ? "relative" : ""}`}
                      >
                        {word.text}
                        {word.style === "serif italic" && (
                          <motion.span
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              delay: 1.5,
                              duration: 1,
                              ease: "easeOut",
                            }}
                            className="absolute bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-white/60 via-white to-white/60 origin-left"
                          />
                        )}
                      </motion.span>
                    </span>
                  );
                })}
              </div>
            </h1>

            {/* Subtitle with typewriter effect */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-white/90 text-base md:text-lg lg:text-xl font-light leading-relaxed max-w-xl mb-8"
            >
              Our innovative platform{" "}
              <span className="font-medium text-white">
                streamlines the application process
              </span>{" "}
              and connects you with licensed immigration attorneys — with clear
              pricing.{" "}
              <span className="text-white/60">
                No guesswork, no hidden fees.
              </span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <MagneticButton variant="primary" href="#apply">
                <span className="flex items-center gap-3">
                  Apply Now
                  <motion.svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </motion.svg>
                </span>
              </MagneticButton>

              <MagneticButton variant="secondary" href="/meeting/consultation">
                Consult with Lawyer
              </MagneticButton>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="flex flex-wrap items-center gap-6 mt-10 text-white/60 text-xs"
            >
              {["USCIS Ready", "Licensed Attorneys", "Bank-Level Security"].map(
                (item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <motion.svg
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 2.2 + i * 0.1, type: "spring" }}
                      className="w-4 h-4 text-white/80"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </motion.svg>
                    <span className="font-medium tracking-wide">{item}</span>
                  </div>
                ),
              )}
            </motion.div>
          </motion.div>

          {/* RIGHT: Image with floating elements */}
          <motion.div
            style={{ y: imageY }}
            className="relative flex items-center justify-center p-4"
          >
            {/* Main image container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[440px] h-[520px] md:h-[580px] rounded-[32px] overflow-hidden shadow-2xl"
            >
              <motion.img
                src="https://immbark.com/images/hero/1.jpg"
                alt="Immigration services"
                className="w-full h-full object-cover"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5 }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#115e59]/60 via-transparent to-transparent" />

              {/* Animated border glow */}
              <motion.div
                className="absolute inset-0 rounded-[32px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                style={{
                  boxShadow: "inset 0 0 40px rgba(255,255,255,0.4)",
                }}
              />
            </motion.div>

            {/* Floating badge 1 - Top left */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: 30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.3, duration: 0.6, type: "spring" }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="absolute top-8 -left-4 md:-left-8 backdrop-blur-2xl bg-white/95 rounded-2xl p-4 shadow-xl flex items-center gap-3 max-w-[220px] z-10"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0d9488] to-[#115e59] flex items-center justify-center flex-shrink-0"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </motion.div>
              <div>
                <div className="text-[10px] font-semibold text-[#115e59] uppercase tracking-wider">
                  Verified
                </div>
                <div className="text-sm font-medium text-gray-800">
                  Attorney Reviewed
                </div>
              </div>
            </motion.div>

            {/* Floating badge 2 - Bottom right */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: -30 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6, type: "spring" }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="absolute bottom-12 -right-4 md:-right-8 backdrop-blur-2xl bg-white/95 rounded-2xl p-4 shadow-xl z-10"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="flex -space-x-2">
                  {["bg-emerald-400", "bg-cyan-400", "bg-teal-400"].map(
                    (color, i) => (
                      <div
                        key={i}
                        className={`w-7 h-7 rounded-full ${color} border-2 border-white`}
                      />
                    ),
                  )}
                </div>
                <span className="text-xs font-semibold text-gray-700">
                  +2.4k
                </span>
              </div>
              <div className="text-sm font-medium text-gray-800">
                Successful Cases
              </div>
              <div className="text-xs text-gray-500">this year alone</div>
            </motion.div>

            {/* Floating badge 3 - Center floating */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.8, duration: 0.6, type: "spring" }}
              className="absolute top-1/2 right-0 md:-right-12 translate-y-[-50%]"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="backdrop-blur-2xl bg-[#0d9488]/90 text-white rounded-2xl p-3 shadow-2xl"
              >
                <div className="flex items-center gap-2">
                  <div className="relative w-2 h-2">
                    <div className="absolute inset-0 bg-green-400 rounded-full animate-ping" />
                    <div className="absolute inset-0 bg-green-400 rounded-full" />
                  </div>
                  <span className="text-xs font-semibold whitespace-nowrap">
                    Live Filing
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 border-white/40 flex items-start justify-center p-1"
          >
            <motion.div
              animate={{ opacity: [1, 0], y: [0, 10] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="w-1 h-2 bg-white rounded-full"
            />
          </motion.div>
          <span className="text-white/50 text-[10px] uppercase tracking-widest font-medium">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
