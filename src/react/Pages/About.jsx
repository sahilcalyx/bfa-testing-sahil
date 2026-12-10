import React from "react";
import { Helmet } from "react-helmet";
import { NavLink } from "react-router-dom";
import DownloadCTASection from "../Components/DownloadCTASection";
import WhoAttendsBfaTabsSection from "../Components/WhoAttendsBfaTabsSection";

const BENEFITS = [
  {
    title: "Industry recognition and credibility",
    radius: "rounded-tl-[70px]", // top-left only
  },
  {
    title: "Increased visibility and media exposure",
    radius: "rounded-none", // no rounded corners
  },
  {
    title: "Competitive advantage in the market",
    radius: "rounded-tr-[70px]", // top-right only
  },
  {
    title: "Access to funding and investment opportunities",
    radius: "rounded-bl-[70px]", // bottom-left only
  },
  {
    title: "Valuable networking and collaboration prospects",
    radius: "rounded-br-[70px]", // bottom-right only
  },
];

/** Original multi-tone star used on the previous About benefits cards */
const OldBenefitStar = () => (
  <svg
    width="75"
    height="75"
    viewBox="0 0 128 128"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="h-[70px] w-[70px] transition-transform duration-300 group-hover:scale-110"
  >
    <path
      d="M68.05 7.23l13.46 30.7a7.047 7.047 0 0 0 5.82 4.19l32.79 2.94c3.71.54 5.19 5.09 2.5 7.71l-24.7 20.75c-2 1.68-2.91 4.32-2.36 6.87l7.18 33.61c.63 3.69-3.24 6.51-6.56 4.76L67.56 102a7.033 7.033 0 0 0-7.12 0l-28.62 16.75c-3.31 1.74-7.19-1.07-6.56-4.76l7.18-33.61c.54-2.55-.36-5.19-2.36-6.87L5.37 52.78c-2.68-2.61-1.2-7.17 2.5-7.71l32.79-2.94a7.047 7.047 0 0 0 5.82-4.19l13.46-30.7c1.67-3.36 6.45-3.36 8.11-.01z"
      fill="#fdd835"
    />
    <path
      d="M67.07 39.77l-2.28-22.62c-.09-1.26-.35-3.42 1.67-3.42c1.6 0 2.47 3.33 2.47 3.33l6.84 18.16c2.58 6.91 1.52 9.28-.97 10.68c-2.86 1.6-7.08.35-7.73-6.13z"
      fill="#ffff8d"
    />
    <path
      d="M95.28 71.51L114.9 56.2c.97-.81 2.72-2.1 1.32-3.57c-1.11-1.16-4.11.51-4.11.51l-17.17 6.71c-5.12 1.77-8.52 4.39-8.82 7.69c-.39 4.4 3.56 7.79 9.16 3.97z"
      fill="#f4b400"
    />
  </svg>
);

