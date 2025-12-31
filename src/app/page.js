"use client";
import Image from "next/image";

import { MdOutlineArrowOutward } from "react-icons/md";
import { MdKeyboardArrowRight } from "react-icons/md";
import Form from "./common/form";
import Upgrade from "./common/upgrade";
import wind from "./assests/mdi_wand.webp";
import openai from "./assests/open-ai.webp";
import Anthropic from "./assests/Anthropic.webp";
import Gemini from "./assests/Gemini.webp";
import Character from "./assests/Character.ai.webp";
import Augment from "./assests/Augment.webp";
import Snowflake from "./assests/Snowflake.webp";
import Nvidia from "./assests/Nvidia.webp";
import IntelligencePlatform from "./assests/Built on an AI-Driven Conversation Intelligence Platform.webp";
import RevenueEnhancement from "./assests/Revenue Enhancement.webp";
import CostReduction from "./assests/Cost Reduction.webp";
import CashOptimization from "./assests/Cash Optimization.webp";
import CustomerOutreachPersonalization from "./assests/Customer Outreach Personalization.webp";
import SmartProduct from "./assests/Smart Product Combinations & Bundling.webp";
import RouteOptimization from "./assests/Supply Chain & Route Optimization.webp";
import MarketingAutomation from "./assests/Sales & Marketing Automation.webp";
import DisruptiveTechnology from "./assests/Disruptive Technology.webp";
import PrivacyFirst from "./assests/Privacy First.webp";
import MarketLeader from "./assests/Market Leader.webp";
import "./home.css";
export default function Home() {
  return (
    <>
      <div id="home">
        {/* BANNER */}
        <section id="banner" className="bgimg">
          <div className="container">
            <div className="row">
              <h3 className="subtitle">CloudMantra Ai</h3>
              <h1 className="title">
                Find Inspiration. Create, Generate, Produce & Automate.
              </h1>
              <p className="textdesc">
                Welcome to CloudMantra. Effortlessly create content, explore
                endless prompts, and stay ahead with real-time trends. Automate
                emails, social media, and more while our AI extracts knowledge
                from any document or URL. Experience a stunning, futuristic
                design that boosts productivity.
              </p>
              <div className="double-btn">
                {" "}
                <a href="" className="common-btn Start-Generating">
                  Start Generating
                  <Image
                    src={wind}
                    alt="wind"
                    title="wind"
                    className="img-fluid"
                    unoptimized
                  />
                </a>{" "}
                <a href="/contact-us" className="common-btn">
                  Contact Now
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* LOGO GROUP */}
        <section id="logo-group">
          <div className="container">
            <div className="row">
              <Image
                src={openai}
                alt="openai"
                title="wind"
                className="img-fluid openai"
                unoptimized
              />
              <Image
                src={Anthropic}
                alt="Anthropic"
                title="Anthropic"
                className="img-fluid"
                unoptimized
              />
              <Image
                src={Gemini}
                alt="Gemini"
                title="Gemini"
                className="img-fluid"
                unoptimized
              />
              <Image
                src={Character}
                alt="Character"
                title="Character"
                className="img-fluid"
                unoptimized
              />
              <Image
                src={Augment}
                alt="Augment"
                title="Augment"
                className="img-fluid"
                unoptimized
              />
              <Image
                src={Snowflake}
                alt="Snowflake"
                title="Snowflake"
                className="img-fluid"
                unoptimized
              />
              <Image
                src={Nvidia}
                alt="Nvidia"
                title="Nvidia"
                className="img-fluid"
                unoptimized
              />
            </div>
          </div>
        </section>
        {/* INTELLIGENCE PLATFORM */}
        <section id="intelligence-platform">
          <div className="container">
            <div className="row">
              <h2 className="main-head">
                Built on an AI-Driven Conversation Intelligence Platform
              </h2>
              <p className="textdesc">
                Turing bridges cutting-edge research with practical deployment,
                powering breakthroughs in AI reasoning, problem-solving, and
                coding capabilities. With expertise in data infrastructure,
                human-in-the-loop systems, and advanced model post-training, we
                ensure AI labs and enterprises stay at the forefront of
                innovation.
              </p>
            </div>
            <div className="row intelligence-platform-inner">
              <div className="col-lg-6 col-md-12 left">
                <Image
                  src={IntelligencePlatform}
                  alt="IntelligencePlatform"
                  title="IntelligencePlatform"
                  className="img-fluid IntelligencePlatform"
                  unoptimized
                />
              </div>
              <div className="col-lg-6 col-md-12 right">
                <div className="row">
                  <div className="col-6 col-md-6">
                    <div className="funfact">
                      <h4>
                        500 <span>+</span>
                      </h4>
                      <p>Enterprise AI Solutions Deployed</p>
                    </div>
                  </div>
                  <div className="col-6 col-md-6">
                    <div className="funfact">
                      <h4>
                        40 <span>+</span>
                      </h4>
                      <p>Industries Innovated</p>
                    </div>
                  </div>

                  <div className="col-6 col-md-6">
                    <div className="funfact">
                      <h4>
                        95 <span>%</span>
                      </h4>
                      <p>Faster Time-to-Impact</p>
                    </div>
                  </div>

                  <div className="col-6 col-md-6">
                    <div className="funfact">
                      <h4>
                        4M <span>+</span>
                      </h4>
                      <p>Professionals Available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* AI CHALLENGES */}
        <section id="ai-challenges">
          <div className="container">
            <div className="row">
              <h2 className="main-head">Solve Your Complex AI Challenges</h2>
              <p className="textdesc">
                Turing’s dual-unit approach advances your AGI progress, then
                applies those advancements to your real-world
                challenges—ensuring innovations are paired with practical
                implementation.
              </p>
              <div className="col-lg-6 col-md-12 first-row">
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
                    <a href="">
                      Discover Revenue Enhancement
                      <MdOutlineArrowOutward />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 first-row">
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
                    <a href="">
                      Discover Cost Reduction
                      <MdOutlineArrowOutward />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 second-row">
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
                    <a href="">
                      Discover Cash optimization
                      <MdOutlineArrowOutward />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 second-row">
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
                    <a href="">
                      Discover Outreach Personalization
                      <MdOutlineArrowOutward />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 third-row">
                <div className="challenges-boxes bgimg ">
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
                    <a href="">
                      Discover Combinations & Bundling
                      <MdOutlineArrowOutward />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 third-row Supply-Chain">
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
                    <a href="">
                      Discover Supply Chain & Route
                      <MdOutlineArrowOutward />
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 third-row Marketing-Automation">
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
                    <a href="">
                      Discover Sales & Marketing
                      <MdOutlineArrowOutward />
                    </a>
                  </div>
                </div>
              </div>
              <p className="textdesc view-more">
                Check out all our services{" "}
                <a href="/what-we-do">
                  View More
                  <MdKeyboardArrowRight />
                </a>
              </p>
            </div>
            <div className="row Why-CloudMantra-AI">
              <div className="col-lg-8 col-md-12 p-0">
                <h2 className="main-head">Why CloudMantra AI?</h2>
                <p className="textdesc">
                  Turing’s dual-unit approach advances your AGI progress, then
                  applies those advancements to your real-world
                  challenges—ensuring innovations are paired with practical
                  implementation.
                </p>
              </div>
            </div>
            <div className="row Why-CloudMantra-AI-boxes">
              <div className="col-md-4 left">
                <div className="icon">
                  <Image
                    src={DisruptiveTechnology}
                    alt="Disruptive Technology"
                    title="Disruptive Technology"
                    className="img-fluid DisruptiveTechnology"
                    unoptimized
                  />
                </div>
                <h4>Disruptive Technology</h4>
                <p className="textdesc">
                  We offer the only operational AI-based solution on the market.
                  With hardware built for data collection and analysis, our
                  system can provide value beyond traffic enforcement.
                </p>
              </div>
              <div className="col-md-4 middle">
                {" "}
                <div className="icon">
                  <Image
                    src={PrivacyFirst}
                    alt="Privacy First"
                    title="Privacy First"
                    className="img-fluid PrivacyFirst"
                    unoptimized
                  />
                </div>
                <h4>Privacy First</h4>
                <p className="textdesc">
                  With edge processing and encryption, our technology
                  prioritizes data privacy by design. Only potential traffic
                  violations are saved and shared for processing.
                </p>
              </div>
              <div className="col-md-4 right">
                {" "}
                <div className="icon">
                  <Image
                    src={MarketLeader}
                    alt="Market Leader"
                    title="Market Leader"
                    className="img-fluid DisruptiveTechnology"
                    unoptimized
                  />
                </div>
                <h4>Market Leader</h4>
                <p className="textdesc">
                  CloudMantra AI is the largest provider of mobile automated bus
                  lane and bus stop enforcement systems in the US.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* HOW WE BUILD */}
        <section id="how-we-build">
          <div className="container">
            <div className="row how-we-build-inner bgimg">
              <div className="col-lg-5">
                <h2 className="main-head">How we build</h2>
                <p className="textdesc">
                  We prioritize your success, understand your unique needs, and
                  deliver tailored solutions that drive your business growth.
                </p>
                <a href="/contact-us" className="common-btn">
                  Contact Now
                </a>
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
}
