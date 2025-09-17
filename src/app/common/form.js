import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaQuoteLeft } from "react-icons/fa";
import "./style.css";
const form = () => {
  const testimonials = [
    {
      name: "Robert Stocks",
      designation: "Operations Head, Ai",
      quote: (
        <>
          Partnering with them was a game-changer for us. Their deep
          understanding of cloud architecture and ability to customize solutions
          meant we could scale operations without compromising security or
          speed. Their team worked closely with ours, ensuring a smooth
          transition and continuous support post-deployment.,
        </>
      ),
    },
    {
      name: "Robert Stocks",
      designation: "Operations Head, Ai",
      quote: (
        <>
          Partnering with them was a game-changer for us. Their deep
          understanding of cloud architecture and ability to customize solutions
          meant we could scale operations without compromising security or
          speed. Their team worked closely with ours, ensuring a smooth
          transition and continuous support post-deployment.,
        </>
      ),
    },
    {
      name: "Robert Stocks",
      designation: "Operations Head, Ai",
      quote: (
        <>
          Partnering with them was a game-changer for us. Their deep
          understanding of cloud architecture and ability to customize solutions
          meant we could scale operations without compromising security or
          speed. Their team worked closely with ours, ensuring a smooth
          transition and continuous support post-deployment.,
        </>
      ),
    },
  ];
  const settings = {
    // dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // autoplay: true,
  };
  return (
    <section id="great-together">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-12 p-sm-0">
            <div className="form-box">
              <h2 className="main-head">
                Let’s build something great together.
              </h2>
              <form>
                <div className="custom-row">
                  <div className="input">
                    <label>First name</label>
                    <input type="text"></input>
                  </div>
                  <div className="input">
                    <label>Last name</label>
                    <input type="text"></input>
                  </div>
                </div>
                <div className="input">
                  <label>Company name (optional)</label>
                  <input type="text"></input>
                </div>
                <div className="custom-row">
                  <div className="input">
                    <label>Work email</label>
                    <input type="text"></input>
                  </div>
                  <div className="input">
                    <label>Phone Number</label>
                    <input type="text"></input>
                  </div>
                </div>
                <div className="input">
                  <label>Tell us about your project (optional)</label>
                  <input type="text"></input>
                </div>
                <div className="custom-row SendRequest">
                  <div className="left">
                    <a href="" className="common-btn">
                      Send Request
                    </a>
                  </div>
                  <div className="right">
                    <p className="textdesc">
                      By sending this form, I confirm that I have read and
                      accepted the Privacy Policy.
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-lg-4 col-md-12 testimonial">
            <div style={{ maxWidth: 600, margin: "0 auto" }}>
              <Slider {...settings}>
                {testimonials.map((t, i) => (
                  <div key={i} className="testimonial-content">
                    <FaQuoteLeft />
                    <p className="textdesc">{t.quote}</p>
                    <h4>{t.name}</h4>
                    <h5>{t.designation}</h5>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default form;
