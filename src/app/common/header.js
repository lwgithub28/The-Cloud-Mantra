"use client";
import React, { useState, useEffect } from "react";
import { RxHamburgerMenu, RxCross2 } from "react-icons/rx";
import Image from "next/image";
import Link from "next/link";
import Logo from "../assests/logo.webp";
import "./style.css";

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  // Disable body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
  }, [isOpen]);
  return (
    <>
      <header id="header" className="desktop-header">
        <div className="container header-inner">
          <div className="left-menu">
            <ul className="menu">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about-us">About Us</Link>
              </li>
              <li>
                <Link href="/what-we-do">What We Do</Link>
              </li>
              <li>
                <Link href="/solutions">Solutions</Link>
              </li>
            </ul>
          </div>
          <div className="middle-logo">
            <Link href="/">
              <Image
                src={Logo}
                alt="Logo"
                title="Logo"
                className="img-fluid"
                unoptimized
              />
            </Link>
          </div>
          <div className="right-menu">
            <ul className="menu">
              <li>
                <Link href="/indusatries">Industries</Link>
              </li>
              <li>
                <Link href="/contact-us">Contact</Link>
              </li>
            </ul>
            <Link href="/contact-us" className="common-btn">
              Get Started
            </Link>
          </div>
        </div>
      </header>
      <header id="header" className="mobile-header">
        <div className="container header-inner">
          <div className="logo">
            <Link href="/">
              <Image
                src={Logo}
                alt="Logo"
                title="Logo"
                className="img-fluid"
                unoptimized
              />
            </Link>
          </div>

          {/* Hamburger Button */}
          <button
            className={`hamburger ${isOpen ? "active" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <RxCross2 className="cross" />
            <RxHamburgerMenu className="hamburger-menu" />
          </button>
        </div>

        {/* Full-Screen Mobile Menu */}
        <div className={`mobile-menu-overlay ${isOpen ? "open" : ""}`}>
          <ul className="menu">
            <li>
              <Link href="/" onClick={() => setIsOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about-us" onClick={() => setIsOpen(false)}>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/what-we-do" onClick={() => setIsOpen(false)}>
                What We Do
              </Link>
            </li>
            <li>
              <Link href="/solutions" onClick={() => setIsOpen(false)}>
                Solutions
              </Link>
            </li>
            <li>
              <Link href="/industries" onClick={() => setIsOpen(false)}>
                Industries
              </Link>
            </li>
            <li>
              <Link href="/contact-us" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
            </li>
          </ul>
          <Link href="/contact-us" className="common-btn">
            Get Started
          </Link>
        </div>
      </header>
    </>
  );
}
