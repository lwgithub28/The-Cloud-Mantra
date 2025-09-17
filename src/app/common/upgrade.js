import React from "react";
import Image from "next/image";
import upgradeImg from "../assests/upgrade-img.webp";
import contactcenterleft from "../assests/contact center left.webp";
import contactcenterright from "../assests/contact center right.webp";
import "./style.css";
const upgrade = () => {
  return (
    <section id="upgrade" className="bgimg">
      <div className="container">
        <div className="row">
          <div className="upgrade">
            <h1 className="main-head">It's time to upgrade</h1>
            <Image
              src={upgradeImg}
              alt="upgradeImg"
              title="upgradeImg"
              className="img-fluid right"
              unoptimized
            />
          </div>
          <div className="upgrade">
            <Image
              src={contactcenterleft}
              alt="contact-center-left"
              title="contact-center-left"
              className="img-fluid left"
              unoptimized
            />
            <h1 className="main-head">your contact center</h1>
            <Image
              src={contactcenterright}
              alt="contactcenter right"
              title="contact center right"
              className="img-fluid right-img"
              unoptimized
            />
          </div>
          <p className="textdesc">
            Ready to take your department from a cost center to a strategic
            revenue division? We’re here to help.
          </p>
          <div className="double-btn">
            {" "}
            <a href="" className="common-btn Start-Generating">
              Schedule a demo
            </a>{" "}
            <a href="/contact-us" className="common-btn">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default upgrade;
