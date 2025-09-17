"use client";
import Image from "next/image";
import Link from "next/link";
import Form from "../common/form";
import Upgrade from "../common/upgrade";
import SolvingIndustryChallenges from "../assests/Solving Industry Challenges with AI.webp";
import FoodBeverage from "../assests/Food & Beverage.webp";
import ConsumerPackagedGoods from "../assests/Consumer Packaged Goods.webp";
import ChemicalManufacturing from "../assests/Chemical Manufacturing.webp";
import OilGas from "../assests/Oil & Gas.webp";
import Aerospace from "../assests/Aerospace.webp";
import Distilleries from "../assests/Distilleries.webp";
import HiTech from "../assests/Hi-Tech.webp";
import Retail from "../assests/Retail.webp";
import CryptoWeb3 from "../assests/Crypto & Web3.webp";
import Healthcare from "../assests/Healthcare.webp";
import sap from "../assests/sap.webp";
import aws from "../assests/aws.webp";
import microsoft from "../assests/microsoft.webp";
import googlecloud from "../assests/google-cloud.webp";
import oracle from "../assests/oracle.webp";
import ibm from "../assests/ibm.webp";
import "./style.css";
const page = () => {
  return (
    <>
      <div id="Indusatries">
        {/* BANNER */}
        <section id="banner" className="bgimg">
          <div className="container">
            <div className="row">
              <h3 className="small-head">Industries We Serve</h3>
              <h1 className="main-head">
                Empowering the World's Most Dynamic Industries
              </h1>
              <p className="textdesc">
                Our technology adapts to your industry—driving efficiency,
                safety, and strategic growth.
              </p>
              <div className="breadcrumb">
                <Link href="">Home</Link>
                <a>/</a>
                <Link href="">Industries</Link>
              </div>
            </div>
          </div>
        </section>
        {/* SOLVING INDUSTRY CHALLENGES WITH AI */}
        <section id="solving-industry-challenges">
          <div className="container solving-industry-challenges-inner">
            <div className="row">
              <div className="col-md-6 p-sm-0">
                <h2 className="main-head">
                  Solving Industry Challenges with AI
                </h2>
                <p className="textdesc">
                  At Cloud Mantra, we know that AI isn’t one-size-fits-all. Each
                  industry has its own environment, processes, data structures,
                  and operational challenges. That’s why we design solutions
                  with deep industry context—infusing domain knowledge into
                  every model, algorithm, and decision engine.<br></br> Whether
                  it’s optimizing production lines in food & beverage,
                  predicting equipment failure in oil & gas, or detecting
                  anomalies in financial transactions, our AI doesn’t just
                  crunch numbers—it understands your business.<br></br>
                  <br></br> Our industry-first approach ensures that the
                  insights we deliver are not only accurate, but relevant,
                  actionable, and transformative. This is AI that adapts to your
                  world—so you can act faster, operate smarter, and scale with
                  confidence.
                </p>
              </div>
              <div className="col-md-6 right p-sm-0">
                <Image
                  src={SolvingIndustryChallenges}
                  alt="Solving Industry Challenges with AI"
                  title="Solving Industry Challenges with AI"
                  className="img-fluid openai"
                  unoptimized
                />
              </div>
            </div>
          </div>
          {/* INTELLIGENCE ACROSS INDUSTRIES */}
          <div className="container" id="intelligence-across-industries">
            <div className="container solving-industry-challenges-inner">
              <div className="row">
                <div className="col-md-8 p-sm-0">
                  <h2 className="main-head">Intelligence Across Industries</h2>
                  <p className="textdesc">
                    We bring AI, computer vision, and spatial intelligence to
                    life across diverse industries—solving domain-specific
                    challenges with smart, scalable solutions.
                  </p>
                </div>
              </div>
              <div className="row row-cols-1 row-cols-md-3 row-cols-lg-5 g-3 all-industries-box">
                <div className="col left">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={FoodBeverage}
                        alt="Food & Beverage"
                        title="Food & Beverage"
                        className="img-fluid openai"
                        unoptimized
                      />
                    </div>
                    <h3>Food & Beverage</h3>
                    <p>
                      Smarter production, quality control, and compliance with
                      real-time insights.
                    </p>
                  </div>
                </div>
                <div className="col middle">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={ConsumerPackagedGoods}
                        alt="Consumer Packaged Goods"
                        title="Consumer Packaged Goods"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Consumer Packaged Goods</h3>
                    <p>
                      Boost speed-to-market and reduce waste with AI-powered
                      demand planning.
                    </p>
                  </div>
                </div>
                <div className="col middle">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={ChemicalManufacturing}
                        alt="Chemical Manufacturing"
                        title="Chemical Manufacturing"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Chemical Manufacturing</h3>
                    <p>
                      Enhance safety and efficiency through intelligent process
                      optimization.
                    </p>
                  </div>
                </div>
                <div className="col middle">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={OilGas}
                        alt="Oil & Gas"
                        title="Oil & Gas"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Oil & Gas</h3>
                    <p>
                      Improve asset performance and safety with real-time
                      analytics.
                    </p>
                  </div>
                </div>
                <div className="col right">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={Aerospace}
                        alt="Aerospace"
                        title="Aerospace"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Aerospace</h3>
                    <p>
                      AI solutions for safer flights, smarter maintenance, and
                      mission success.
                    </p>
                  </div>
                </div>
                <div className="col left">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={Distilleries}
                        alt="Distilleries"
                        title="Distilleries"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Distilleries</h3>
                    <p>
                      Ensure consistency and control with sensor-driven
                      automation.
                    </p>
                  </div>
                </div>
                <div className="col middle">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={HiTech}
                        alt="Hi-Tech"
                        title="Hi-Tech"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Hi-Tech</h3>
                    <p>
                      Fuel innovation with smart infrastructure and AI-led
                      development.
                    </p>
                  </div>
                </div>
                <div className="col middle">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={Retail}
                        alt="Retail"
                        title="Retail"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Retail</h3>
                    <p>
                      Optimize inventory and personalize experiences with
                      real-time data.
                    </p>
                  </div>
                </div>
                <div className="col middle">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={CryptoWeb3}
                        alt="Crypto & Web3"
                        title="Crypto & Web3"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Crypto & Web3</h3>
                    <p>
                      Secure ecosystems with fraud detection and smart contract
                      analytics.
                    </p>
                  </div>
                </div>
                <div className="col right">
                  <div className="industries-box">
                    <div className="industries-bg bgimg">
                      <Image
                        src={Healthcare}
                        alt="Healthcare"
                        title="Healthcare"
                        className="img-fluid"
                        unoptimized
                      />
                    </div>
                    <h3>Healthcare</h3>
                    <p>
                      Smarter diagnostics, faster workflows, and better care
                      with AI-driven insights.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* REAL-WORLD IMPACT */}
          <div className="container real-world-impact">
            <div className="row">
              <div className="col-md-6 left">
                <h2 className="main-head">Real-World Impact</h2>
                <p className="textdesc">
                  Our solutions don’t stop at insight — they drive action. From
                  optimizing industrial workflows to enhancing public safety and
                  increasing retail performance, Cloud Mantra’s AI, computer
                  vision, and spatial analytics deliver proven impact across
                  industries. Here's how we help our clients move faster,
                  operate smarter, and scale with confidence.
                </p>
                <Link href="" className="common-btn">
                  Contact With Team
                </Link>
              </div>
              <div className="col-md-6 right">
                <div className="row">
                  <div className="col-md-6 funfact-box left-box">
                    <h3>92%</h3>
                    <p>
                      Through AI-driven computer vision on production lines.
                    </p>
                  </div>
                  <div className="col-md-6 funfact-box right-box mobile-border">
                    <h3>85%</h3>
                    <p>Machine learning that prevents equipment failures.</p>
                  </div>
                  <div className="col-md-6 funfact-box left-box top-border">
                    <h3>95%</h3>
                    <p>
                      Enabled by AI chatbots and intent recognition engines.
                    </p>
                  </div>
                  <div className="col-md-6 funfact-box right-box top-border">
                    <h3>3x</h3>
                    <p>
                      With AI personalization engines in e-commerce platforms.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* TRUSTED TECHNOLOGY PARTNERS */}
          <div id="trusted-technology-partners">
            <div className="container">
              <div className="row">
                <h2 className="main-head">Trusted Technology Partners</h2>
                <p className="textdesc">
                  At Cloud Mantra, we collaborate with global technology leaders
                  to deliver cutting-edge, scalable solutions. Our strategic
                  partnerships empower us to stay ahead of the curve and bring
                  our clients the very best in innovation, security, and
                  performance.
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
            </div>
          </div>
        </section>
        {/* GREAT TOGETHER */}
        <Form />
        {/* UPGRADE */}
        <Upgrade />
      </div>
    </>
  );
};

export default page;
