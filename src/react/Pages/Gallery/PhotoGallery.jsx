import React, { useEffect } from "react";
import "lightgallery/css/lightgallery.css"; // Import LightGallery CSS
import lightGallery from "lightgallery"; // Import LightGallery JS
import { Helmet } from "react-helmet";
import { ArrowBackTwoTone } from "@mui/icons-material";
import { NavLink } from "react-router-dom";

const PhotoGallery = () => {
useEffect(() => {
// Initialize LightGallery
const galleryElement = document.querySelector(".cs-lightgallery");

const gallery = lightGallery(galleryElement, {
selector: ".cs-lightbox-item",
download: false, // Disable download option
subHtmlSelectorRelative: true, // Ensure that the captions show below the images
});

return () => {
if (gallery) {
gallery.destroy(true);
}
};
}, []);

return (
<>
  <div className="pg24 cs-flying_img_wrap cs-style9 cs-parallax">
    <Helmet>
      <title>Photo Gallery 2024 | Brit Fintech Awards</title>
      <meta name="description"
        content="Explore the stunning moments captured at the Brit Fintech Awards 2024. Discover the highlights, innovative projects, and achievements celebrated at this prestigious event." />
      <meta name="keywords"
        content="Photo Gallery, Brit Fintech Awards, 2024, Financial Technology, Fintech Events, Award Ceremony Photos, Fintech Innovation" />
      <meta name="author" content="Brit Fintech Awards" />
      <meta property="og:title" content="Photo Gallery 2024 | Brit Fintech Awards" />
      <meta property="og:description"
        content="Explore the stunning moments captured at the Brit Fintech Awards 2024. Discover the highlights, innovative projects, and achievements celebrated at this prestigious event." />
      <meta property="og:image" content="https://britfintechawards.com/assets/img/event-conference/about.png" />
    </Helmet>

    {/* BFA 2024 palette: #b49966 gold + #000132 navy (from /bfa-legacy/2024) */}
    <style>
      {`
        .lg-backdrop,
        .lg-outer {
          z-index: 9999 !important;
        }

        .lg-outer {
          background-color: rgba(0, 0, 0, 0.9);
        }

        .lg-sub-html {
          font-size: 24px;
          color: #fff;
          padding: 10px;
          text-align: center;
          font-weight: bold;
        }

        .lg-close {
          cursor: pointer;
        }

        .lg-sub-html h4 {
          margin: 0;
          font-size: 21px;
          font-weight: bold;
          color: #ededff;
        }

        /* --- Tabs (#b49966 / #000132, scoped to this page) --- */
        .pg24-tabs .font-gallery {
          position: relative;
          color: #000132;
          font-weight: 600;
          text-decoration: none;
          padding: 10px 20px;
          background: #fff;
          border: 2px solid transparent;
          border-radius: 10px;
          transition: all 0.35s ease-in-out;
          overflow: hidden;
          z-index: 1;
        }

        .pg24-tabs .font-gallery::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: #b49966;
          transition: all 0.4s ease;
          z-index: -1;
        }

        .pg24-tabs .font-gallery:hover::before {
          left: 0;
        }

        .pg24-tabs .font-gallery:hover {
          color: #000132 !important;
          transform: translateY(-3px);
          box-shadow: 0 6px 14px rgba(180, 153, 102, 0.4);
        }

        .pg24-tabs .font-gallery.active-gallery {
          background: #b49966;
          color: #000132 !important;
          border: 2px solid #b49966;
          box-shadow: 0 0 18px rgba(180, 153, 102, 0.5);
          transform: scale(1.05);
          animation: pg24PulseGlow 1.8s infinite alternate;
        }

        @keyframes pg24PulseGlow {
          from { box-shadow: 0 0 10px rgba(180, 153, 102, 0.3); }
          to { box-shadow: 0 0 20px rgba(180, 153, 102, 0.65); }
        }

        .pg24-gallery .cs-accent_80_bg {
          background-color: rgba(0, 1, 50, 0.8) !important;
        }

        .pg24 .cs-accent_color {
          color: #b49966 !important;
        }
      `}
    </style>
    <div className="cs-height_90 cs-height_lg_80" />

<div className="cs-hero cs-style12 cs-type1 cs-center text-center  cs-parallax cs-hobble" style={{
        backgroundImage: 'url("/assets/img/event-conference/old.jpg")',          
      }}>
  <div className="cs-hero_pattern cs-hover_layer3" style={{}}>
    <div className="cs-hero_pattern_in cs-bg_parallax" />
  </div>
  <div className="container wow fadeInDown" data-wow-duration="1s" data-wow-delay="0.2s" style={{
          visibility: "visible",
          animationDuration: "1s",
          animationDelay: "0.2s",
          animationName: "fadeInDown",
        }}>
    <div className="cs-hero_text text-left">
      <h1 className="cs-hero_title cs-extra_bold cs-white text-uppercase pb-3 mb-0"
        style={{ marginTop: "40px !important" }}>
       Photo Gallery 2024
      </h1>
      <p className="pb-0 mb-0 text-left text-white" style={{visibility:'hidden'}}>
      Let’s celebrate innovation together.
      </p>
      <div className="cs-height_10 cs-height_lg_0" />
    </div>
  </div>
  <div className="cs-hero_img cs-bg" data-src="../assets/img/creative-agency/hero-img.jpg" style={{
          backgroundImage:
            'url("../assets/img/creative-agency/hero-img.jpg")',
        }}>
    <div className="cs-hero_img_circle" />
  </div>
</div>

    <img src="../assets/img/event-conference/flying-img9.png" alt="Flying image"
      className="cs-flying_img cs-posiiton1 cs-to_left_up" />
    <img src="../assets/img/event-conference/flying-img6.png" alt="Flying image"
      className="cs-flying_img cs-posiiton2 cs-to_up" />
    <div className="cs-height_35 cs-height_lg_75"></div>
    <div className="container wow fadeInDown" data-wow-duration="1s" data-wow-delay="0.2s">
      <div className="cs-section_heading cs-style2 cs-size3 text-center text-uppercase">
        {/* <h2 className="cs-section_title cs-extra_bold">Photo Gallery </h2> */}
        <div className=" cs-primary_font cs-medium cs-accent_color">
          {/* Brit Fintech Awards UK 2024 */}
          <br />
          <div className="pg24-tabs d-flex flex-small-column gap-2 " style={{
                  background: "#ddd",
                  padding: "10px",
                  textTransform: "uppercase",
                  borderRadius: "10px",
                  marginTop: "20px",
                }}>
            <NavLink to="/photo-gallery-2024" className="font-gallery active-gallery">
              All Photos
            </NavLink>
            <NavLink to="/register-awards-2024" className="font-gallery ">
              Registration
            </NavLink>
            <NavLink to="/key-notes-gallery-2024" className="font-gallery ">
              Key Note Speakers
            </NavLink>
            <NavLink to="/networking-gallery-2024" className="font-gallery">
              Networking
            </NavLink>
            <NavLink to="/discussion-panel-2024" className="font-gallery">
              Discussion Panel
            </NavLink>
            <NavLink to="/awards-ceremoney-2024" className="font-gallery">
              Awards Ceremony
            </NavLink>
            <NavLink to="/dinner-2024" className="font-gallery ">
              Dinner
            </NavLink>
          </div>
        </div>
      </div>
      <div className="cs-height_70 cs-height_lg_50"></div>
    </div>
    <div className="container wow fadeIn" data-wow-duration="1s" data-wow-delay="0.3s">
      <div className="pg24-gallery cs-isotop row cs-style1 cs-isotop_col_3 cs-has_gutter_30 cs-lightgallery">

        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/1.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/1.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/2.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/2.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/3.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/3.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/4.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/4.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/5.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/5.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/6.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/6.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/7.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/7.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/8.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/8.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/9.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/9.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/10.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/10.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/11.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/11.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/12.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/12.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/register-img/13.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Registration</h4>">
            <img src="../assets/img/gallery/register-img/13.jpg" alt="Registration" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        {/* Key Notes */}

        {/* Image 1 */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/key-note/1.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Key Note Speakers</h4>">
            <img src="../assets/img/gallery/key-note/1.jpg" alt="Key Note Speakers" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        {/* .cs-isotop_item */}

        {/* Image 2 */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/key-note/2.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Key Note Speakers</h4>">
            <img src="../assets/img/gallery/key-note/2.jpg" alt="Key Note Speakers" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/key-note/3.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Key Note Speakers</h4>">
            <img src="../assets/img/gallery/key-note/3.jpg" alt="Key Note Speakers" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/key-note/4.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Key Note Speakers</h4>">
            <img src="../assets/img/gallery/key-note/4.jpg" alt="Key Note Speakers" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/key-note/5.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Key Note Speakers</h4>">
            <img src="../assets/img/gallery/key-note/5.jpg" alt="Key Note Speakers" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        {/* Networking */}

        {/* Image 1 */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/1.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/1.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        {/* .cs-isotop_item */}

        {/* Image 2 */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/2.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/2.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/3.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/3.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/4.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/4.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/5.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/5.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/6.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/6.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/7.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/7.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/8.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/8.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/9.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/9.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/10.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/10.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/11.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/11.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/12.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/12.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/13.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/13.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/14.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/14.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/24.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/24.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/16.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/16.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/17.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/17.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/18.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/18.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/19.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/19.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/20.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/20.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/21.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/21.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/22.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/22.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/23.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/23.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/networking/25.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Networking</h4>">
            <img src="../assets/img/gallery/networking/25.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        {/* Discussion Pannel */}

        {/* Image 1 */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/discussion/1.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Discussion</h4>">
            <img src="../assets/img/gallery/discussion/1.jpg" alt="Discussion" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        {/* .cs-isotop_item */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/discussion/2.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Discussion</h4>">
            <img src="../assets/img/gallery/discussion/2.jpg" alt="Discussion" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/discussion/3.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Discussion</h4>">
            <img src="../assets/img/gallery/discussion/3.jpg" alt="Discussion" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/discussion/4.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Discussion</h4>">
            <img src="../assets/img/gallery/discussion/4.jpg" alt="Discussion" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/discussion/5.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Discussion</h4>">
            <img src="../assets/img/gallery/discussion/5.jpg" alt="Discussion" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/discussion/6.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Discussion</h4>">
            <img src="../assets/img/gallery/discussion/6.jpg" alt="Discussion" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/discussion/7.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-sub-html="<h4>Discussion</h4>">
            <img src="../assets/img/gallery/discussion/7.jpg" alt="Discussion" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        {/* Awards Winners */}

        {/* Image 1 */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/1.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item"
            data-src="../assets/img/gallery/awards/1.jpg" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/1.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        {/* .cs-isotop_item */}

        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/1.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/1.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/2.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/2.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/3.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/3.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/4.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/4.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/5.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/5.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/6.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/6.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/7.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/7.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/8.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/8.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/9.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/9.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/10.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/10.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/11.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/11.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/12.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/12.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/13.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/13.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/14.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/14.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/15.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/15.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/16.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/16.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/awards/17.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Awards</h4>">
            <img src="../assets/img/gallery/awards/17.jpg" alt="Awards" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        {/* Dinner */}

        {/* Image 1 */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/dinner/1.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Dinner</h4>">
            <img src="../assets/img/gallery/dinner/1.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        {/* .cs-isotop_item */}
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/dinner/2.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Dinner</h4>">
            <img src="../assets/img/gallery/dinner/2.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/dinner/3.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Dinner</h4>">
            <img src="../assets/img/gallery/dinner/3.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/dinner/4.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Dinner</h4>">
            <img src="../assets/img/gallery/dinner/4.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>
        <div className="cs-isotop_item">
          <a href="../assets/img/gallery/dinner/5.jpg"
            className="cs-gallery cs-style1 cs-bg cs-gallery_height6 cs-lightbox-item" data-sub-html="<h4>Dinner</h4>">
            <img src="../assets/img/gallery/dinner/5.jpg" alt="Networking" className="img-fluid" />
            <div className="cs-gallery_hover cs-center cs-accent_80_bg">
              <span className="cs-add"></span>
            </div>
          </a>
        </div>

        {/* .cs-isotop_item */}
      </div>
      {/* .isotop */}
    </div>
    <div className="cs-height_50 cs-height_lg_50"></div>

    <div className="cs-height_70 cs-height_lg_50"></div>
  </div>
</>
);
};

export default PhotoGallery;