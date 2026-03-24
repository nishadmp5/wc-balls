"use client";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Inter, Anton } from "next/font/google";

import { FootballScene, ballAnimState } from "./Football";

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton' });

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Reset any previous ball positions just in case
      gsap.set(ballAnimState, { x: 0, y: 0, scale: 1, rotationX: 0, rotationY: 0 });

      // Hero Heading: immersive 3D reveal
      tl.from(
        ".hero-letter",
        {
          y: 150,
          rotationX: -90,
          opacity: 0,
          stagger: 0.08,
          duration: 1.5,
          ease: "power4.out",
          transformOrigin: "50% 100%",
        },
        0,
      )
        // Promotion Video Button: Fade in from left, 0.5s delay.
        .from(
          ".promo-btn",
          {
            x: -30,
            opacity: 0,
            duration: 0.8,
            ease: "cubic-bezier(0.77, 0, 0.175, 1)",
          },
          0.5,
        )
        // Add to Cart Button: Fade in from bottom, 0.7s delay
        .from(
          ".cta-btn",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "cubic-bezier(0.77, 0, 0.175, 1)",
          },
          0.7,
        )
        // Pagination: Fade in from right, 0.8s delay.
        .from(
          ".pagination-group",
          {
            x: 30,
            opacity: 0,
            duration: 0.8,
            ease: "cubic-bezier(0.77, 0, 0.175, 1)",
          },
          0.8,
        )
        // Price and Language
        .from(
          ".price-lang",
          {
            opacity: 0,
            duration: 0.8,
            ease: "cubic-bezier(0.77, 0, 0.175, 1)",
          },
          0.7,
        );

      // Scroll Animation
      const scrollerElement = document.getElementById("main-scroll-container");

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          scroller: scrollerElement || undefined,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      const mainEl = document.querySelector("main");

      // Step 1: Animate from Section 1 to Section 2 (Center -> Right)
      if (mainEl) {
        scrollTl.to(mainEl, { backgroundColor: "#FF4C00", ease: "power2.inOut" }, "step1");
      }
      scrollTl
        .to(
          ballAnimState,
          {
            x: 50,
            scale: 2.8,
            rotationY: Math.PI * 2,
            rotationX: Math.PI / 4,
            ease: "power2.inOut",
          },
          "step1",
        )
        .to(
          ".promo-btn, .price-lang, .cta-btn, .pagination-group, .hero-bg-text",
          {
            opacity: 0,
            y: -30,
            stagger: 0.02,
            ease: "none",
          },
          "step1",
        );

      // Step 2: Animate from Section 2 to Section 3 (Right -> Left)
      if (mainEl) {
        scrollTl.to(mainEl, { backgroundColor: "#304ffe", ease: "power2.inOut" }, "step2");
      }
      scrollTl
        .to(
          ballAnimState,
          {
            x: -50,
            rotationY: Math.PI * 4,
            rotationX: 0,
            ease: "power2.inOut",
          },
          "step2",
        );

      // Section 2 Content Reveal Animations
      gsap.fromTo(
        ".performance-metrics",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".section-2",
            scroller: scrollerElement || undefined,
            start: "top 60%",
          },
        }
      );
      
      gsap.fromTo(
        ".elite-control",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          delay: 0.1,
          scrollTrigger: {
            trigger: ".section-2",
            scroller: scrollerElement || undefined,
            start: "top 60%",
          },
        }
      );

      gsap.fromTo(
        ".stat-block",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.3,
          scrollTrigger: {
            trigger: ".section-2",
            scroller: scrollerElement || undefined,
            start: "top 60%",
          },
        }
      );
      
      gsap.fromTo(
        ".center-dot",
        { opacity: 0 },
        {
          opacity: 0.4,
          duration: 0.5,
          ease: "power2.out",
          delay: 0.6,
          scrollTrigger: {
            trigger: ".section-2",
            scroller: scrollerElement || undefined,
            start: "top 60%",
          },
        }
      );

      gsap.fromTo(
        ".reveal-item-3",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".section-3",
            scroller: scrollerElement || undefined,
            start: "top 60%",
          },
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="relative w-full flex flex-col">
      {/* SECTION 1 */}
      <div className="section-1 relative w-full h-[calc(100vh-48px)] md:h-[calc(100vh-64px)] lg:h-[calc(100vh-80px)] min-h-[600px] shrink-0 flex items-center justify-center overflow-hidden snap-start">
        {/* Big Background Text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden [perspective:1000px]">
          <h1 className="hero-bg-text font-sans font-black text-[clamp(50px,18vw,260px)] leading-none text-[#333333] flex items-center justify-center w-full tracking-[0.01em]">
            <div className="flex">
              {["S", "P", "A", "C", "I", "N", "G"].map((l, i) => (
                <span key={i} className="hero-letter inline-block">
                  {l}
                </span>
              ))}
            </div>
          </h1>
        </div>

        {/* Promo Video */}
        <div className="promo-btn absolute top-[104px] left-[24px] lg:top-[120px] lg:left-[48px] flex items-center gap-4 z-20">
          <button className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors group">
            <Play className="w-3 h-3 lg:w-4 lg:h-4 text-white fill-white ml-1 group-hover:scale-110 transition-transform" />
          </button>
          <span className="text-white/60 text-[14px] lg:text-[16px] w-24 leading-tight">
            Promotion video
          </span>
        </div>

        {/* Price Block */}
        <div className="price-lang absolute bottom-[120px] left-[24px] lg:bottom-[96px] lg:left-[48px] flex flex-col gap-1 z-20">
          <span className="text-[#304ffe] text-[28px] lg:text-[36px] font-bold tracking-tight">
            $34.99
          </span>
          <span className="text-white/60 text-[12px] lg:text-[14px] tracking-[0.1em] uppercase mt-1">
            SIZE: 29.5" • OFFICIAL
          </span>
        </div>

        {/* Language */}
        <div className="price-lang absolute bottom-[24px] left-[24px] lg:bottom-[48px] lg:left-[48px] z-20">
          <span className="text-white/60 text-[12px] font-medium uppercase">
            Ru
          </span>
        </div>

        {/* CTA Button */}
        <div className="cta-btn absolute bottom-[24px] left-1/2 -translate-x-1/2 lg:bottom-[48px] z-30 w-[calc(100%-48px)] lg:w-auto">
          <button className="w-full lg:w-auto bg-[#304ffe] text-white px-[24px] py-[14px] lg:px-[48px] lg:py-[16px] rounded-[8px] font-medium uppercase tracking-[0.05em] text-[14px] lg:text-[16px] hover:shadow-[0_0_30px_rgba(255,85,0,0.6)] hover:-translate-y-1 transition-all duration-300">
            Add to cart
          </button>
        </div>

        {/* Pagination Arrows */}
        <div className="pagination-group absolute bottom-[80px] right-[24px] lg:bottom-[48px] lg:right-[48px] flex gap-3 lg:gap-4 z-20">
          <button className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-white/20 flex items-center justify-center hover:border-[#304ffe] hover:bg-[#304ffe]/10 transition-all duration-300 group">
            <ChevronLeft className="w-4 h-4 lg:w-5 lg:h-5 text-white/70 group-hover:text-[#304ffe] transition-colors" />
          </button>
          <button className="w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-white/20 flex items-center justify-center hover:border-[#304ffe] hover:bg-[#304ffe]/10 transition-all duration-300 group">
            <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5 text-white/70 group-hover:text-[#304ffe] transition-colors" />
          </button>
        </div>

        {/* Vertical Pagination Text */}
        <div className="pagination-group absolute right-[16px] lg:right-[48px] top-1/2 -translate-y-1/2 z-20">
          <div className="rotate-90 origin-center text-[#304ffe] text-[12px] lg:text-[14px] tracking-[0.2em] font-medium whitespace-nowrap translate-x-1/2">
            01/06
          </div>
        </div>
      </div>

      {/* SECTION 2 */}
      <div className={`section-2 relative w-full h-[calc(100vh-48px)] md:h-[calc(100vh-64px)] lg:h-[calc(100vh-80px)] min-h-[600px] shrink-0 bg-[#0A0A0A] overflow-hidden snap-start ${inter.variable} ${anton.variable}`}>
        {/* Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Vertical lines */}
          <div className="absolute top-0 bottom-0 left-[33.33%] w-[1px] bg-[#222222]" />
          <div className="absolute top-0 bottom-0 left-[66.66%] w-[1px] bg-[#222222]" />
          {/* Horizontal lines */}
          <div className="absolute left-0 right-0 top-[33.33%] h-[1px] bg-[#222222]" />
          <div className="absolute left-0 right-0 top-[66.66%] h-[1px] bg-[#222222]" />
        </div>

        {/* Center Dot */}
        <div className="center-dot absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24px] h-[24px] rounded-full bg-[#7A7A7A] opacity-0 z-0" />

        {/* Bottom Left Label */}
        <div className="absolute bottom-[24px] left-[24px] text-[#7A7A7A] text-[12px] z-20" style={{ fontFamily: 'var(--font-inter)' }}>
          Ru
        </div>

        {/* Main Content Left Column */}
        <div className="relative z-20 h-full w-full md:w-[40%] flex flex-col justify-center pl-[24px] md:pl-[64px] pb-[40px]">
          {/* Performance Metrics */}
          <div className="flex items-center gap-2 mb-4 performance-metrics opacity-0">
            <div className="w-[8px] h-[8px] rounded-full bg-[#FF4C00]" />
            <span className="text-[#FF4C00] font-bold text-[14px] md:text-[16px] tracking-[0.04em] uppercase" style={{ fontFamily: 'var(--font-inter)' }}>
              PERFORMANCE METRICS
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-white text-[48px] md:text-[64px] uppercase leading-[1.0] tracking-[0.01em] mb-12 md:mb-16 elite-control opacity-0" style={{ fontFamily: 'var(--font-anton)' }}>
            ELITE<br />CONTROL
          </h2>

          {/* Stat Block 1 */}
          <div className="mb-[32px] md:mb-[40px] stat-block opacity-0 group">
            <div className="text-white font-bold text-[32px] md:text-[36px] leading-tight transition-transform duration-300 group-hover:-translate-y-1" style={{ fontFamily: 'var(--font-inter)' }}>100%</div>
            <div className="text-white text-[12px] md:text-[14px] uppercase tracking-[0.04em] font-bold mb-2 transition-colors duration-300 group-hover:text-[#FF4C00]" style={{ fontFamily: 'var(--font-inter)' }}>MICROFIBER COMPOSITE</div>
            <p className="text-[#B0B0B0] text-[12px] md:text-[14px] max-w-[280px] leading-relaxed transition-colors duration-300 group-hover:text-white" style={{ fontFamily: 'var(--font-inter)' }}>
              Exclusive coating material providing superior grip management in all weather conditions.
            </p>
          </div>

          {/* Stat Block 2 */}
          <div className="stat-block opacity-0 group">
            <div className="text-white font-bold text-[32px] md:text-[36px] leading-tight flex items-baseline gap-1 transition-transform duration-300 group-hover:-translate-y-1" style={{ fontFamily: 'var(--font-inter)' }}>0.5<span className="text-[20px] md:text-[24px]">mm</span></div>
            <div className="text-white text-[12px] md:text-[14px] uppercase tracking-[0.04em] font-bold mb-2 transition-colors duration-300 group-hover:text-[#FF4C00]" style={{ fontFamily: 'var(--font-inter)' }}>PEBBLE DEPTH</div>
            <p className="text-[#B0B0B0] text-[12px] md:text-[14px] max-w-[280px] leading-relaxed transition-colors duration-300 group-hover:text-white" style={{ fontFamily: 'var(--font-inter)' }}>
              Optimized surface texture for precision handling and rotational feedback.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 3 */}
      <div className="section-3 relative w-full h-[calc(100vh-48px)] md:h-[calc(100vh-64px)] lg:h-[calc(100vh-80px)] min-h-[600px] shrink-0 flex items-center justify-end px-[24px] lg:px-[80px] overflow-hidden snap-start">
        <div className="next-section-content max-w-xl z-20 flex flex-col items-end text-right">
          <h2 className="reveal-item-3 text-white text-5xl lg:text-7xl font-sans font-black uppercase tracking-wider mb-6">
            The Evolution
          </h2>
          <p className="reveal-item-3 text-white/80 text-lg lg:text-xl font-medium mb-8 leading-relaxed">
            Experience the next generation of athletic performance. A revolutionary
            aerodynamic core combined with ultra-lightweight materials to redefine
            your limits.
          </p>
          <div className="reveal-item-3 flex flex-col sm:flex-row items-end sm:items-center gap-6">
            <span className="text-white/70 font-medium tracking-widest uppercase text-sm border-b border-white/30 pb-1 cursor-pointer hover:border-white transition-colors order-2 sm:order-1">
              View Specs
            </span>
            <button className="bg-[#304ffe] text-white px-[32px] py-[16px] rounded-[8px] font-bold uppercase tracking-[0.05em] text-[14px] hover:bg-transparent hover:text-[#304ffe] hover:border-[#304ffe] border border-transparent transition-all duration-300 order-1 sm:order-2">
              Discover More
            </button>
          </div>
        </div>
      </div>

      {/* THE SPHERE */}
      <div className="absolute inset-0 pointer-events-none z-10" style={{ height: "100%" }}>
        <div className="sticky top-0 left-0 w-full h-[calc(100vh-48px)] md:h-[calc(100vh-64px)] lg:h-[calc(100vh-80px)] overflow-hidden">
          <FootballScene />
        </div>
      </div>
    </div>
  );
}
