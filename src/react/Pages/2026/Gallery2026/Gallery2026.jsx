"use client";

import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import StackSpread from "@/components/ui/stack-spread";
import Gallery2026Mobile from "./Gallery2026Mobile";
import { GALLERY_CARDS_2026, buildGalleryCards2026 } from "./galleryData";

const TITLE = (
  <>
    Moments
    <span className="gallery-2026-accent"> That </span>
    Matter
  </>
);

const SUBTITLE = "From the first handshake to the final trophy of BFA 2026.";

const ACTION = (
  <NavLink
    to="/photo-gallery-2026"
    className="btn-pro-1 inline-flex items-center justify-center rounded-[14px] px-6 py-3 text-base font-bold no-underline transition duration-300 hover:-translate-y-1"
  >
    <span>View Gallery</span>
  </NavLink>
);

const useHexagonCards = () => {
  const [cards, setCards] = useState(GALLERY_CARDS_2026);
  useEffect(() => {
    const update = () =>
      setCards(buildGalleryCards2026(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return cards;
};

const Gallery2026 = () => {
  const cards = useHexagonCards();

  return (
    <div id="gallery-2026">
      <style>{`
        #gallery-2026 {
          background: #ffffff;
          color: #0e103d;
        }
        #gallery-2026 h2 {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700 !important;
          font-synthesis: weight !important;
          font-style: normal !important;
          letter-spacing: 0 !important;
          text-transform: none !important;
          color: #0e103d !important;
        }
        #gallery-2026 .gallery-2026-accent {
          color: #9a6929 !important;
        }
        #gallery-2026 p {
          font-family: "Manrope", "Segoe UI", sans-serif !important;
          font-weight: 500 !important;
          color: rgba(14, 16, 61, 0.68) !important;
          max-width: none !important;
          width: max-content !important;
          white-space: nowrap !important;
        }
        @media (max-width: 767px) {
          #gallery-2026 p {
            font-size: 3.1vw !important;
          }
        }
        #gallery-2026 .btn-pro-1,
        #gallery-2026 .btn-pro-1 span {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
          font-weight: 700 !important;
          color: #090a11 !important;
          text-transform: none !important;
          letter-spacing: normal !important;
        }
        #gallery-2026 .btn-pro-1 {
          background: linear-gradient(135deg, #faf5a9 0%, #e0b45a 46%, #9a6929 100%) !important;
          box-shadow: 0 8px 18px rgba(154, 105, 41, 0.35) !important;
        }
        #gallery-2026 .btn-pro-1:hover,
        #gallery-2026 .btn-pro-1:hover span {
          color: #090a11 !important;
        }
        #gallery-2026 .btn-pro-1:hover {
          background: linear-gradient(135deg, #fffceb 0%, #faf5a9 40%, #c9953a 100%) !important;
          box-shadow: 0 12px 26px rgba(154, 105, 41, 0.4), 0 0 18px rgba(250, 245, 169, 0.35) !important;
        }
      `}</style>
      <div className="hidden md:block">
        <StackSpread
          cards={cards}
          scrollEffect={false}
          bgColor="#ffffff"
          textColor="#0e103d"
          cardRadius={10}
          title={TITLE}
          subtitle={SUBTITLE}
          action={ACTION}
        />
      </div>
      <div className="md:hidden">
        <Gallery2026Mobile
          cards={GALLERY_CARDS_2026}
          title={TITLE}
          subtitle={SUBTITLE}
          action={ACTION}
        />
      </div>
    </div>
  );
};

export default Gallery2026;
