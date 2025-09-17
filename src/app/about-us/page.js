"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Form from "../common/form";
import Upgrade from "../common/upgrade";
import RedefiningRealWorld from "../assests/Redefining real-world problem-solving with AI.webp";
import Timmy from "../assests/timmy.webp";
import breakthrough from "../assests/breakthrough.webp";
import geoawesome from "../assests/geoawesome.webp";
import govtech from "../assests/gov-tech-2024.webp";
import timecover from "../assests/time-cover.webp";
import sap from "../assests/sap.webp";
import aws from "../assests/aws.webp";
import microsoft from "../assests/microsoft.webp";
import googlecloud from "../assests/google-cloud.webp";
import oracle from "../assests/oracle.webp";
import ibm from "../assests/ibm.webp";
import group from "../assests/group.webp";
import CloudMantra from "../assests/Why Forward-Thinking Teams Choose Cloud Mantra.webp";
import ArthurDowson from "../assests/Arthur Dowson.webp";
import AlanBegham from "../assests/Alan Begham.webp";
import SophiaBennett from "../assests/Sophia Bennett.webp";
import EthanBrooks from "../assests/Ethan Brooks.webp";
import IslaRivera from "../assests/Isla Rivera.webp";
import TimBearton from "../assests/Tim Bearton.webp";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./style.css";
const page = () => {
  return (
    <div id="about-us">
      {/* BANNER */}
      <section id="banner" className="bgimg">
        <div className="container">
          <div className="row">
            <h3 className="small-head">About Us</h3>
            <h1 className="main-head">
              We’re pioneering real world problem solving powered by AI.
            </h1>
            <p className="textdesc">
              "We harness the power of artificial intelligence to tackle
              real-world challenges—transforming industries, streamlining
              operations, and delivering smarter solutions that make an impact."
            </p>
            <div className="breadcrumb">
              <Link href="">Home</Link>
              <a>/</a>
              <Link href="">About Us</Link>
            </div>
          </div>
        </div>
      </section>
      {/* CONNECTED COMMUNITIES */}
      <section id="connected-communities">
        <div className="container">
          <div className="row">
            <h2 className="main-head">
              Redefining real-world problem-solving with AI, computer vision,
              and spatial analytics—empowering smarter decisions for safer, more
              connected communities.
            </h2>
          </div>
          <div className="row connected-communities-inner">
            <div className="col-md-7 left">
              <p className="textdesc">
                We are redefining real-world problem-solving through the power
                of artificial intelligence, computer vision, and spatial
                analytics. By turning complex data into actionable insights, we
                help governments and enterprises make faster, smarter decisions
                that drive measurable impact. Our solutions are built to address
                the challenges of today’s dynamic environments—enhancing
                operational efficiency, safety, and responsiveness.
                <br></br>
                <br></br>
                Whether it's optimizing urban mobility, improving public safety,
                or enabling intelligent infrastructure, our advanced
                technologies work in real time to deliver results where they
                matter most. We empower communities to become more connected,
                resilient, and future-ready.
              </p>
              <div className="icon-group">
                <Image
                  src={Timmy}
                  alt="Timmy"
                  title="Timmy"
                  className="img-fluid"
                  unoptimized
                />
                <Image
                  src={breakthrough}
                  alt="breakthrough"
                  title="breakthrough"
                  className="img-fluid"
                  unoptimized
                />
                <Image
                  src={geoawesome}
                  alt="geoawesome"
                  title="geoawesome"
                  className="img-fluid"
                  unoptimized
                />
                <Image
                  src={govtech}
                  alt="govtech"
                  title="govtech"
                  className="img-fluid"
                  unoptimized
                />
                <Image
                  src={timecover}
                  alt="timecover"
                  title="timecover"
                  className="img-fluid"
                  unoptimized
                />
              </div>
              <Link href="/contact-us" className="common-btn">
                Contact Now
              </Link>
            </div>
            <div className="col-md-5 right">
              <Image
                src={RedefiningRealWorld}
                alt="Redefining real-world problem-solving with AI"
                title="Redefining real-world problem-solving with AI"
                className="img-fluid"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>
      {/* TRUSTED TECHNOLOGY PARTNERS */}
      <section id="trusted-technology-partners">
        <div className="container">
          <div className="row">
            <h2 className="main-head">Trusted Technology Partners</h2>
            <p className="textdesc">
              At Cloud Mantra, we collaborate with global technology leaders to
              deliver cutting-edge, scalable solutions. Our strategic
              partnerships empower us to stay ahead of the curve and bring our
              clients the very best in innovation, security, and performance.
            </p>
          </div>
          <div className="trusted-technology-partners-icons">
            <Image
              src={sap}
              alt="sap"
              title="sap"
              className="img-fluid sap"
              unoptimized
            />
            <Image
              src={aws}
              alt="aws"
              title="aws"
              className="img-fluid aws"
              unoptimized
            />
            <Image
              src={microsoft}
              alt="microsoft"
              title="microsoft"
              className="img-fluid microsoft"
              unoptimized
            />
            <Image
              src={googlecloud}
              alt="google-cloud"
              title="google-cloud"
              className="img-fluid google-cloud"
              unoptimized
            />
            <Image
              src={oracle}
              alt="oracle"
              title="oracle"
              className="img-fluid oracle"
              unoptimized
            />
            <Image
              src={ibm}
              alt="ibm"
              title="ibm"
              className="img-fluid ibm"
              unoptimized
            />
          </div>
          <div className="row creativity">
            <div className="col-lg-6 col-md-12 left">
              <h2>Mission</h2>
              <p>
                Our mission is to transform how the world solves complex,
                real-world problems through the power of artificial
                intelligence, computer vision, and spatial analytics. We develop
                intelligent, scalable solutions that empower governments,
                cities, and enterprises to act with speed, precision, and
                impact—enhancing safety, improving efficiency, and building more
                connected communities.<br></br>
                <br></br> We are driven by the belief that advanced technologies
                should serve humanity—not complicate it. Whether it’s helping a
                city reduce traffic congestion through predictive analytics,
                enabling real-time threat detection for safer public spaces, or
                streamlining industrial operations with automation and
                insight—we design systems that see deeper, learn faster, and
                adapt intelligently.<br></br>
                <br></br> At Cloud Mantra, innovation is not just about
                algorithms and data—it's about outcomes. It's about turning
                intelligence into action, data into decisions, and problems into
                possibilities. Our mission is to bridge the gap between
                technology and real-world impact, one solution at a time.
              </p>
              <Link href="/contact-us" className="common-btn">
                Contact Now
              </Link>
            </div>
            <div className="col-lg-6 col-md-12 right">
              <h3>AI-Powered Creativity, Human-Driven Strategy</h3>
              <p>
                At Cloud Mantra, we believe the best solutions emerge when
                machine intelligence meets human insight. Our approach blends
                the limitless possibilities of AI with the nuance, empathy, and
                foresight that only people can bring.
              </p>
              <div className="head-desc">
                <h3>Data-Driven, Purpose-Led</h3>
                <p>
                  We transform raw data into meaningful, actionable outcomes.
                </p>
              </div>
              <div className="head-desc">
                <h3>Intelligent Automation</h3>
                <p>
                  We harness AI to streamline operations, reduce complexity, and
                  scale faster.
                </p>
              </div>
              <div className="head-desc">
                <h3>Strategic Human Insight</h3>
                <p>
                  Our experts bring deep industry knowledge and strategic
                  thinking to every solution.
                </p>
              </div>
              <div className="image-box">
                <div className="image">
                  <Image
                    src={group}
                    alt="group"
                    title="group"
                    className="img-fluid"
                    unoptimized
                  />
                </div>
                <div className="content">
                  <h4>124K+ Active</h4>
                  <p>Users World-wide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container choose-cloud-mantra">
          <div className="row">
            <div className="col-lg-8 col-md-12 p-sm-0">
              <h2 className="main-head">
                Why Forward-Thinking Teams Choose Cloud Mantra
              </h2>
            </div>
            <div className="col-lg-5 col-md-12"></div>
            <div className="col-lg-7 col-md-12 p-sm-0">
              <p className="textdesc">
                With a cloud-native approach, we’re not just solving
                problems—we’re shaping a future where technology responds as
                quickly as the world changes. It’s how we stay agile, resilient,
                and ready to transform complexity into clarity at any scale.
              </p>
            </div>
          </div>
          <div className="row choose-inner">
            <div className="col-lg-4 col-md-6 left">
              <Image
                src={CloudMantra}
                alt="Why Forward-Thinking Teams Choose Cloud Mantra"
                title="Why Forward-Thinking Teams Choose Cloud Mantra"
                className="img-fluid"
                unoptimized
              />
            </div>
            <div className="col-lg-5 col-md-6 p-sm-0">
              <div className="middle">
                <p className="textdesc">
                  We believe the future belongs to those who can adapt fast,
                  scale smart, and innovate without limits. That’s why we’ve
                  built our foundation in the cloud.<br></br>
                  <br></br> The cloud is more than infrastructure—it's our
                  launchpad for innovation. It powers real-time AI performance,
                  fuels global collaboration, and ensures our solutions never
                  stand still. From instant updates to on-demand scalability, it
                  allows us to evolve continuously, securely, and intelligently.
                </p>
                <Link href="/contact-us" className="common-btn">
                  Contact Now
                </Link>
              </div>
            </div>
            <div className="col-lg-3 col-md-12 right">
              <div className="first-box">
                <h3>5x</h3>
                <h5>Driven by Purpose, Fueled by AI</h5>
                <p>Solving real-world challenges with purposeful AI.</p>
              </div>
              <div className="second-box">
                <h3>3x</h3>
                <h5>Empowering futures</h5>
                <p>Shaping tomorrow with smart solutions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* REAL RESULTS */}
      <section id="real-results">
        <div className="container">
          <div className="row">
            <h2 className="main-head">
              Smart AI Solutions That Delivered Real Results
            </h2>
            <p className="textdesc">
              Our AI-powered technologies are solving real-world
              challenges—improving safety, optimizing operations, and creating
              measurable impact across industries.
            </p>
          </div>
          <div className="row real-results-top">
            <div className="col-lg-3 col-md-6 p-sm-0">
              <div className="result-box left">
                <h3>AI Projects</h3>
                <p>Lorem Ipsum is simply dummy text of the printing and</p>
                <h2>120+</h2>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 p-sm-0">
              <div className="result-box right">
                <h3>Global Clients</h3>
                <p>Lorem Ipsum is simply dummy text of the printing and</p>
                <h2>2000+</h2>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 p-sm-0">
              <div className="result-box left">
                <h3>AI Expert</h3>
                <p>Lorem Ipsum is simply dummy text of the printing and</p>
                <h2>30+</h2>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 p-sm-0">
              <div className="result-box right">
                <h3>Client Satisfaction</h3>
                <p>Lorem Ipsum is simply dummy text of the printing and</p>
                <h2>98%</h2>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* MEET MISSION */}
      <section id="meet-mission">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-12 p-sm-0">
              <div className="left">
                <h2 className="main-head">Meet the Minds Behind the Mission</h2>
                <p className="textdesc">
                  We’re a diverse team of AI experts, engineers, data
                  scientists, and industry leaders united by one purpose: to
                  solve real-world problems with intelligence, precision, and
                  impact.
                </p>
                <Link href="" className="common-btn">
                  Contact With Team
                </Link>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="row">
                <div className="col-md-4 mission-outer">
                  <div className="team-box">
                    <Image
                      src={ArthurDowson}
                      alt="ArthurDowson"
                      title="ArthurDowson"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h4>Arthur Dowson</h4>
                      <p>CEO Cloud Mantra</p>
                      <div className="social-icons">
                        <FaFacebookF />
                        <FaInstagram />
                        <FaLinkedinIn />
                        <FaXTwitter />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mission-outer">
                  <div className="team-box">
                    <Image
                      src={AlanBegham}
                      alt="Alan Begham"
                      title="Alan Begham"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h4>Alan Begham</h4>
                      <p>AI Programmer</p>
                      <div className="social-icons">
                        <FaFacebookF />
                        <FaInstagram />
                        <FaLinkedinIn />
                        <FaXTwitter />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mission-outer">
                  <div className="team-box">
                    <Image
                      src={SophiaBennett}
                      alt="Sophia Bennett"
                      title="Sophia Bennett"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h4>Sophia Bennett</h4>
                      <p>Security Analyst</p>
                      <div className="social-icons">
                        <FaFacebookF />
                        <FaInstagram />
                        <FaLinkedinIn />
                        <FaXTwitter />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mission-outer">
                  <div className="team-box">
                    <Image
                      src={EthanBrooks}
                      alt="Ethan Brooks"
                      title="Ethan Brooks"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h4>Ethan Brooks</h4>
                      <p>Head of Research</p>
                      <div className="social-icons">
                        <FaFacebookF />
                        <FaInstagram />
                        <FaLinkedinIn />
                        <FaXTwitter />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mission-outer">
                  <div className="team-box">
                    <Image
                      src={IslaRivera}
                      alt="Isla Rivera"
                      title="Isla Rivera"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h4>Isla Rivera</h4>
                      <p>AI Advisor</p>
                      <div className="social-icons">
                        <FaFacebookF />
                        <FaInstagram />
                        <FaLinkedinIn />
                        <FaXTwitter />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 mission-outer">
                  <div className="team-box">
                    <Image
                      src={TimBearton}
                      alt="Tim Bearton"
                      title="Tim Bearton"
                      className="img-fluid"
                      unoptimized
                    />
                    <div className="content">
                      <h4>Tim Bearton</h4>
                      <p>Data Scientist</p>
                      <div className="social-icons">
                        <FaFacebookF />
                        <FaInstagram />
                        <FaLinkedinIn />
                        <FaXTwitter />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* GREAT TOGETHER */}
      <Form />
      {/* UPGRADE */}
      <Upgrade />
    </div>
  );
};

export default page;
