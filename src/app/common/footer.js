import React from "react";
import Image from "next/image";
import Logo from "../assests/logo.webp";
import Link from "next/link";
import { RiFacebookBoxFill } from "react-icons/ri";
import { FaGooglePlusG } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io5";
import "./style.css";
const footer = () => {
  return (
    <>
      <footer id="footer" className="bgimg">
        <div className="container">
          <div className="row bgimg">
            <div className="col-lg-2 col-md-4">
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
            <div className="col-lg-5 col-md-8 top">
              <h5>Ai Services</h5>
              <div className="services-links">
                <ul>
                  <li>Revenue Enhancement</li>
                  <li>Cost Reduction</li>
                  <li>Cash Optimization</li>
                  <li>Customer Outreach Personalization</li>
                  <li>Smart Product Combinations and Bundling</li>
                  <li>Supply Chain and Route Optimization</li>
                  <li>Sales and Marketing Automation</li>
                </ul>
                <ul>
                  <li>
                    <Link href="/about-us">About Us</Link>
                  </li>
                  <li>
                    <Link href="/what-we-do">What We Do</Link>
                  </li>
                  <li>
                    <Link href="/solutions">Solutions</Link>
                  </li>
                  <li>
                    <Link href="/indusatries">Industries</Link>
                  </li>
                  <li>
                    <Link href="/contact-us">Contact Us</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-5 col-md-8 contact-us">
              <h5>Contact us</h5>
              <div className="services-links">
                <ul>
                  <li>
                    <Link href="tel:+1 ( 076) 1-8523-398">
                      +1 ( 076) 1-8523-398
                    </Link>
                  </li>
                  <li>
                    {" "}
                    <Link href="tel:+1 ( 076) 1-8523-398">
                      +1 ( 076) 1-8523-398
                    </Link>
                  </li>
                </ul>
                <ul>
                  <li>
                    <Link href="mailto:info@thecloudmantra.com">
                      info@thecloudmantra.com
                    </Link>
                  </li>
                </ul>
              </div>
              <h5 className="top-space">Follow us</h5>
              <div className="all-icons">
                <a href="">
                  <span>
                    <RiFacebookBoxFill />
                  </span>
                </a>
                <a href="">
                  <span>
                    <FaGooglePlusG />
                  </span>
                </a>
                <a href="">
                  <span>
                    <FaInstagram />
                  </span>
                </a>
                <a href="">
                  <span>
                    <IoLogoYoutube />
                  </span>
                </a>
              </div>
              <h5 className="top-space">Location</h5>
              <ul>
                <li>
                  <Link
                    href="https://maps.app.goo.gl/TnEuneJ7qJKzrzVS7"
                    target="_blank"
                  >
                    123 High Street LN1 1AB United Kingdom
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="row top-spacing">
            <div className="col-lg-2 col-md-12"></div>
            <div className="col-lg-5 col-md-6">
              <h5>Copyright</h5>
              <h5>Privacy</h5>
              <h5>All rights reserved</h5>
            </div>
            <div className="col-lg-5 col-md-6 middle">
              <h5>© 2025 — CloudMantra</h5>
            </div>
          </div>
        </div>
      </footer>
      <div id="footer-bottom"></div>
    </>
  );
};

export default footer;
