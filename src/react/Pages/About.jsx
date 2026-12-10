import React from "react";
import { NavLink } from "react-router-dom";
import Timeline from "@/components/ui/timeline";
import AboutHeroBanner from "../Components/AboutHeroBanner";
import DownloadCTASection from "../Components/DownloadCTASection";

const BENEFITS = [
  {
    title: "Industry Recognition & Credibility",
    body: "Gain recognition for your achievements and strengthen your reputation within the financial ecosystem.",
    radius: "rounded-tl-[70px]",
  },
  {
    title: "Brand Visibility & Media Exposure",
    body: "Showcase your business to a wider audience through dedicated marketing, media coverage and digital platforms.",
    radius: "rounded-none",
  },
  {
    title: "Strategic Networking Opportunities",
    body: "Connect with industry leaders, decision-makers, innovators and potential business partners.",
    radius: "rounded-tr-[70px]",
  },
  {
    title: "Competitive Market Positioning",
    body: "Differentiate your business by showcasing your innovation, expertise and industry contributions.",
    radius: "rounded-bl-[70px]",
  },
  {
    title: "Business Growth & Collaboration",
    body: "Discover new opportunities, build meaningful relationships and explore potential partnerships.",
    radius: "rounded-none",
  },
  {
    title: "Celebrating Talent & Achievement",
    body: "Recognise the people, teams and ideas driving progress within your organisation and the wider industry.",
    radius: "rounded-br-[70px]",
  },
];

