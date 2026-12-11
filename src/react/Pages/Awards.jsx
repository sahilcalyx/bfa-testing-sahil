import React from "react";
import { Helmet } from "react-helmet";
import { NavLink } from "react-router-dom";
import AboutHeroBanner from "../Components/AboutHeroBanner";

const Awards = () => {
  return (
    <div className="bfa-royal-2027 bfa-goudy font-manrope bfa-awards-2027 bg-white">
      <Helmet>
        <title> Fintech Awards UK 2024 | Financial Awards UK </title>
        <meta name="description"
          content="Join our Brit Fintech Awards UK 2024, the leading financial awards in the UK celebrating top innovators and achievements in the fintech industry. " />
      </Helmet>
      <style>{`
        .bfa-awards-2027 .cs-icon_box_title,
        .bfa-awards-2027 .cs-icon_box_title strong {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700 !important;
          font-synthesis: weight !important;
        }
        .bfa-awards-2027 .cs-icon_box_subtitle {
          font-family: "Manrope", "Segoe UI", sans-serif !important;
          font-weight: 500 !important;
          line-height: 1.65 !important;
        }
        .bfa-awards-2027 .btn-black {
          display: none !important;
        }
      `}</style>
      <div className="cs-height_90 cs-height_lg_80" />

      <AboutHeroBanner
        title="Awards Category"
        subtitle="Innovation Rewarded: Our Awards"
      />

      <div className="cs-gradient_bg_1 cs-flying_img_wrap cs-style8 cs-parallax">
        <div className="cs-height_35 cs-height_lg_75" />
        <div className="container">
          <div className="row ">
            <div className="col-lg-12  wow fadeIn" data-wow-duration="1s" data-wow-delay="0.2s" style={{
              visibility: "visible",
              animationDuration: "1s",
              animationDelay: "0.2s",
              animationName: "fadeIn",
            }}>
              <div className="cs-text_box cs-style1 cs-type1 text-center">
                <h2 className="cs-text_box_title cs-bold font-goudy">
                  Fintech Awards
                </h2>
                <div className="cs-height_35 cs-height_lg_35" />
                <div className="cs-text_box_text mb-3 font-manrope">
                  Join us in celebrating fintech innovation through our Awards
                  Category, where we honour the pioneers and visionaries driving
                  innovation and transformation in finance.
                </div>
                <div className="cs-height_10 cs-height_lg_10" />
                <div className="row justify-content-center gy-4">
                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Account 2 Account Payment Processor</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Excellence in facilitating seamless interbank transactions.
                      </div>
                      <NavLink to="/Account2Account-Payment-Processor-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Payment Innovator</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Praising the inventive minds shaping the new era of payments.
                      </div>
                      <NavLink to="/Payment-Innovator-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Pay-Out Innovator</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Praising the inventive minds shaping the new era of payments.
                      </div>
                      <NavLink to="/Pay-Out-Innovator-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>B-A-A-S Innovator</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising the champions of innovation in Banking-As-A-Service platforms.
                      </div>
                      <NavLink to="/B-A-A-S-Innovator-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Payment Acquirer</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Highlighting the industry leader in seamless payment solutions.
                      </div>
                      <NavLink to="/Payment-Acquirer-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Payment Gateway of the Year" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Payment Gateway</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising outstanding payment gateway solutions driving the future of digital payments.
                      </div>
                      <NavLink to="/Payment-Gateway-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold mb-4">
                        <strong>Startup</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Celebrating promising startups in the fintech sector.
                      </div>
                      <NavLink to="/Startup-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Woman Entrepreneur in FinTech</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Celebrating the visionary women driving innovation in the FinTech industry.
                      </div>
                      <NavLink to="/Woman-Entrepreneur-in-FinTech-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Visionary Woman in AI of the Year" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Visionary Woman in AI</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising a woman who has demonstrated outstanding leadership, innovation and impact in the field of Artificial Intelligence, driving meaningful advancements across the fintech or technology industry.
                      </div>
                      <NavLink to="/visionary-woman-in-ai" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Anti-Fraud Innovator</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Praising the visionaries driving transformative change in fraud prevention.
                      </div>
                      <NavLink to="/Anti-Fraud-Innovator-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>ID Verification Innovator</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising solutions related to fraud prevention and identity verification.
                      </div>
                      <NavLink to="/ID-Verification-Innovator-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>FinTech</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Honouring the fintech pioneers driving the future of finance.
                      </div>
                      <NavLink to="/FinTech-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  {/* <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="FinTech Leader of the Year" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>FinTech Leader</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising FinTech leaders shaping the future of financial services.
                      </div>
                      <NavLink to="/FinTech-Leader-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div> */}

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="FinTech CTO of the Year" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>FinTech CTO</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising outstanding technology leadership driving innovation and transformation across FinTech.
                      </div>
                      <NavLink to="/FinTech-CTO-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Cross-Border Pay-out Disruptor of the Year" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Cross-Border Pay-out Disruptor</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising innovation that is transforming the way money and financial services move across borders.
                      </div>
                      <NavLink to="/Cross-Border-Pay-out-Disruptor-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cs-height_40 cs-height_lg_40" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 wow fadeIn" data-wow-duration="1s" data-wow-delay="0.2s" style={{
              visibility: "visible",
              animationDuration: "1s",
              animationDelay: "0.2s",
              animationName: "fadeIn",
            }}>
              <div className="cs-text_box cs-style1 cs-type1 text-center">
                <h2 className="cs-text_box_title cs-bold font-goudy">
                  MSB Awards
                </h2>
                <div className="cs-height_10 cs-height_lg_10" />
                <div className="cs-text_box_text mb-3 font-manrope">
                  Join us in celebrating the outstanding achievements,
                  innovations, and excellence of leaders in the money service
                  business industry.
                </div>
                <div className="cs-height_10 cs-height_lg_10" />
                <div className="row justify-content-center gy-4">
                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Compliance Innovator MSB</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Honouring the leaders shaping regulatory compliance standards in MSB and Fintech industry.
                      </div>
                      <NavLink to="/Compliance-Innovator" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Best in Customer Service MSB</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Acknowledging the commitment to outstanding customer service in MSBs.
                      </div>
                      <NavLink to="/Best-in-Customer-Service-MSB" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Remittance Innovator MSB</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Honouring the leaders in transformative remittance innovations.
                      </div>
                      <NavLink to="/Remittance-Innovator-MSB" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>Progressive Money Exchanger MSB</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising the champions of innovation in the money/currency exchange sector.
                      </div>
                      <NavLink to="/Progressive-Money-Exchanger-MSB" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold mb-4">
                        <strong>MSB Disruptor</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Innovate, Disrupt, Dominate - Honoring the Masters of Disruption in the Money Service Businesses.
                      </div>
                      <NavLink to="/msb-disruptor-of-the-year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold mb-2">
                        <strong>MSB Store</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Setting the Standard in Financial Excellence: Celebrating the Best Store in Money Services for
                        Outstanding Service and Innovation.
                      </div>
                      <NavLink to="/msb-store-of-the-year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold mb-2">
                        <strong>MSB App</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Redefining Financial Innovation: Honoring the Best Application in Money Services for Unparalleled Excellence and Impact.
                      </div>
                      <NavLink to="/msb-app-of-the-year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>MSB</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising unparalleled excellence and innovation in Money Service Businesses
                      </div>
                      <NavLink to="/msb-of-year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="MSB Rising Star of the Year" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>MSB Rising Star</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Celebrating an emerging leader or professional who is making a significant contribution to the MSB sector and showing outstanding potential.
                      </div>
                      <NavLink to="/msb-rising-star" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="MSB Leader of the Year" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>MSB Leader</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising an individual who has demonstrated exceptional leadership, vision and influence within the money services industry.
                      </div>
                      <NavLink to="/msb-leader" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div>

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="MSB Community Champion of the Year" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>MSB Community Champion</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising companies making a lasting impact across the MSB community.
                      </div>
                      <NavLink to="/msb-community-champion" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cs-height_40 cs-height_lg_40" />
        <div className="container">
          <div className="row">
            <div className="col-lg-12 wow fadeIn" data-wow-duration="1s" data-wow-delay="0.2s" style={{
              visibility: "visible",
              animationDuration: "1s",
              animationDelay: "0.2s",
              animationName: "fadeIn",
            }}>
              <div className="cs-text_box cs-style1 cs-type1 text-center">
                <h2 className="cs-text_box_title cs-bold font-goudy">
                  Global Awards
                </h2>
                <div className="cs-height_35 cs-height_lg_35" />
                <div className="cs-text_box_text mb-3 font-manrope">
                  Join us in celebrating the leaders and innovators who are
                  making a global impact with their exceptional contributions.
                </div>
                <div className="cs-height_10 cs-height_lg_10" />
                <div className="row justify-content-center gy-4">

                  {/* <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>FinTech</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Honouring the fintech pioneers driving the future of finance.
                      </div>
                      <NavLink to="/FinTech-global-of-the-Year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                  </div> */}

                  <div className="col-lg-4 wow fadeIn d-flex">
                    <div className="cs-icon_box cs-style3 text-center h-100 d-flex flex-column">
                      <div className="cs-center">
                        <img src="../assets/img/Fintech/awards-2026.png" alt="Aword Image" />
                      </div>
                      <h2 className="cs-icon_box_title cs-semi_bold">
                        <strong>MSB</strong> of the Year
                      </h2>
                      <div className="cs-icon_box_subtitle mb-4 flex-grow-1">
                        Recognising unparalleled excellence and innovation in Money Service Businesses.
                      </div>
                      <NavLink to="/msb-global-of-year" className="btn-black">
                        Explore More
                      </NavLink>
                    </div>
                    {/* <div className="cs-height_30 cs-height_lg_30" /> */}
                  </div>

                </div>
              </div>
              <div className="cs-height_50 cs-height_lg_50" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awards;