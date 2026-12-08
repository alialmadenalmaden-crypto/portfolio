"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  PATH_OUTER_AL,
  PATH_INNER_TRI,
  PATH_UPPER_L,
  PATH_SLANT_I,
  FILL_OUTER_AL,
  FILL_INNER_TRI,
  FILL_UPPER_L,
  FILL_SLANT_I,
} from "@/lib/aliLogoPaths";

interface AliLogoIntroProps {
  /** Whether underlying portfolio data & assets have finished loading */
  isReady?: boolean;
  /** Smooth fade-in when triggered after slow-network threshold */
  fadeIn?: boolean;
  onComplete: () => void;
}

export function AliLogoIntro({
  isReady = true,
  fadeIn = false,
  onComplete,
}: AliLogoIntroProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<SVGCircleElement | null>(null);
  const sheenRectRef = useRef<SVGRectElement | null>(null);

  const outlineRefs = useRef<(SVGPathElement | null)[]>([]);
  const fillStrokeRefs = useRef<(SVGPathElement | null)[]>([]);
  const solidShapeRefs = useRef<(SVGPathElement | null)[]>([]);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const isReadyRef = useRef(isReady);
  isReadyRef.current = isReady;

  const revealedRef = useRef(false);
  const exitingRef = useRef(false);
  const sheenLoopRef = useRef<gsap.core.Timeline | null>(null);
  const exitTweenRef = useRef<gsap.core.Timeline | null>(null);

  const runSmoothExit = (delaySeconds = 0.28) => {
    if (exitingRef.current || !overlayRef.current || !logoWrapRef.current) return;
    exitingRef.current = true;

    if (sheenLoopRef.current) {
      sheenLoopRef.current.kill();
      sheenLoopRef.current = null;
    }

    exitTweenRef.current = gsap
      .timeline({
        onComplete: () => onCompleteRef.current(),
      })
      .to(
        logoWrapRef.current,
        {
          scale: 1.03,
          opacity: 0,
          duration: 0.44,
          delay: delaySeconds,
          ease: "power2.inOut",
        },
        0
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.5,
          delay: delaySeconds,
          ease: "power2.inOut",
        },
        0
      );
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const outlines = outlineRefs.current.filter(
        (el): el is SVGPathElement => el !== null
      );
      const fillStrokes = fillStrokeRefs.current.filter(
        (el): el is SVGPathElement => el !== null
      );
      const solidShapes = solidShapeRefs.current.filter(
        (el): el is SVGPathElement => el !== null
      );

      if (fadeIn && overlayRef.current) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.22, ease: "power1.out" }
        );
      }

      if (prefersReducedMotion) {
        gsap.set([...solidShapes, dotRef.current], { opacity: 1, scale: 1 });
        gsap.set(outlines, { opacity: 0 });
        revealedRef.current = true;
        if (isReadyRef.current) {
          runSmoothExit(0.45);
        }
        return;
      }

      // Initialize dash metrics dynamically from actual rendered SVG path lengths
      outlines.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 1,
        });
      });

      fillStrokes.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 1,
        });
      });

      gsap.set(solidShapes, { opacity: 0 });
      gsap.set(dotRef.current, {
        opacity: 0,
        scale: 0.2,
        svgOrigin: "576 407",
      });
      gsap.set(sheenRectRef.current, { x: 0, opacity: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        onComplete: () => {
          revealedRef.current = true;
          if (isReadyRef.current) {
            // Fast / normal load: hold briefly then smoothly transition to homepage
            runSmoothExit(0.32);
          } else {
            // Slow network: hold completed original logo & pulse subtle light sweep until ready
            sheenLoopRef.current = gsap
              .timeline({ repeat: -1, repeatDelay: 0.9 })
              .set(sheenRectRef.current, { x: 0, opacity: 0 })
              .to(
                sheenRectRef.current,
                { opacity: 0.78, duration: 0.1, ease: "none" },
                0
              )
              .to(
                sheenRectRef.current,
                { x: 650, duration: 0.62, ease: "power2.inOut" },
                0
              )
              .to(
                sheenRectRef.current,
                { opacity: 0, duration: 0.12, ease: "none" },
                0.5
              );
          }
        },
      });

      // 1. Clean background breath (0.00s - 0.14s)
      // 2. Crisp SVG path outline drawing in exact positions (0.14s - 1.04s)
      outlines.forEach((path, idx) => {
        const startAt = 0.14 + idx * 0.12;
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.62,
            ease: "power2.out",
          },
          startAt
        );
      });

      // 3. Progressive dark-navy ink fill clipped strictly to original shapes (0.48s - 1.38s)
      fillStrokes.forEach((path, idx) => {
        const startAt = 0.48 + idx * 0.13;
        tl.to(
          path,
          {
            strokeDashoffset: 0,
            duration: 0.56,
            ease: "power3.inOut",
          },
          startAt
        );
      });

      // Lock crisp solid vector geometry once strokes finish (1.14s - 1.42s)
      tl.to(
        solidShapes,
        {
          opacity: 1,
          duration: 0.26,
          ease: "power1.out",
        },
        1.14
      );
      tl.to(
        outlines,
        {
          opacity: 0,
          duration: 0.24,
          ease: "power1.out",
        },
        1.18
      );

      // 4. Reveal golden circular dot in its exact position with subtle scale + opacity (1.16s - 1.54s)
      tl.to(
        dotRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 0.38,
          ease: "back.out(1.8)",
        },
        1.16
      );

      // 5 & 6. Subtle diagonal light sweep across the completed original logo (1.52s - 2.04s)
      tl.to(
        sheenRectRef.current,
        {
          opacity: 0.9,
          duration: 0.08,
          ease: "none",
        },
        1.52
      )
        .to(
          sheenRectRef.current,
          {
            x: 650,
            duration: 0.52,
            ease: "power2.inOut",
          },
          1.52
        )
        .to(
          sheenRectRef.current,
          {
            opacity: 0,
            duration: 0.1,
            ease: "none",
          },
          1.96
        );
    }, overlayRef);

    // Safety fallback so slow or stalled network requests never trap the viewport indefinitely
    const safetyTimer = window.setTimeout(() => {
      if (!exitingRef.current) {
        runSmoothExit(0);
      }
    }, 15000);

    return () => {
      window.clearTimeout(safetyTimer);
      if (sheenLoopRef.current) sheenLoopRef.current.kill();
      if (exitTweenRef.current) exitTweenRef.current.kill();
      ctx.revert();
    };
  }, [fadeIn]);

  // If intro finished drawing while network was slow, exit cleanly the moment loading completes
  useEffect(() => {
    if (isReady && revealedRef.current && !exitingRef.current) {
      runSmoothExit(0.18);
    }
  }, [isReady]);

  const shapes = [
    {
      id: "outer-al",
      d: PATH_OUTER_AL,
      fillPath: FILL_OUTER_AL,
      strokeW: 78,
    },
    {
      id: "upper-l",
      d: PATH_UPPER_L,
      fillPath: FILL_UPPER_L,
      strokeW: 66,
    },
    {
      id: "slant-i",
      d: PATH_SLANT_I,
      fillPath: FILL_SLANT_I,
      strokeW: 60,
    },
    {
      id: "inner-tri",
      d: PATH_INNER_TRI,
      fillPath: FILL_INNER_TRI,
      strokeW: 72,
    },
  ];

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Ali Almaden Loading Screen"
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden select-none"
      style={{
        background:
          "linear-gradient(180deg, #EDF4F8 0%, #DCE5EB 54%, #C6CFDB 100%)",
      }}
    >
      <div
        ref={logoWrapRef}
        className="relative flex items-center justify-center w-[220px] sm:w-[290px] md:w-[340px] max-w-[78vw]"
      >
        <svg
          viewBox="259 346 500 311"
          className="w-full h-auto overflow-visible drop-shadow-[0_14px_30px_rgba(15,23,42,0.08)]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            {/* Individual exact polygon clips for direction-faithful stroke-dashoffset reveals */}
            {shapes.map((shape) => (
              <clipPath key={shape.id} id={`clip-${shape.id}`}>
                <path d={shape.d} />
              </clipPath>
            ))}

            {/* Combined exact logo clip mask so light sweep only illuminates original logo shapes */}
            <clipPath id="clip-ali-full-logo">
              <path d={PATH_OUTER_AL} />
              <path d={PATH_INNER_TRI} />
              <path d={PATH_UPPER_L} />
              <path d={PATH_SLANT_I} />
              <circle cx="576" cy="407" r="17.5" />
            </clipPath>

            {/* Subtle metallic diagonal light sweep gradient */}
            <linearGradient
              id="ali-light-sweep"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="38%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.46" />
              <stop offset="62%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Clipped Progressive Fill Layer */}
          <g>
            {shapes.map((shape, index) => (
              <g key={shape.id} clipPath={`url(#clip-${shape.id})`}>
                <path
                  ref={(el) => {
                    fillStrokeRefs.current[index] = el;
                  }}
                  d={shape.fillPath}
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth={shape.strokeW}
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  style={{ opacity: 0 }}
                />
              </g>
            ))}
          </g>

          {/* Exact Solid Navy Vector Layer (locks crisp edges once trace completes) */}
          <g>
            {shapes.map((shape, index) => (
              <path
                key={`solid-${shape.id}`}
                ref={(el) => {
                  solidShapeRefs.current[index] = el;
                }}
                d={shape.d}
                fill="#0F172A"
                style={{ opacity: 0 }}
              />
            ))}
          </g>

          {/* Crisp SVG Outline Trace Layer (stroke-dasharray / stroke-dashoffset) */}
          <g>
            {shapes.map((shape, index) => (
              <path
                key={`outline-${shape.id}`}
                ref={(el) => {
                  outlineRefs.current[index] = el;
                }}
                d={shape.d}
                fill="none"
                stroke="#0F172A"
                strokeWidth="2.4"
                strokeLinejoin="miter"
                strokeLinecap="square"
                style={{ opacity: 0 }}
              />
            ))}
          </g>

          {/* Original Golden Circular Dot in its Exact Position */}
          <circle
            ref={dotRef}
            cx="576"
            cy="407"
            r="17.5"
            fill="#D99B26"
            style={{ opacity: 0 }}
          />

          {/* Subtle Diagonal Specular Light Sweep Locked to Exact Logo Silhouette */}
          <g clipPath="url(#clip-ali-full-logo)">
            <g transform="translate(509 501) skewX(-22) translate(-509 -501)">
              <rect
                ref={sheenRectRef}
                x="140"
                y="320"
                width="150"
                height="380"
                fill="url(#ali-light-sweep)"
                style={{ opacity: 0 }}
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
