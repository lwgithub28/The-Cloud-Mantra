"use client";
import "./style.css";
import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt } from "react-icons/fa";
import { MdMail } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import Form from "../common/form";
import Sap from "../assests/white-sap.webp";
import aws from "../assests/white-aws.webp";
import microsoft from "../assests/white-microsoft.webp";
import googlecloud from "../assests/white-google-cloud.webp";
import oracle from "../assests/white-oracle.webp";
import ibm from "../assests/white-ibm.webp";
const page = () => {
  return (
    <>
      <div id="contact-us">
        {/* BANNER */}
        <section id="banner" className="bgimg">
          <div className="container">
            <div className="row">
              <h3 className="small-head">Contact</h3>
              <h1 className="main-head">
                We’re Here To Help You Transform With Confidence.
              </h1>
              <p className="textdesc">
                Whether you're exploring solutions or ready to start, our
                experts are just a message away.
              </p>
              <div className="breadcrumb">
                <Link href="">Home</Link>
                <a>/</a>
                <Link href="">Contact</Link>
              </div>
            </div>
          </div>
        </section>
        {/* CONVERSATION TEAM TODAY */}
        <section id="conversation-team-today" className="bgimg">
          <div className="container">
            <div className="row">
              <h1 className="main-head">
                Start the Conversation with Our Team Today.
              </h1>
              <p className="textdesc">
                Have a question or a project in mind? <br></br>
                Our team is ready to explore ideas, solve challenges, and build
                smart solutions with you.
              </p>
            </div>
            <div className="row icon-box-top">
              <div className="col-md-4 p-sm-0">
                <div className="icon-box">
                  <div className="icon">
                    <FaPhoneAlt />
                  </div>
                  <div className="content">
                    <h5>Call us today & Experience</h5>
                    <p>
                      <Link href="tel:+1 ( 076) 1-8523-398">
                        +1 ( 076) 1-8523-398
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 p-sm-0">
                <div className="icon-box mail">
                  <div className="icon">
                    <MdMail />
                  </div>
                  <div className="content">
                    <h5>Email address</h5>
                    <p>
                      <Link href="mailto:info@thecloudmantra.com">
                        info@thecloudmantra.com
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-md-4 p-sm-0">
                <div className="icon-box map">
                  <div className="icon">
                    <FaMapMarkerAlt />
                  </div>
                  <div className="content">
                    <h5>Office Location</h5>
                    <p>
                      <Link
                        href="https://maps.app.goo.gl/TnEuneJ7qJKzrzVS7"
                        target="_blank"
                      >
                        123 High Street LN1 1AB United Kingdom
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* MAP */}
          <div className="container" id="map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2383.45233318749!2d-0.6698450242065733!3d53.31725387690105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487856db3ed7e329%3A0x50753d7ba90d377f!2s123%20High%20St%2C%20Sturton%20by%20Stow%2C%20Lincoln%20LN1%202AE%2C%20UK!5e0!3m2!1sen!2sin!4v1755857130683!5m2!1sen!2sin"
              style={{ border: 0, filter: "grayscale(100%)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          {/* TRUSTED TECHNOLOGY PARTNERS */}
          <div id="trusted-technology-partners" className="bgimg">
            <div className="container">
              <div className="row">
                <h1 className="main-head">Trusted Technology Partners</h1>
                <p className="textdesc">
                  At Cloud Mantra, we collaborate with global technology leaders
                  to deliver cutting-edge, scalable solutions. Our strategic
                  partnerships empower us to stay ahead of the curve and bring
                  our clients the very best in innovation, security, and
                  performance.
                </p>
              </div>
              <div className="all-logo">
                <div className="logo">
                  <Image
                    src={Sap}
                    alt="Sap"
                    title="Sap"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
                <div className="logo">
                  <Image
                    src={aws}
                    alt="aws"
                    title="aws"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
                <div className="logo">
                  <Image
                    src={microsoft}
                    alt="microsoft"
                    title="microsoft"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
                <div className="logo">
                  {" "}
                  <Image
                    src={googlecloud}
                    alt="googlecloud"
                    title="googlecloud"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
                <div className="logo">
                  {" "}
                  <Image
                    src={oracle}
                    alt="oracle"
                    title="oracle"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
                <div className="logo">
                  {" "}
                  <Image
                    src={ibm}
                    alt="ibm"
                    title="ibm"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* FORM */}
        <Form />
        {/* JOURNEY TODAY */}
        <div id="journey-today" className="bgimg">
          <div className="container">
            <div className="row">
              <h2 className="main-head">Start Your AI Journey Today</h2>
              <p className="textdesc">
                Discover tailored strategies built around your unique business
                goals—whether you're automating workflows, enhancing customer
                experiences, or ensuring regulatory compliance. From idea to
                execution, we’ll help you unlock real, measurable value through
                responsible and scalable AI.
              </p>
              <div className="double-btn">
                <Link href="" className="common-btn">
                  Schedule a demo
                </Link>
                <Link href="" className="common-btn">
                  Talk to an AI Expert
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
