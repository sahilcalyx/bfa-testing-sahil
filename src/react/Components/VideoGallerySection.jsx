import React from "react";
import { Helmet } from "react-helmet";
import { NavLink } from "react-router-dom";

const SECTION_BG = "/assets/img/bfa-2027-theme/hero-img-section.webp";

if (typeof window !== "undefined") {
  const preloadBg = new Image();
  preloadBg.decoding = "async";
  preloadBg.src = SECTION_BG;
}

const CTA_PRIMARY =
  "btn-pro-1 inline-flex items-center justify-center rounded-[14px] px-6 py-3 text-base font-bold no-underline transition duration-300 hover:-translate-y-1";
const CTA_SECONDARY =
  "btn-pro-2 inline-flex items-center justify-center rounded-[14px] px-6 py-3 text-base font-bold no-underline transition duration-300 hover:-translate-y-1";

const VideoGallerySection = ({
  videos = [],
  subtitle = "BFA26 • FOCUS SESSION",
  heading = `What Does "High Risk" Really Mean?`,
  deck = "",
  viewMoreLink = "/focus-session-2026",
  viewMoreLabel = "Watch Full Session",
  secondaryLink = "/video-gallery-2026",
  secondaryLabel = "Watch All Videos",
}) => {
  const isSingle = videos.length === 1;
  const isPair = videos.length === 2;
  const columnClass = isSingle
    ? "col-lg-10 col-xl-9"
    : isPair
      ? "col-lg-6"
      : "col-lg-4";

  return (
    <div className="cs-gradient_bg_2 bfa-video-gallery-2027">
      <Helmet>
        <link rel="preload" as="image" href={SECTION_BG} fetchpriority="high" />
      </Helmet>
      <img
        className="bfa-vg-bg"
        src={SECTION_BG}
        alt=""
        width={2400}
        height={805}
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      <style>{`
        .bfa-video-gallery-2027 {
          position: relative;
          overflow: hidden;
          background: #0f1235 !important;
        }
        .bfa-video-gallery-2027 .bfa-vg-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          width: 100%;
          height: 100%;
          object-fit: fill;
          object-position: center center;
          pointer-events: none;
          user-select: none;
        }
        .bfa-video-gallery-2027 > :not(.bfa-vg-bg) {
          position: relative;
          z-index: 1;
        }
        .bfa-video-gallery-2027 .bfa-vg-frame {
          height: auto !important;
          aspect-ratio: 16 / 7.5;
          max-height: 400px;
        }
        .bfa-video-gallery-2027 .bfa-vg-frame iframe {
          display: block;
          width: 100%;
          height: 100%;
        }
        .bfa-video-gallery-2027,
        .bfa-video-gallery-2027 p,
        .bfa-video-gallery-2027 a,
        .bfa-video-gallery-2027 span,
        .bfa-video-gallery-2027 button {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
        }
        .bfa-video-gallery-2027 h2,
        .bfa-video-gallery-2027 .cs-section_title,
        .bfa-video-gallery-2027 .cs-post_title {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700 !important;
          font-synthesis: weight !important;
          font-style: normal !important;
          text-transform: none !important;
          letter-spacing: 0 !important;
        }
        .bfa-video-gallery-2027 .cs-post_title {
          font-size: clamp(1.15rem, 2vw, 1.5rem) !important;
          line-height: 1.3 !important;
        }
        .bfa-video-gallery-2027 .bfa-vg-eyebrow {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
          font-weight: 700 !important;
          font-size: clamp(0.85rem, 1.2vw, 0.95rem) !important;
          letter-spacing: 0.18em !important;
          text-transform: uppercase !important;
          color: #e0b45a !important;
          margin: 0 0 4px !important;
        }
        .bfa-video-gallery-2027 .bfa-vg-heading {
          color: #fffceb !important;
          margin: 0 0 6px !important;
          text-transform: uppercase !important;
          font-size: clamp(1.85rem, 3.4vw, 2.65rem) !important;
          letter-spacing: 0.02em !important;
        }
        .bfa-video-gallery-2027 .bfa-vg-deck {
          margin: 0 !important;
          color: rgba(255, 252, 235, 0.85) !important;
          font-size: clamp(18px, 2.2vw, 22px) !important;
          font-weight: 500 !important;
          letter-spacing: 0.02em !important;
          line-height: 1.35 !important;
          text-transform: none !important;
        }
        .bfa-video-gallery-2027 .btn-pro-1,
        .bfa-video-gallery-2027 .btn-pro-1 span,
        .bfa-video-gallery-2027 .btn-pro-2,
        .bfa-video-gallery-2027 .btn-pro-2 span {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
          font-weight: 700 !important;
          color: #090a11 !important;
          text-transform: none !important;
          letter-spacing: normal !important;
        }
        .bfa-video-gallery-2027 .btn-pro-1 {
          background: linear-gradient(135deg, #faf5a9 0%, #e0b45a 46%, #9a6929 100%) !important;
          box-shadow: 0 8px 18px rgba(154, 105, 41, 0.35) !important;
          border: none !important;
        }
        .bfa-video-gallery-2027 .btn-pro-1:hover,
        .bfa-video-gallery-2027 .btn-pro-1:hover span {
          color: #090a11 !important;
        }
        .bfa-video-gallery-2027 .btn-pro-1:hover {
          background: linear-gradient(135deg, #fffceb 0%, #faf5a9 40%, #c9953a 100%) !important;
          box-shadow: 0 12px 26px rgba(154, 105, 41, 0.4), 0 0 18px rgba(250, 245, 169, 0.35) !important;
        }
        .bfa-video-gallery-2027 .btn-pro-2 {
          background: linear-gradient(135deg, #9a6929 0%, #e0b45a 52%, #faf5a9 100%) !important;
          box-shadow: 0 8px 18px rgba(154, 105, 41, 0.35) !important;
          border: none !important;
        }
        .bfa-video-gallery-2027 .btn-pro-2:hover,
        .bfa-video-gallery-2027 .btn-pro-2:hover span {
          color: #090a11 !important;
        }
        .bfa-video-gallery-2027 .btn-pro-2:hover {
          background: linear-gradient(135deg, #c9953a 0%, #faf5a9 55%, #fffceb 100%) !important;
          box-shadow: 0 12px 26px rgba(154, 105, 41, 0.4), 0 0 18px rgba(250, 245, 169, 0.3) !important;
        }
      `}</style>

      <div className="cs-height_35 cs-height_lg_35" />
      <div
        className="container wow fadeInUp"
        data-wow-duration="1s"
        data-wow-delay="0.2s"
      >
        <div
          className="container cs-bg_parallax"
          data-wow-duration="1s"
          data-wow-delay="0.2s"
        >
          <div
            className="cs-section_heading cs-style2 cs-size3 text-center"
            style={{ marginBottom: 0 }}
          >
            <p className="bfa-vg-eyebrow">{subtitle}</p>
            <h2 className="cs-section_title cs-extra_bold bfa-vg-heading">
              {heading}
            </h2>
            {deck ? <p className="bfa-vg-deck">{deck}</p> : null}
          </div>
          <div className="cs-height_40 cs-height_lg_30" />
        </div>
      </div>
      <div
        className="container wow fadeIn"
        data-wow-duration="1s"
        data-wow-delay="0.3s"
      >
        <div className="row justify-content-center">
          {videos.map((video) => (
            <div className={columnClass} key={video.id}>
              <a
                href={`https://youtu.be/${video.id}`}
                target="_blank"
                rel="noreferrer"
              >
                <div className="cs-post cs-style10 position-relative bfa-vg-frame">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1&loop=1&playlist=${video.id}&controls=0&modestbranding=1&rel=0`}
                    loading="lazy"
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="cs-post_thumb cs-bg"
                  />
                  <div className="cs-post_info">
                    <h2 className="cs-post_title cs-white cs-white_hover">
                      {video.title}
                    </h2>
                  </div>
                </div>
              </a>
              <div className="cs-height_30 cs-height_lg_30" />
            </div>
          ))}
        </div>
        <div
          className="text-center"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px 16px",
          }}
        >
          <a target="_blank" rel="noreferrer" href={viewMoreLink} className={CTA_PRIMARY}>
            <span>{viewMoreLabel}</span>
          </a>
          {secondaryLink && secondaryLabel ? (
            <NavLink to={secondaryLink} className={CTA_SECONDARY}>
              <span>{secondaryLabel}</span>
            </NavLink>
          ) : null}
        </div>
      </div>
      <div className="cs-height_50 cs-height_lg_50" />
    </div>
  );
};

export default VideoGallerySection;
