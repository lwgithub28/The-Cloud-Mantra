"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import "./style.css";
import Image from "next/image";
import { MdOutlineArrowOutward } from "react-icons/md";
import { TiArrowSortedDown } from "react-icons/ti";
import Upgrade from "../common/upgrade";
import Form from "../common/form";
import InnovativeServices from "../assests/Innovative Services for the AI-Driven World.webp";
import RevenueEnhancement from "../assests/Revenue Enhancement.webp";
import CostReduction from "../assests/Cost Reduction.webp";
import CashOptimization from "../assests/Cash Optimization.webp";
import CustomerOutreachPersonalization from "../assests/Customer Outreach Personalization.webp";
import SmartProduct from "../assests/Smart Product Combinations & Bundling.webp";
import RouteOptimization from "../assests/Supply Chain & Route Optimization.webp";
import MarketingAutomation from "../assests/Sales & Marketing Automation.webp";
import PredictivePrescriptiveAnalytics from "../assests/Predictive & Prescriptive Analytics.webp";
import Collect from "../assests/Collect.webp";
import Analyze from "../assests/Analyze.webp";
import Summarize from "../assests/Summarize.webp";
import AiResults from "../assests/Ai Results.webp";
import RealAdvantage from "../assests/How We Turn AI into Real Advantage.webp";
import IndustrySpecificAI from "../assests/Industry-Specific AI.webp";
import DeepDomain from "../assests/Deep Domain and Data Expertise.webp";
import EnterpriseGrade from "../assests/Enterprise-Grade Security & Compliance.webp";
import BusinessGrowth from "../assests/Results That Drive Business Growth.webp";
const faqs = [
  {
    question: "1.  What services do you offer?",
    answer:
      "We provide end-to-end cloud and AI solutions, including cloud migration, architecture design, AI integration, DevOps, and managed services tailored to your industry needs.",
  },
  {
    question: "2. Which cloud platforms do you work with?",
    answer:
      "Yes, Next.js is open-source and free to use under the MIT license.",
  },
  {
    question: "3. How do you ensure data security and compliance?",
    answer:
      "React is a library for building UI, while Next.js is a full framework built on top of React with features like routing, SSR, and API routes.",
  },
  {
    question: "4. How do we get started with your team?",
    answer:
      "React is a library for building UI, while Next.js is a full framework built on top of React with features like routing, SSR, and API routes.",
  },
];
const page = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const contentRefs = useRef([]);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    contentRefs.current.forEach((ref, idx) => {
      if (ref) {
        if (openIndex === idx) {
          ref.style.maxHeight = ref.scrollHeight + "px";
        } else {
          ref.style.maxHeight = "0px";
        }
      }
    });
  }, [openIndex]);
  return (
    <>
      <div id="what-we-do">
        {/* BANNER */}
        <section id="banner" className="bgimg">
          <div className="container">
            <div className="row">
              <h3 className="small-head">What We Do</h3>
              <h1 className="main-head">
                Delivering Intelligent, End-to-End Business Transformation That
                Drives Real Outcomes
              </h1>
              <p className="textdesc">
                At Cloud Mantra, we help businesses grow smarter by using data,
                AI, and automation to drive tangible results. Here’s how we do
                it:
              </p>
              <div className="breadcrumb">
                <Link href="">Home</Link>
                <a>/</a>
                <Link href="">What We Do</Link>
              </div>
            </div>
          </div>
        </section>
        {/* INNOVATIVE SERVICES FOR THE AI-DRIVEN WORLD */}
        <section id="Innovative-Services">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12">
                <h2 className="main-head">
                  Innovative Services for the AI-Driven World
                </h2>
              </div>
              <Image
                src={InnovativeServices}
                alt="Innovative Services for the AI-Driven World"
                title="Innovative Services for the AI-Driven World"
                className="img-fluid openai"
                unoptimized
              />
            </div>
            <div className="row rotate">
              <div className="col-lg-3 col-md-12 Innovative-Services-top">
                {" "}
                <Link href="" className="common-btn">
                  Explore Our Services
                </Link>
              </div>
              <div className="col-lg-9 col-md-12 Innovative-Services-top">
                {" "}
                <p className="textdesc">
                  We design cutting-edge solutions that harness the full power
                  of artificial intelligence, computer vision, and spatial
                  analytics. Whether you're optimizing operations, enhancing
                  safety, or accelerating innovation, our services help you move
                  faster, think smarter, and lead confidently in an AI-first
                  world.<br></br>
                  <br></br> From predictive maintenance and intelligent
                  automation to real-time monitoring and decision support, we
                  turn complex data into clear action. Our domain-driven,
                  scalable services are built to solve real problems across
                  industries—enabling organizations to stay resilient,
                  responsive, and ready for the future.
                </p>
              </div>
            </div>
          </div>
          <div className="container Core-Service-Areas">
            <div className="row">
              <div className="col-lg-8 col-md-12 p-sm-0">
                <h2 className="main-head">Core Service Areas</h2>
                <p className="textdesc">
                  Turing’s dual-unit approach advances your AGI progress, then
                  applies those advancements to your real-world
                  challenges—ensuring innovations are paired with practical
                  implementation.
                </p>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-6 first-col">
                <div className="challenges-boxes bgimg">
                  <h4>Revenue Enhancement</h4>
                  <p className="textdesc">
                    Use AI for dynamic pricing, personalized promotions, new
                    product bundles and demand forecasting. For example, SAP’s
                    embedded Business AI can “identify new revenue
                    opportunities, optimize pricing, and enhance customer
                    acquisition”sap.com.
                  </p>
                  <div className="box-footer">
                    <div className="icon">
                      <Image
                        src={RevenueEnhancement}
                        alt="RevenueEnhancement"
                        title="RevenueEnhancement"
                        className="img-fluid RevenueEnhancement"
                        unoptimized
                      />
                    </div>
                    <Link href="">
                      Discover Revenue Enhancement
                      <MdOutlineArrowOutward />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 first-col">
                <div className="challenges-boxes CostReduction bgimg">
                  <h4>Cost Reduction</h4>
                  <p className="textdesc">
                    Apply AI to minimize waste and inefficiency. Predictive
                    maintenance and quality inspection (common in manufacturing
                    and defense) use AI to prevent unplanned downtime and scrap.
                  </p>
                  <div className="box-footer">
                    <div className="icon">
                      <Image
                        src={CostReduction}
                        alt="Cost Reduction"
                        title="Cost Reduction"
                        className="img-fluid CostReduction"
                        unoptimized
                      />
                    </div>
                    <Link href="">
                      Discover Cost Reduction
                      <MdOutlineArrowOutward />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 second-col">
                {" "}
                <div className="challenges-boxes CashOptimization bgimg">
                  <h4>Cash Optimization</h4>
                  <p className="textdesc">
                    Improve working capital and cash flow through AI-powered
                    forecasting and receivables management. AI can provide
                    “accurate forecasting” of cash needs and working-capital
                    requirementssap.com.
                  </p>
                  <div className="box-footer">
                    <div className="icon">
                      <Image
                        src={CashOptimization}
                        alt="Cash Optimization"
                        title="Cash Optimization"
                        className="img-fluid CashOptimization"
                        unoptimized
                      />
                    </div>
                    <Link href="">
                      Discover Cash optimization
                      <MdOutlineArrowOutward />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 second-col">
                <div className="challenges-boxes bgimg">
                  <h4>Customer Outreach Personalization</h4>
                  <p className="textdesc">
                    Use AI to tailor marketing and service to each customer. AI
                    segmentation and generative content make outreach more
                    relevant. Industry research shows AI personalization boosts
                    campaign ROI substantially – leading retailers see a 10–25%
                    lift in return on ad spend from targeted, AI-driven
                    marketingbain.com.
                  </p>
                  <div className="box-footer">
                    <div className="icon">
                      <Image
                        src={CustomerOutreachPersonalization}
                        alt="Customer Outreach Personalization"
                        title="Customer Outreach Personalization"
                        className="img-fluid RevenueEnhancement"
                        unoptimized
                      />
                    </div>
                    <Link href="">
                      Discover Outreach Personalization
                      <MdOutlineArrowOutward />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 third-col">
                <div className="challenges-boxes bgimg">
                  <h4>Smart Product Combinations & Bundling</h4>
                  <p className="textdesc">
                    Leverage AI to generate optimal product/service bundles and
                    upgrades. By mining purchase histories and behavior, AI
                    identifies combinations that increase average order value.
                  </p>
                  <div className="box-footer">
                    <div className="icon">
                      <Image
                        src={SmartProduct}
                        alt="Smart Product Combinations & Bundling"
                        title="Smart Product Combinations & Bundling"
                        className="img-fluid RevenueEnhancement"
                        unoptimized
                      />
                    </div>
                    <Link href="">
                      Discover Combinations & Bundling
                      <MdOutlineArrowOutward />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 third-col">
                <div className="challenges-boxes bgimg">
                  <h4>Supply Chain & Route Optimization</h4>
                  <p className="textdesc">
                    Use AI for demand forecasting, inventory and routing.
                    AI-driven demand forecasts dramatically improve accuracy
                  </p>
                  <div className="box-footer">
                    <div className="icon">
                      <Image
                        src={RouteOptimization}
                        alt="Supply Chain & Route Optimization"
                        title="Supply Chain & Route Optimization"
                        className="img-fluid RevenueEnhancement"
                        unoptimized
                      />
                    </div>
                    <Link href="">
                      Discover Supply Chain & Route
                      <MdOutlineArrowOutward />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 fourth-col">
                <div className="challenges-boxes bgimg">
                  <h4>Sales & Marketing Automation</h4>
                  <p className="textdesc">
                    Automate routine CRM and marketing tasks with AI. This
                    includes AI lead scoring, pipeline forecasting, content
                    generation, and campaign optimization.
                  </p>
                  <div className="box-footer">
                    <div className="icon">
                      <Image
                        src={MarketingAutomation}
                        alt="Sales & Marketing Automation"
                        title="Sales & Marketing Automation"
                        className="img-fluid RevenueEnhancement"
                        unoptimized
                      />
                    </div>
                    <Link href="">
                      Discover Sales & Marketing
                      <MdOutlineArrowOutward />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 fourth-col">
                <div className="challenges-boxes bgimg">
                  <h4>Predictive & Prescriptive Analytics</h4>
                  <p className="textdesc">
                    Move from reactive to proactive with data models that
                    forecast risks, recommend actions, and continuously learn
                    from new data—empowering your teams to make smarter, faster
                    decisions with confidence.
                  </p>
                  <div className="box-footer">
                    <div className="icon">
                      <Image
                        src={PredictivePrescriptiveAnalytics}
                        alt="Predictive & Prescriptive Analytics"
                        title="Predictive & Prescriptive Analytics"
                        className="img-fluid RevenueEnhancement"
                        unoptimized
                      />
                    </div>
                    <Link href="">
                      Discover Predictive & Prescriptive Analytics
                      <MdOutlineArrowOutward />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* HOW OUR AI WORKS – AT A GLANCE */}
        <section id="ai-works">
          <div className="container">
            <div className="row">
              <h2 className="main-head">How Our AI Works – At a Glance</h2>
              <p className="textdesc">
                See how our AI systems turn complex data into actionable
                insights—automatically, continuously, and at scale.
              </p>
            </div>
            <div className="row top-space">
              <div className="col-lg-3 col-md-6 p-sm-0">
                <div className="ai-works-inner left">
                  <Image
                    src={Collect}
                    alt="Collect"
                    title="Collect"
                    className="img-fluid openai"
                    unoptimized
                  />
                  <h3>Collect</h3>
                  <p className="textdesc">
                    Collect data from diverse sources systems, sensors, and
                    documents.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 p-sm-0">
                <div className="ai-works-inner right">
                  <Image
                    src={Analyze}
                    alt="Analyze"
                    title="Analyze"
                    className="img-fluid openai"
                    unoptimized
                  />
                  <h3>Analyze</h3>
                  <p className="textdesc">
                    Apply AI models to detect patterns, trends, and anomalies.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 p-sm-0">
                <div className="ai-works-inner left">
                  <Image
                    src={Summarize}
                    alt="Summarize"
                    title="Summarize"
                    className="img-fluid openai"
                    unoptimized
                  />
                  <h3>Summarize</h3>
                  <p className="textdesc">
                    Deliver crisp, contextual insights tailored to your goals.
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 p-sm-0">
                <div className="ai-works-inner right">
                  <Image
                    src={AiResults}
                    alt="Ai Results"
                    title="Ai Results"
                    className="img-fluid openai"
                    unoptimized
                  />
                  <h3>Ai Results</h3>
                  <p className="textdesc">
                    Drive measurable growth, savings, and performance
                  </p>
                </div>
              </div>
            </div>
            <Link href="" className="common-btn">
              Talk to Our Experts
            </Link>
          </div>
        </section>
        {/* REAL ADVANTAGE */}
        <section id="real-advantage">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12 p-sm-0">
                <h2 className="main-head">
                  How We Turn AI into Real Advantage
                </h2>
              </div>
              <div className="col-lg-6 col-md-12 p-sm-0">
                <p className="textdesc">
                  Our solutions combine deep industry expertise, advanced AI
                  models, and secure cloud-native infrastructure to deliver
                  measurable, lasting impact. From early risk detection to
                  intelligent automation, everything we build is tailored to
                  solve specific challenges—at scale.
                </p>
              </div>
            </div>
            <div className="row rotate">
              <div className="col-lg-6 col-md-12 left">
                {" "}
                <Image
                  src={RealAdvantage}
                  alt="How We Turn AI into Real Advantage"
                  title="How We Turn AI into Real Advantage"
                  className="img-fluid openai"
                  unoptimized
                />
              </div>
              <div className="col-lg-6 col-md-12 right">
                <div className="icon-list">
                  <div className="icon">
                    <Image
                      src={IndustrySpecificAI}
                      alt="Industry-Specific AI"
                      title="Industry-Specific AI"
                      className="img-fluid openai"
                      unoptimized
                    />
                  </div>
                  <div className="content">
                    <h3>Industry-Specific AI</h3>
                    <p>
                      Custom-trained models designed to address the real-world
                      complexities and workflows of your specific sector, not
                      just generic use cases.
                    </p>
                  </div>
                </div>
                <div className="icon-list">
                  <div className="icon">
                    <Image
                      src={DeepDomain}
                      alt="Deep Domain and Data Expertise"
                      title="Deep Domain and Data Expertise"
                      className="img-fluid openai"
                      unoptimized
                    />
                  </div>
                  <div className="content">
                    <h3>Deep Domain and Data Expertise</h3>
                    <p>
                      Our cross-industry knowledge ensures smarter, faster
                      solutions—powered by years of experience and refined data
                      strategies.
                    </p>
                  </div>
                </div>
                <div className="icon-list">
                  <div className="icon">
                    <Image
                      src={EnterpriseGrade}
                      alt="Enterprise-Grade Security & Compliance"
                      title="Enterprise-Grade Security & Compliance"
                      className="img-fluid openai"
                      unoptimized
                    />
                  </div>
                  <div className="content">
                    <h3>Enterprise-Grade Security & Compliance</h3>
                    <p>
                      From encryption to governance, we meet the highest
                      standards for protecting sensitive data and maintaining
                      regulatory compliance.
                    </p>
                  </div>
                </div>
                <div className="icon-list">
                  <div className="icon">
                    <Image
                      src={BusinessGrowth}
                      alt="Results That Drive Business Growth"
                      title="Results That Drive Business Growth"
                      className="img-fluid openai"
                      unoptimized
                    />
                  </div>
                  <div className="content">
                    <h3>Results That Drive Business Growth</h3>
                    <p>
                      We engineer solutions that go beyond insights—delivering
                      measurable business value through automation,
                      optimization, and real-time action.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* GREAT TOGETHER */}
        <Form />
        {/* COMMON QUESTION */}
        <section id="common-question">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-12">
                <h2 className="main-head">
                  Answers to Common Questions of our Services
                </h2>
                <p className="textdesc">
                  Got questions? We’ve got answers. Explore common queries about
                  our services, platforms, processes, and how we help businesses
                  succeed with cloud and AI.
                </p>
              </div>
              <div className="col-lg-6 col-md-12">
                <div className="faq-section">
                  <div className="faq-list">
                    {faqs.map((faq, index) => (
                      <div
                        key={index}
                        className={`faq-item ${
                          openIndex === index ? "active" : ""
                        }`}
                      >
                        <button
                          onClick={() => toggleFAQ(index)}
                          className="faq-question"
                        >
                          <span>{faq.question}</span>
                          <TiArrowSortedDown
                            className={`faq-icon ${
                              openIndex === index ? "rotate" : ""
                            }`}
                          />
                        </button>

                        <div
                          ref={(el) => (contentRefs.current[index] = el)}
                          className="faq-answer-wrapper"
                        >
                          <p className="faq-answer">{faq.answer}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* UPGRADE */}
        <Upgrade />
      </div>
    </>
  );
};

export default page;
