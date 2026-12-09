import React from "react";
import { NavLink } from "react-router-dom";
import { useReducedMotion } from "framer-motion";

import ScrollToTopButton from "./ScrollToTopButton";
import CookieConsent from "./SliderBigBan/CookieConsent";
import ThemeGoldenLines from "./ThemeGoldenLines";
import "./Footer2027.css";

const THEME_ART = "/assets/img/theme2027-asstes";

const Footer = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <footer className="cs-footer cs-style3 cs-bg bfa-footer-2027">
        <div className="bfa-footer-art" aria-hidden="true">
          <ThemeGoldenLines
            className="lines lines-top"
            origin="top"
            cluster="start"
            reduceMotion={!!reduceMotion}
          />
          <span className="strip strip-tr">
            <img src={`${THEME_ART}/double-golden-strip.svg`} alt="" />
          </span>
        </div>
        <CookieConsent />
        <div className="cs-footer_bg " />
        <div className="w-100 container">
          {/* <div className="cs-height_65  cs-height_lg_75" /> */}
          <div className="row ">
            <div className="col-lg-12 col-md-12  mt-4 p-3">
              <div className="cs-footer_item cs-text_widgert">
                <div className="cs-text_widgert_content text-center">
                  <img
                    src="../assets/img/logo-white.svg"
                    className="d-block mx-auto"
                    style={{ width: "90px" }}
                    alt="Logo"
                  />
                </div>
                <p className="text-center p-3 bfa-footer-intro">
                  The Brit FinTech Awards is a premier recognition platform for
                  initiatives shaping the future of finance.
                </p>
              </div>
            </div>
            {/* .col */}

            {/* .col */}
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-3 col-md-6">
              <div className="cs-footer_item widget_nav_menu">
                <h2 className="cs-widget_title">Quick Links</h2>
                <ul className="menu">
                  <li>
                    <NavLink to="/register-interest-2027">Register Interest 2027</NavLink>
                  </li>
                  <li>
                    <NavLink to="/sponsorship-categories">Sponsors</NavLink>
                  </li>
                  <li>
                    <NavLink to="/keynote-speakers-2026">Keynote Speakers</NavLink>
                  </li>
                  <li>
                    <NavLink to="/discussion-panel-2026">Discussion Panel</NavLink>
                  </li>
                  <li>
                    <NavLink to="/event-host-2026">Event Host</NavLink>
                  </li>
                  <li>
                    <NavLink to="/focus-session-2026">Focus Session</NavLink>
                  </li>
                  <li>
                    <NavLink to="/event-schedule-2026">Event Schedule</NavLink>
                  </li>
                  <li>
                    <NavLink to="/blogs">Blogs</NavLink>
                  </li>
                  <li>
                    <NavLink to="/judges">Judges</NavLink>
                  </li>
                  <li>
                    <NavLink to="/who-attends-bfa">Who Attends BFA</NavLink>
                  </li>
                  <li>
                    <NavLink to="/bfa-legacy">BFA Legacy</NavLink>
                  </li>
                  <li>
                    <NavLink to="/download-app">Download App</NavLink>
                  </li>
                </ul>
              </div>
            </div>
            {/* .col */}
            <div className="col-lg-3 col-md-6">
              <div className="cs-footer_item widget_nav_menu">
                <h2 className="cs-widget_title">Legal Links</h2>
                <ul className="menu">
                  <li>
                    <NavLink to="/privacy-policy">Privacy policy</NavLink>
                  </li>
                  <li>
                    <NavLink to="/terms-and-conditions">
                      Terms and Conditions
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="cs-footer_item widget_nav_menu">
                <h2 className="cs-widget_title">Help</h2>
                <ul className="menu">
                  <li>
                    <NavLink to="/about">About BFA</NavLink>{" "}
                  </li>
                  <li>
                    {" "}
                    <NavLink to="/contact">Contact Us</NavLink>
                  </li>
                  <li>
                    {" "}
                    <NavLink to="/faqs">FAQs</NavLink>
                  </li>
                </ul>
              </div>
            </div>
            {/* .col */}
            <div className="col-lg-3 col-md-6">
              <div className="cs-footer_item cs-address_widgert">
                <h2 className="cs-widget_title">Contact Us</h2>
                <ScrollToTopButton />
                <div className="cs-footer_item cs-address_widgert">
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    <li style={{ position: "relative", paddingLeft: "28px", marginBottom: "14px" }}>
                      <i className="far fa-envelope" style={{ position: "absolute", left: 0, top: "4px", width: "18px", textAlign: "center" }} />
                      <NavLink to="mailto:kudos@britfintechawards.com">
                        kudos@britfintechawards.com
                      </NavLink>
                      <div className="bfa-footer-note">
                        General Enquiry &amp; Support
                      </div>
                    </li>
                    <li className="bfa-footer-marketing" style={{ position: "relative", paddingLeft: "28px", marginBottom: "14px" }}>
                      <i className="far fa-envelope" style={{ position: "absolute", left: 0, top: "4px", width: "18px", textAlign: "center" }} />
                      <NavLink to="mailto:marketing@britfintechawards.com">
                        marketing@britfintechawards.com
                      </NavLink>
                      <div className="bfa-footer-note">
                        Marketing, Media &amp; Press
                      </div>
                    </li>
                    <li style={{ position: "relative", paddingLeft: "28px" }}>
                      <i className="fas fa-phone-alt" style={{ position: "absolute", left: 0, top: "4px", width: "18px", textAlign: "center" }} />
                      <NavLink to="tel:+442038283277">+44 20 3828 3277</NavLink>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="cs-footer_item">
                <h2 className="cs-widget_title mb-2">Social Media</h2>
                <div className="cs-social_btns cs-style1">
                  <NavLink
                    to="https://www.facebook.com/profile.php?id=61562935702047"
                    target="_blank"
                  >
                    <i className="fab fa-facebook-f" />
                  </NavLink>

                  <NavLink
                    to="https://www.instagram.com/britfintechawards?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                    target="_blank"
                  >
                    <i className="fab fa-instagram" />
                  </NavLink>
                  <NavLink
                    to="https://www.youtube.com/channel/UCgNc-YNzudiVdnGZPh_4gmQ"
                    target="_blank"
                  >
                    <i className="fab fa-youtube" />
                  </NavLink>
                  <NavLink
                    to="https://www.linkedin.com/company/britfintechawards/posts/?feedView=all"
                    target="_blank"
                  >
                    <i className="fab fa-linkedin" />
                  </NavLink>
                  <NavLink to="https://x.com/BritFintech" target="_blank">
                    <i className="fab fa-twitter" />
                  </NavLink>
                </div>
              </div>
            </div>
          </div>

          {/* Download App Buttons */}
          <div className="row bfa-footer-apps">
            <div className="col-12">
              <h2 className="cs-widget_title">Download Our App</h2>
              <div className="bfa-footer-stores">
                <a
                  href="https://apps.apple.com/ng/app/brit-fintech-awards/id6779879087"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                    alt="Download on the App Store"
                  />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.bfa.fintechapp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="bfa-footer-legal">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <NavLink to="https://britfintechawards.com" target="_blank">
              <strong>Brit FinTech Awards</strong>
            </NavLink>{" "}
            All Rights Reserved. | Powered By{" "}
            <NavLink to="https://www.calyx-solutions.com" target="_blank">
              <strong>Calyx Solutions</strong>
            </NavLink>
          </p>
        </div>
        {/* <BfaChatBot/> */}
      </footer>
    </div>
  );
};

export default Footer;