const BenefitStar = () => (
  <svg
    width="75"
    height="75"
    viewBox="0 0 128 128"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="h-[64px] w-[64px] transition-transform duration-300 group-hover:scale-110 md:h-[70px] md:w-[70px]"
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
      <div className="cs-height_90 cs-height_lg_80" />

      <AboutHeroBanner
        title="About Brit FinTech Awards"
        subtitle="Celebrating Innovation. Recognising Excellence. Shaping the Future of Finance."
      />

      {/* Inception + How we are different */}
      <section id="about" className="relative overflow-hidden bg-white py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(224,180,90,0.16),transparent_70%)]"
        />
        <div className="container relative z-[1]">
          <div className="mx-auto max-w-4xl">
            <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-bfa-goldDeep md:text-sm">
              Inception
            </p>
            <h2 className="font-goudy text-3xl font-bold leading-tight text-bfa-navy md:text-4xl lg:text-[2.65rem]">
              Recognising Excellence. Celebrating Innovation.
            </h2>

            <div className="mt-8 space-y-5 font-manrope text-[1.05rem] font-medium leading-relaxed text-bfa-navy/75 md:text-[1.125rem] md:leading-[1.8]">
              <p className="!mb-0">
                The financial industry continues to evolve, driven by technological
                advancements, innovative business models and visionary leadership. The
                Brit FinTech Awards was established to recognise the businesses and
                individuals driving this transformation and making a meaningful impact
                across the financial ecosystem.
              </p>
              <p className="!mb-0">
                Since its inception in 2024, the Brit FinTech Awards has brought together
                fintech innovators, financial institutions, Money Service Businesses
                (MSBs), technology providers and industry leaders to celebrate
                achievements, exchange insights and build meaningful connections.
              </p>
              <p className="!mb-0">
                With three successful editions, BFA continues to evolve as a platform that
                champions innovation, encourages collaboration and recognises excellence
                across the financial industry.
              </p>
            </div>

            <div className="my-12 h-px w-full bg-gradient-to-r from-transparent via-bfa-goldMid/55 to-transparent" />

            <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-bfa-goldDeep md:text-sm">
              How We Are Different
            </p>
            <h3 className="font-goudy text-2xl font-bold text-bfa-navy md:text-3xl">
              Built for financial services, payments and MSBs
            </h3>
            <div className="mt-6 space-y-5 font-manrope text-[1.05rem] font-medium leading-relaxed text-bfa-navy/75 md:text-[1.125rem] md:leading-[1.8]">
              <p className="!mb-0">
                Built on a deep understanding of the financial services, payments and MSB
                sectors, the Brit FinTech Awards goes beyond traditional industry
                recognition.
              </p>
              <p className="!mb-0">
                We bring together established businesses, emerging innovators and
                influential leaders, creating opportunities for industry recognition,
                meaningful conversations, strategic partnerships and greater brand
                visibility.
              </p>
              <p className="!mb-0">
                Our commitment extends beyond the awards ceremony, fostering an ecosystem
                where innovation is celebrated, achievements are recognised and
                connections create lasting value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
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
          .bfa-benefits-2027 .bfa-benefit-card .bfa-benefit-body {
            color: rgba(255, 252, 235, 0.72);
            transition: color 0.35s ease;
          }
          .bfa-benefits-2027 .bfa-benefit-card:hover .bfa-benefit-body {
            color: rgba(14, 16, 61, 0.68);
          }
          .bfa-benefits-2027 .bfa-benefits-title,
          .bfa-benefits-2027 .bfa-benefits-title span {
            font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
            font-weight: 700 !important;
            font-synthesis: weight !important;
          }
        `}</style>

        <div className="container relative z-[1]">
          <div className="max-w-3xl text-left">
            <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.18em] text-bfa-goldDeep md:text-sm">
              Our Benefits
            </p>
            <h2 className="bfa-benefits-title text-3xl font-bold text-bfa-navy md:text-4xl lg:text-[2.75rem]">
              More Than An Award.{" "}
              <span
                className="bg-gradient-to-b from-bfa-goldWarm via-bfa-goldDeep to-[#6b4516] bg-clip-text text-transparent"
                style={{ WebkitTextFillColor: "transparent" }}
              >
                A Platform For Growth.
              </span>
            </h2>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-6 lg:gap-7">
            {BENEFITS.map((item) => (
              <article
                key={item.title}
                className={`bfa-benefit-card group w-full cursor-default p-8 sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.2rem)] ${item.radius}`}
              >
                <div className="bfa-benefit-icon mb-6 flex h-[96px] w-[96px] items-center justify-center rounded-full md:h-[110px] md:w-[110px]">
                  <BenefitStar />
                </div>
                <h3 className="bfa-benefit-title font-goudy text-[1.2rem] font-bold leading-snug md:text-[1.3rem]">
                  {item.title}
                </h3>
                <p className="bfa-benefit-body !mb-0 mt-3 font-manrope text-[0.95rem] font-medium leading-relaxed md:text-[1rem]">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Journey — horizontal GSAP timeline */}
      <Timeline
        title="Three Editions. One Shared Vision."
        periodLabel="Our Journey · 2024 — 2027"
        backgroundColor="#0e103d"
        textColor="#ffffff"
        mutedTextColor="rgba(255, 252, 235, 0.72)"
        activeColor="#e0b45a"
        imageUrl="/assets/img/bfa-2027-theme/Trophy-2027-new.png"
        imageAlt="Brit FinTech Awards trophy"
        imageFit="contain"
        duration={1.35}
      />

      {/* BFA 2027 CTA */}
      <section className="relative overflow-hidden bg-[#f8f6f0] py-16 md:py-24">
        <div className="container relative z-[1]">
          <div className="relative overflow-hidden rounded-[28px] border border-bfa-goldMid/35 bg-gradient-to-br from-bfa-navy via-[#12163f] to-bfa-navyDeep px-6 py-12 text-center shadow-[0_28px_70px_rgba(14,16,61,0.28)] sm:px-10 md:px-16 md:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(224,180,90,0.16),transparent_60%)]"
            />
            <div className="relative z-[1] mx-auto max-w-3xl">
              <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-bfa-goldMid md:text-sm">
                Brit FinTech Awards 2027
              </p>
              <h2 className="font-goudy text-3xl font-bold text-white md:text-4xl lg:text-[2.75rem]">
                The Next Step Awaits.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl font-manrope text-[1.05rem] font-medium leading-relaxed text-white/78 md:text-[1.125rem]">
                As we enter our fourth edition, the Brit FinTech Awards continues its
                commitment to recognising the businesses, individuals and innovations
                shaping the future of finance. Be part of a growing community that
                celebrates excellence, inspires progress and creates opportunities beyond
                recognition.
              </p>
              <p className="mt-6 font-manrope text-sm font-semibold uppercase tracking-[0.18em] text-bfa-goldLight">
                October 2027 | London
              </p>
              <div className="mt-8">
                <NavLink
                  to="/register-interest-2027?src=about-page"
                  className="inline-flex items-center justify-center rounded-full bg-bfa-goldMid px-8 py-3.5 font-manrope text-sm font-bold uppercase tracking-[0.14em] text-bfa-navy no-underline transition duration-300 hover:-translate-y-0.5 hover:bg-bfa-goldLight"
                >
                  Register Your Interest
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <DownloadCTASection />
    </div>
  );
};

export default About;
