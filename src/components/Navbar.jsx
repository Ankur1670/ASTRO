"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { navbarData } from "@/data/main";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`custom-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container navbar-inner">

          {/* LOGO */}
          <Link href="/" className="logo">
            <img
              src={navbarData.logo.src}
              alt={navbarData.logo.alt}
              className="logo-img"
            />
          </Link>

          {/* DESKTOP LINKS */}
          <div className="nav-links">
            {navbarData.links.map((item, i) => (
              <Link key={i} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>

          {/* MOBILE TOGGLER */}
          <div className="hamburger" onClick={() => setOpen(true)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <div className={`mobile-drawer ${open ? "active" : ""}`}>
        <div className="drawer-header">
          <img
            src={navbarData.logo.src}
            alt={navbarData.logo.alt}
            className="drawer-logo"
          />

          <button className="drawer-close" onClick={() => setOpen(false)}>
            ×
          </button>
        </div>


        <div className="drawer-links">
          {navbarData.links.map((item, i) => (
            <Link key={i} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div
        className={`drawer-overlay ${open ? "active" : ""}`}
        onClick={() => setOpen(false)}
      ></div>
    </>
  );
}
