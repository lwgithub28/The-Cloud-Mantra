"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Form from "../common/form";
import SAPSolutions from "../assests/SAP-Solutions.webp";
import AWSSolutions from "../assests/AWS Solutions.webp";
import AzureSolutions from "../assests/Azure Solutions.webp";
import GoogleCloud from "../assests/Google Cloud.webp";
import OracleCloud from "../assests/Oracle Cloud.webp";
import MultiCloudStrategy from "../assests/Multi-Cloud Strategy.webp";
import AIPoweredCompliance from "../assests/AI-Powered Compliance You Can Trust.webp";
import TransparentExplainableAI from "../assests/Transparent & Explainable AI.webp";
import "./style.css";
const page = () => {
  return (
    <div id="solutions">
      {/* BANNER */}
      <section id="banner" className="bgimg">
        <div className="container">
          <div className="row">
            <h3 className="small-head">Solutions</h3>
            <h1 className="main-head">
              Solutions That Power Growth, Resilience, and Innovation
            </h1>
            <p className="textdesc">
              Knlock the full potential of your business with tailored
              strategies across AWS, Azure, Google, Oracle, and more.
            </p>
            <div className="breadcrumb">
              <Link href="">Home</Link>
              <a>/</a>
              <Link href="">Solutions</Link>
            </div>
          </div>
        </div>
      </section>
      {/* FIT YOUR STRATEGY */}
      <section id="fit-your-strategy" className="bgimg">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-12 p-sm-0">
              <h1 className="main-head">
                Intelligent Solutions That Fit Your Strategy
              </h1>
              <p className="textdesc">
                Flexible, secure, and optimized for transformation at scale.
                Designed to accelerate innovation, reduce complexity, and align
                with your evolving business goals—across platforms, teams, and
                industries.
              </p>
            </div>
            <div className="col-lg-6 col-md-12"></div>
            <div className="row p-sm-0 center">
              <div className="col-lg-4 col-md-6 p-sm-0">
                <div className="box left">
                  <div className="box-haeder-top">
                    <div className="box-header">
                      <div className="icon-outer">
                        <div className="icon">
                          <Image
                            src={SAPSolutions}
                            alt="SAP Solutions"
                            title="SAP Solutions"
                            className="img-fluid openai"
                            unoptimized
                          />
                        </div>
                      </div>
                      <h2 className="main-head">SAP Solutions</h2>
                    </div>
                    <ul>
                      <li>Seamless SAP S/4HANA migration</li>
                      <li>Infrastructure cost optimization</li>
                      <li>Real-time data insights and analytics</li>
                      <li>Managed SAP workloads on public or hybrid cloud</li>
                    </ul>
                  </div>
                  <div className="box-haeder-bottom">
                    <p className="textdesc">
                      📌 Transform your SAP operations with agility and
                      performance
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 p-sm-0">
                <div className="box right">
                  <div className="box-haeder-top">
                    <div className="box-header">
                      <div className="icon-outer">
                        <div className="icon">
                          <Image
                            src={AWSSolutions}
                            alt="AWS Solutions"
                            title="AWSSolutions"
                            className="img-fluid"
                            unoptimized
                          />
                        </div>
                      </div>
                      <h2 className="main-head">AWS Solutions</h2>
                    </div>
                    <ul>
                      <li>
                        Application modernization & serverless architecture
                      </li>
                      <li>Secure and scalable cloud-native development</li>
                      <li>Cost-effective storage and compute services</li>
                      <li>CloudOps & DevSecOps implementation</li>
                    </ul>
                  </div>
                  <div className="box-haeder-bottom">
                    <p className="textdesc">
                      📌 From lift-and-shift to full modernization—we guide your
                      AWS journey.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 p-sm-0">
                {" "}
                <div className="box left">
                  <div className="box-haeder-top">
                    <div className="box-header">
                      <div className="icon-outer">
                        <div className="icon">
                          <Image
                            src={AzureSolutions}
                            alt="Azure Solutions"
                            title="Azure Solutions"
                            className="img-fluid"
                            unoptimized
                          />
                        </div>
                      </div>
                      <h2 className="main-head">Azure Solutions</h2>
                    </div>
                    <ul>
                      <li>Windows & Linux workloads migration</li>
                      <li>Hybrid and multi-cloud integration</li>
                      <li>Azure AI, ML, and analytics enablement</li>
                      <li>Identity, access, and security management</li>
                    </ul>
                  </div>
                  <div className="box-haeder-bottom">
                    <p className="textdesc">
                      📌 Unify your IT landscape with Azure's versatile
                      ecosystem.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 p-sm-0">
                <div className="box right">
                  <div className="box-haeder-top">
                    <div className="box-header">
                      <div className="icon-outer">
                        <div className="icon">
                          <Image
                            src={GoogleCloud}
                            alt="Google Cloud"
                            title="Google Cloud"
                            className="img-fluid"
                            unoptimized
                          />
                        </div>
                      </div>
                      <h2 className="main-head">Google Cloud</h2>
                    </div>
                    <ul>
                      <li>
                        Data lakes, big data pipelines, and real-time analytics
                      </li>
                      <li>Google Kubernetes Engine (GKE) for modern apps</li>
                      <li>Workspace and Chrome Enterprise deployments</li>
                      <li>FinOps for GCP cost visibility and control</li>
                    </ul>
                  </div>
                  <div className="box-haeder-bottom">
                    <p className="textdesc">
                      📌 Put data, speed, and innovation at the core of your
                      operations.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 p-sm-0">
                <div className="box left">
                  <div className="box-haeder-top">
                    <div className="box-header">
                      <div className="icon-outer">
                        <div className="icon">
                          <Image
                            src={OracleCloud}
                            alt="Oracle Cloud"
                            title="Oracle Cloud"
                            className="img-fluid"
                            unoptimized
                          />
                        </div>
                      </div>
                      <h2 className="main-head">Oracle Cloud</h2>
                    </div>
                    <ul>
                      <li>Oracle Autonomous Database solutions</li>
                      <li>
                        OCI (Oracle Cloud Infrastructure) migration support
                      </li>
                      <li>Integrated ERP and financial planning platforms</li>
                      <li>Licensing optimization and governance</li>
                    </ul>
                  </div>
                  <div className="box-haeder-bottom">
                    <p className="textdesc">
                      📌 Modernize Oracle workloads without compromising
                      performance.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 p-sm-0">
                {" "}
                <div className="box right">
                  <div className="box-haeder-top">
                    <div className="box-header">
                      <div className="icon-outer">
                        <div className="icon">
                          <Image
                            src={MultiCloudStrategy}
                            alt="Multi Cloud Strategy"
                            title="Multi Cloud Strategy"
                            className="img-fluid"
                            unoptimized
                          />
                        </div>
                      </div>
                      <h2 className="main-head">Multi-Cloud Strategy</h2>
                    </div>
                    <ul>
                      <li>Unified cloud governance across providers</li>
                      <li>
                        Workload placement and cost-performance optimization
                      </li>
                      <li>Cloud-native monitoring and automation</li>
                      <li>Cross-cloud data security and compliance</li>
                    </ul>
                  </div>
                  <div className="box-haeder-bottom">
                    <p className="textdesc">
                      📌 Your business. Your clouds. One seamless strategy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* AI-POWERED COMPLIANCE */}
        <div className="container">
          <div className="row" id="ai-powered-compliance">
            <div className="col-lg-7 col-md-12 left">
              <h2 className="main-head">AI-Powered Compliance You Can Trust</h2>
              <p className="textdesc">
                Expertly manage risk and uphold ethical standards to protect
                your organization’s reputation with AI-powered transcription,
                on-screen monitoring, complaint voice AI automation, real-time
                compliance script guidance, and automated privacy data
                redaction.<br></br>
                <br></br>
                Enhance audit readiness, ensure regulatory alignment across
                jurisdictions, and empower your teams with actionable
                insights—without compromising speed or security. Scalable,
                intelligent, and always up-to-date, our solutions help you stay
                ahead of compliance challenges in a fast-evolving digital world.
              </p>
              <Link href="/contact-us" className="common-btn">
                Contact Us
              </Link>
            </div>
            <div className="col-md-5 right">
              <Image
                src={AIPoweredCompliance}
                alt="AI-Powered Compliance You Can Trust"
                title="AI-Powered Compliance You Can Trust"
                className="img-fluid"
                unoptimized
              />
            </div>
          </div>
        </div>
        {/* TRANSPARENT & EXPLAINABLE AI */}
        <div className="container" id="transparent-explainable-ai">
          <div className="row">
            <div className="col-md-7 p-sm-0">
              <h2 className="main-head">Transparent & Explainable AI</h2>
              <p className="textdesc">
                As AI takes on a growing role in decision-making, transparency
                isn't optional—it's essential. Our solutions are engineered for
                explainability at every level, giving compliance teams,
                auditors, and stakeholders the visibility they need to trust the
                technology.
              </p>
            </div>
            <Image
              src={TransparentExplainableAI}
              alt="Transparent & Explainable AI"
              title="Transparent & Explainable AI"
              className="img-fluid TransparentExplainableAI"
              unoptimized
            />
          </div>
          <div className="row Transparent-Explainable-row">
            <div className="col-md-4 Transparent-box">
              <h4>Model Transparency & Audit Logs</h4>
              <p>
                Every AI decision is recorded and traceable with time-stamped
                audit logs and explainable logic trees, making it easy to
                demonstrate accountability.
              </p>
            </div>
            <div className="col-md-4 Transparent-box">
              <h4>Human-in-the-Loop Review</h4>
              <p>
                Sensitive cases can be routed for manual oversight, ensuring
                human judgment is always part of critical decision-making
                processes.
              </p>
            </div>
            <div className="col-md-4 Transparent-box">
              <h4>Configurable Guardrails</h4>
              <p>
                Predefined and customizable rules ensure that AI behavior aligns
                with your company’s values, regulatory policies, and risk
                thresholds.
              </p>
            </div>
          </div>
        </div>
        {/* FORM */}
        <Form />
      </section>
      {/* ALWAYS EXPLORING */}
      <div id="always-exploring" className="bgimg">
        <div className="container">
          <div className="row">
            <h2 className="main-head">We’re Always Exploring What’s Next</h2>
            <p className="textdesc">
              Talk to us about your sector — we’re already building the future
              for it. Whether you’re in a niche market or launching something
              new, our AI-first approach is built to adapt, scale, and deliver
              impact where it matters most. Let’s shape what’s next—together.
            </p>
            <div className="double-btn">
              <Link href="" className="common-btn">
                Schedule a demo
              </Link>
              <Link href="" className="common-btn">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
