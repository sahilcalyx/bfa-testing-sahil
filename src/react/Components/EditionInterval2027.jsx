import React from "react";

/**
 * Short single line between the theme film and the navy hero.
 */
const EditionInterval2027 = () => {
  return (
    <section
      aria-label="Get ready for the Brit FinTech Awards 2027."
      className="edition-interval-2027"
    >
      <style>{`
        .edition-interval-2027 {
          background: #f4ead6;
          padding: 1.15rem 1.5rem;
          text-align: center;
        }
        .edition-interval-2027 h2 {
          margin: 0;
          color: #0e103d;
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 400 !important;
          font-style: normal !important;
          font-synthesis: none !important;
          text-transform: none !important;
          font-size: clamp(1.45rem, 2.7vw, 2.45rem) !important;
          line-height: 1.15 !important;
          letter-spacing: -0.02em;
          white-space: nowrap;
        }
        .edition-interval-2027 h2 span {
          color: #9a6929;
        }
        @media (max-width: 720px) {
          .edition-interval-2027 {
            padding: 1rem 1.25rem;
          }
          .edition-interval-2027 h2 {
            font-size: clamp(1.2rem, 4.6vw, 1.55rem) !important;
            white-space: normal;
          }
        }
      `}</style>
      <h2>
        Get ready for the Brit FinTech Awards <span>2027</span>.
      </h2>
    </section>
  );
};

export default EditionInterval2027;
