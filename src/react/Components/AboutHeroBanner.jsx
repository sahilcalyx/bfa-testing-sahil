import React from "react";

const LINES = "/assets/img/theme2027-asstes/theme-golden-lines.svg";

/**
 * About-page hero. Gold lines flipped upward in the top-left,
 * and the same artwork as-is in the bottom-right corner.
 */
const AboutHeroBanner = ({
  title = "About Brit Fintech Awards",
  subtitle = "Let’s celebrate innovation together.",
}) => {
  return (
    <section className="relative isolate overflow-hidden bg-bfa-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(46,64,150,0.42),transparent_62%)]"
      />

      {/* Gold lines — top-left, the artwork as-is, flipped upward */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-2 top-0 z-[1] h-[52%] w-[42%] overflow-hidden sm:-left-3 sm:h-[72%] sm:w-[36%] lg:-left-16 lg:h-[82%] lg:w-[32%] 2xl:-left-4 [mask-image:linear-gradient(to_bottom,#000_0%,#000_72%,transparent_100%),linear-gradient(to_right,#000_0%,#000_58%,transparent_90%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
      >
        <img
          src={LINES}
          alt=""
          className="absolute left-0 top-0 h-full w-auto max-w-none origin-center -scale-y-100"
        />
      </div>

      {/* Gold lines — bottom-right, the artwork as-is */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 bottom-0 z-[1] h-[52%] w-[42%] overflow-hidden sm:-right-3 sm:h-[72%] sm:w-[36%] lg:-right-16 lg:h-[82%] lg:w-[32%] 2xl:-right-4 [mask-image:linear-gradient(to_top,#000_0%,#000_72%,transparent_100%),linear-gradient(to_left,#000_0%,#000_58%,transparent_90%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
      >
        <img
          src={LINES}
          alt=""
          className="absolute bottom-0 right-0 h-full w-auto max-w-none"
        />
      </div>

      <div className="container relative z-10 py-14 text-left sm:py-16 lg:py-20">
        <div className="max-w-3xl pl-5">
          <h1 className="!mb-0 font-goudy text-[1.75rem] font-bold !leading-[1.15] !text-white sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
          <p className="!mb-0 !mt-3 font-manrope text-base !text-white sm:text-lg lg:text-xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroBanner;