const About = () => {
  return (
    <div className="bfa-royal-2027 bfa-goudy font-manrope">


      <div>
        <div className="cs-height_90 cs-height_lg_80" />

        <div
          className="cs-hero cs-style12 cs-type1 cs-center text-center cs-parallax cs-hobble about-banner-mobile-right"

          style={{
            backgroundImage:
              'url("../assets/img/bfa-2027-theme/about-banner-bg.webp")',
          }}
        >
          <style>{`
            @media (min-width: 768px) and (max-width: 1599px) {
              .about-banner-mobile-right.cs-hero.cs-style12.cs-type1 {
                background-color: #0d103a;
                background-position: right center !important;
                background-size: cover !important;
              }
            }
            @media (max-width: 767px) {
              .about-banner-mobile-right.cs-hero.cs-style12.cs-type1 {
                height: 228px !important;
                background-color: #0d103a !important;
                background-repeat: no-repeat !important;
                background-position: right top !important;
                background-size: auto 96px !important;
              }
            }
            @media (min-width: 1600px) {
              .about-banner-mobile-right.cs-hero.cs-style12.cs-type1 {
                background-color: #0d103a;
                background-position: center center !important;
                background-size: cover !important;
              }
            }
            .about-banner-mobile-right .container {
              position: relative;
              z-index: 2;
            }
            .about-banner-mobile-scrim {
              display: none;
              position: absolute;
              inset: 0;
              z-index: 1;
              pointer-events: none;
            }
            @media (max-width: 767px) {
              .about-banner-mobile-right .about-banner-mobile-scrim {
                display: none;
              }
            }
            @media (min-width: 768px) and (max-width: 991px) {
              .about-banner-mobile-right .about-banner-mobile-scrim {
                display: block;
                background: linear-gradient(
                  90deg,
                  #0d103a 0%,
                  #0d103a 52%,
                  rgba(13, 16, 58, 0.4) 64%,
                  rgba(13, 16, 58, 0) 78%
                );
              }
            }
          `}</style>
          <div className="about-banner-mobile-scrim" aria-hidden="true" />
          <div className="cs-hero_pattern cs-hover_layer3" style={{}}>
            <div
              className="cs-hero_pattern_in cs-bg_parallax"


            />
          </div>
          <div
            className="container wow fadeInDown"

            data-wow-duration="1s"
            data-wow-delay="0.2s"
            style={{
              visibility: "visible",
              animationDuration: "1s",
              animationDelay: "0.2s",
              animationName: "fadeInDown",
            }}
          >

            <div className="cs-hero_text text-left" >
              <h1 className="cs-hero_title cs-extra_bold cs-white pb-0 mb-2" style={{ marginTop: '40px !important' }}>
                About Brit Fintech Awards

              </h1>
              <p className="pb-0 mb-0 text-left text-white"> Let’s celebrate innovation together.
              </p>

              <div className="cs-height_10 cs-height_lg_0" />
            </div>
          </div>
          <div
            className="cs-hero_img cs-bg"

            data-src="../assets/img/creative-agency/hero-img.jpg"
            style={{
              backgroundImage:
                'url("../assets/img/creative-agency/hero-img.jpg")',
            }}
          >
            <div className="cs-hero_img_circle" />
          </div>
        </div>
        {/* End Hero Seciton */}
        {/* Start About Seciton */}
        <div id="about" className="cs-height_140 cs-height_lg_75" />
        <div className="container">
          <div className="row align-items-center" >
            <div
              className="col-lg-12 wow fadeIn"
              data-wow-duration="1s"
              data-wow-delay="0.2s"
            >
              <div className="cs-vertical_middle">
                <div className="cs-vertical_middle_in">
                  <div className="cs-text_box cs-style1 cs-type1">
                    <div className="cs-text_box_subtitle cs-medium cs-accent_color"  >
                      Inception
                    </div>
                    <br />
                    <h3 className="cs-text_box_title cs-bold fs-4">

                    </h3>
                    <h2 className="cs-text_box_title cs-bold">Why Brit Fintech Awards?</h2>
                    <div className="cs-height_35 cs-height_lg_25" />
                    <div className="cs-text_box_text">
                      Idea, implementation, and innovation are powerful forces driving change in the evolving financial industry. Financial institutions continue to innovate, offering better services to customers. Many new financial verticals have emerged as winners by embracing technology - diversifying products, going fully digital, or enhancing the user experience even with traditional models. <br />
                      The key is to motivate these innovators. By launching the Brit FinTech Awards, we aim to Celebrate Innovation in the financial sector.
                    </div>
                    <div className="cs-height_35 cs-height_lg_25" />
                    <h3 className="cs-text_box_title cs-bold fs-4">
                      How we are different
                    </h3>
                    <div className="cs-height_15 cs-height_lg_15" />
                    <div className="cs-text_box_text">
                      As the hosts of the Brit FinTech Awards, we take great pride in our unparalleled expertise in the MSB and payments industry. Through our sister company, we have served over 1000 Money Service Businesses, giving us unrivaled insights into the challenges and opportunities within this dynamic sector.
                    </div>
                    <div className="cs-height_45 cs-height_lg_30" />
                  </div>
                </div>
              </div>
            </div>
            {/* .col */}
            <div
              className="col-lg-6  wow fadeInRight d-none"
              data-wow-duration="1s"
              data-wow-delay="0.3s"
            >
              <div className="cs-right_full_width">
                <div className="cs-height_0 cs-height_lg_50" />
                <div className="cs-image_box cs-style3 cs-type3 cs-parallax">
                  <div className="cs-image_box_img">
                    <img
                      src="../assets/img/event-conference/about.png"
                      alt="About Image"
                    />
                  </div>

                  <div className="cs-image_box_pattern cs-to_left cs-accent_color_2" />
                </div>
              </div>
            </div>
            {/* .col */}
          </div>
        </div>

        <section className="bfa-benefits-2027 relative overflow-hidden bg-[#f8f6f0] py-16 md:py-24">
          <style>{`
            .bfa-benefits-2027 .bfa-benefit-card {
              background: linear-gradient(145deg, #0e103d 0%, #0e103d 42%, #090a11 100%);
              box-shadow: 0 20px 50px rgba(14, 16, 61, 0.28);
              transition: transform 0.35s ease, box-shadow 0.35s ease, background 0.35s ease, border-color 0.35s ease;
              border: 1px solid rgba(224, 180, 90, 0.4);
            }
            .bfa-benefits-2027 .bfa-benefit-card:hover {
              transform: translateY(-8px);
              background: #ffffff;
              border-color: rgba(14, 16, 61, 0.12);
              box-shadow: 0 24px 60px rgba(14, 16, 61, 0.14);
            }
            .bfa-benefits-2027 .bfa-benefit-card .bfa-benefit-icon {
              background: rgba(250, 245, 169, 0.12);
              box-shadow: inset 0 0 0 1px rgba(224, 180, 90, 0.45);
              transition: background 0.35s ease, box-shadow 0.35s ease;
            }
            .bfa-benefits-2027 .bfa-benefit-card:hover .bfa-benefit-icon {
              background: rgba(14, 16, 61, 0.06);
              box-shadow: inset 0 0 0 1px rgba(14, 16, 61, 0.1);
            }
            .bfa-benefits-2027 .bfa-benefit-card .bfa-benefit-title {
              color: #faf5a9;
              transition: color 0.35s ease;
            }
            .bfa-benefits-2027 .bfa-benefit-card:hover .bfa-benefit-title {
              color: #0e103d;
            }
          `}</style>

          <div className="container relative z-[1]">
            <div className="max-w-3xl text-left">
              <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.18em] text-bfa-goldDeep md:text-sm">
                Our Benefits
              </p>
              <h2 className="font-goudy text-3xl font-bold text-bfa-navy md:text-4xl lg:text-[2.75rem]">
                By joining the Brit FinTech Awards{" "}
                <span className="text-bfa-navy">
                  you&apos;ll enjoy
                </span>
              </h2>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6 lg:gap-7">
              {BENEFITS.map((item) => (
                <article
                  key={item.title}
                  className={`bfa-benefit-card group w-full cursor-default p-8 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.2rem)] ${item.radius}`}
                >
                  <div className="bfa-benefit-icon mb-6 flex h-[110px] w-[110px] items-center justify-center rounded-full">
                    <OldBenefitStar />
                  </div>
                  <h3 className="bfa-benefit-title font-goudy text-[1.25rem] font-bold leading-snug md:text-[1.35rem]">
                    {item.title}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <WhoAttendsBfaTabsSection />

        {/* Download CTA Section */}
        <DownloadCTASection />
      </div>
    </div>
  );
};

export default About;
