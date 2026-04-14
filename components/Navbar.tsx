"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const appBtnRef = useRef<HTMLButtonElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);

  // ── Mount entrance animation ──
  useEffect(() => {
    setHasMounted(true);

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      pillRef.current,
      { y: -80, opacity: 0, scale: 0.85 },
      { y: 0, opacity: 1, scale: 1, duration: 1.0, delay: 0.3 },
    );

    tl.fromTo(
      logoRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.6 },
      "-=0.4",
    );

    tl.fromTo(
      appBtnRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.5 },
      "-=0.3",
    );

    tl.fromTo(
      hamburgerRef.current,
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 0.5 },
      "-=0.3",
    );

    return () => {
      tl.kill();
    };
  }, []);

  // ── Scroll detection for morph effect ──
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Scroll morph animation ──
  useEffect(() => {
    if (!pillRef.current) return;

    if (isScrolled) {
      gsap.to(pillRef.current, {
        paddingTop: 6,
        paddingBottom: 6,
        duration: 0.5,
        ease: "power2.out",
      });
    } else {
      gsap.to(pillRef.current, {
        paddingTop: 12,
        paddingBottom: 12,
        duration: 0.5,
        ease: "power2.out",
      });
    }
  }, [isScrolled]);

  // ── Animated border glow pulse ──
  useEffect(() => {
    if (!glowRef.current) return;

    const glowAnim = gsap.to(glowRef.current, {
      opacity: 0.6,
      duration: 2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    return () => {
      glowAnim.kill();
    };
  }, []);

  // ── Menu overlay animation ──
  const toggleMenu = useCallback(() => {
    if (!menuOpen) {
      setMenuOpen(true);
      // Animate in after state update
      requestAnimationFrame(() => {
        if (overlayRef.current && menuItemsRef.current) {
          gsap.fromTo(
            overlayRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.4, ease: "power2.out" },
          );
          gsap.fromTo(
            menuItemsRef.current?.children ?? [],
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.08,
              ease: "power3.out",
              delay: 0.15,
            },
          );
        }
      });
    } else {
      // Animate out, then close
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => setMenuOpen(false),
        });
      } else {
        setMenuOpen(false);
      }
    }
  }, [menuOpen]);

  return (
    <>
      {/* ── Main Navbar ── */}
      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-[100] flex justify-center px-4 sm:px-6"
        style={{
          paddingTop: isScrolled ? 12 : 24,
          transition: "padding 0.5s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div
          ref={pillRef}
          className="navbar-pill"
          style={{
            opacity: hasMounted ? undefined : 0,
          }}
        >
          {/* Animated border glow overlay */}
          <div ref={glowRef} className="navbar-glow" aria-hidden="true" />

          <div className="navbar-inner">
            {/* Logo */}
            <div ref={logoRef} className="navbar-logo">
              <Image
                src="/logo.png"
                alt="Raid Arena Logo"
                width={100}
                height={34}
                priority
                className="object-contain drop-shadow-lg navbar-logo-img"
                style={{ width: "auto", height: "auto" }}
              />
            </div>

            {/* Right side controls */}
            <div className="navbar-controls">
              {/* App CTA Button */}
              <button
                ref={appBtnRef}
                className="navbar-app-btn"
                aria-label="Open App"
                onClick={() => window.open('https://app.raidarena.fun', '_blank')}
              >
                <span className="navbar-app-btn-glow" aria-hidden="true" />
                <span className="navbar-app-btn-text">App</span>
              </button>

              {/* Animated Hamburger */}
              <button
                ref={hamburgerRef}
                className={`navbar-hamburger ${menuOpen ? "is-open" : ""}`}
                onClick={toggleMenu}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                <span className="hamburger-bar hamburger-bar--top" />
                <span className="hamburger-bar hamburger-bar--mid" />
                <span className="hamburger-bar hamburger-bar--bot" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Full-screen Menu Overlay ── */}
      {menuOpen && (
        <div ref={overlayRef} className="navbar-overlay" style={{ opacity: 0 }}>
          <div ref={menuItemsRef} className="navbar-overlay-content">
            <a
              href="#home"
              className="navbar-overlay-link"
              onClick={toggleMenu}
            >
              Home
            </a>
            <a
              href="#about"
              className="navbar-overlay-link"
              onClick={toggleMenu}
            >
              About
            </a>
            <a
              href="#history"
              className="navbar-overlay-link"
              onClick={toggleMenu}
            >
              Timeline
            </a>
            <a
              href="#fight-for-honor"
              className="navbar-overlay-link"
              onClick={toggleMenu}
            >
              Fight for Honor
            </a>
            <a
              href="#bibliotheca"
              className="navbar-overlay-link"
              onClick={toggleMenu}
            >
              Bibliotheca
            </a>
            <button className="navbar-overlay-cta" onClick={() => { toggleMenu(); window.open('https://app.raidarena.fun', '_blank'); }}>
              Launch App
            </button>

            {/* Social Icons Row */}
            <div className="navbar-overlay-socials">
              <a
                href="https://t.me/RaidArenaFun"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-overlay-social-btn"
                aria-label="Telegram"
              >
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </a>
              <a
                href="https://x.com/RaidArenaFun"
                target="_blank"
                rel="noopener noreferrer"
                className="navbar-overlay-social-btn"
                aria-label="X (Twitter)"
              >
                <svg
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
