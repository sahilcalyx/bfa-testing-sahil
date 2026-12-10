import React from "react";
import { NavLink } from "react-router-dom";
import Timeline from "@/components/ui/timeline";
import AboutHeroBanner from "../Components/AboutHeroBanner";
import DownloadCTASection from "../Components/DownloadCTASection";

const benefitIcon = (file) =>
  `/assets/img/bfa-2027-theme/bfa-icons/${encodeURIComponent(file)}`;

const BENEFITS = [
  {
    title: "Industry Recognition & Credibility",
    body: "Gain recognition for your achievements and strengthen your reputation within the financial ecosystem.",
    icon: benefitIcon("Industry Recognition & Credibility.png"),
  },
  {
    title: "Brand Visibility & Media Exposure",
    body: "Showcase your business to a wider audience through dedicated marketing, media coverage and digital platforms.",
    icon: benefitIcon("Icons_Brand Visibility & Media Exposure.png"),
  },
  {
    title: "Strategic Networking Opportunities",
    body: "Connect with industry leaders, decision-makers, innovators and potential business partners.",
    icon: benefitIcon("Strategic Networking Opportunities.png"),
  },
  {
    title: "Competitive Market Positioning",
    body: "Differentiate your business by showcasing your innovation, expertise and industry contributions.",
    icon: benefitIcon("Competitive Market Positioning.png"),
  },
  {
    title: "Business Growth & Collaboration",
    body: "Discover new opportunities, build meaningful relationships and explore potential partnerships.",
    icon: benefitIcon("Business Growth & Collaboration.png"),
  },
  {
    title: "Celebrating Talent & Achievement",
    body: "Recognise the people, teams and ideas driving progress within your organisation and the wider industry.",
    icon: benefitIcon("Celebrating Talent & Achievement.png"),
    iconScale: "scale-[1.12]",
  },
];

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
            position: relative;
            overflow: hidden;
            border-radius: 22px;
          }
          .bfa-benefits-2027 .bfa-benefit-card::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            z-index: 2;
            height: 3px;
          }
          .bfa-benefits-2027 .bfa-benefit-mark {
            margin-bottom: 1.35rem;
          }
          .bfa-benefits-2027 .bfa-benefit-card--navy {
            background:
              radial-gradient(120% 90% at 100% 0%, rgba(224, 180, 90, 0.2), transparent 48%),
              linear-gradient(165deg, #1a1d52 0%, #0e103d 54%, #090b22 100%);
            border: 1px solid rgba(224, 180, 90, 0.42);
            box-shadow: 0 18px 44px rgba(14, 16, 61, 0.2);
          }
          .bfa-benefits-2027 .bfa-benefit-card--navy::before {
            background: linear-gradient(90deg, #f6e7c3, #e0b45a 46%, #8d6a2e);
          }
          .bfa-benefits-2027 .bfa-benefit-card--gold {
            background: linear-gradient(168deg, #fff6e4 0%, #f4ddb0 40%, #e4c07a 100%);
            border: 1px solid rgba(122, 86, 28, 0.35);
            box-shadow: 0 18px 40px rgba(120, 88, 28, 0.16);
          }
          .bfa-benefits-2027 .bfa-benefit-card--gold::before {
            background: linear-gradient(90deg, #0e103d, #24306a 72%, #e0b45a);
          }
          .bfa-benefits-2027 .bfa-benefit-card--navy .bfa-benefit-title {
            color: #f6e7c3;
          }
          .bfa-benefits-2027 .bfa-benefit-card--gold .bfa-benefit-title {
            color: #0e103d;
          }
          .bfa-benefits-2027 .bfa-benefit-card--navy .bfa-benefit-body {
            color: rgba(255, 252, 235, 0.78);
          }
          .bfa-benefits-2027 .bfa-benefit-card--gold .bfa-benefit-body {
            color: rgba(14, 16, 61, 0.78);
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

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {BENEFITS.map((item, index) => (
              <article
                key={item.title}
                className={`bfa-benefit-card h-full p-7 md:p-8 ${
                  index % 2 === 0 ? "bfa-benefit-card--navy" : "bfa-benefit-card--gold"
                }`}
              >
                <div className="bfa-benefit-mark">
                  <img
                    src={item.icon}
                    alt=""
                    width={500}
                    height={500}
                    className={`h-[72px] w-[72px] object-contain md:h-[80px] md:w-[80px] ${item.iconScale ?? ""}`}
                  />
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

      <DownloadCTASection variant="2027" />
    </div>
  );
};

export default About;
