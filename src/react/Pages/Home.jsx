import React, { useEffect, useRef, useState } from "react";
import Odometer from "odometer";
import { NavLink, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import JudgesSection2026 from "./2026/JudgesSection/JudgeSection2026";

import ErrorBoundary from "../Components/ErrorBoundary";
import GallerySection from "../Components/GallerySection";
import DynamicSlider from "../Components/SliderBigBan/DynamicSlider";
import SponsorsSlider from "../Components/SliderBigBan/SponsorsSlider";
import TestimonialsSlider from "../Components/TestimonialsSlider";
import TestimonialSlider from "../Components/Testmonials/TestimonialSlider";
import AnimatedStats from "../Components/AnimatedStats";
import AnimatedStatsBeige from "../Components/AnimatedStatsBeige";
import FlipBanner from "../Components/FlipBanner";
import SponsorsSlider2025 from "../Components/SliderBigBan/SponsorsSlider2025";
import DynamicSliderVideo from "../Components/SliderBigBan/DynamicSlider-1";
import DynamicSliderSplit from "../Components/SliderBigBan/DynamicSliderSplit";
import InteractiveHero from "../Components/SliderBigBan/InteractiveHero";
import HeroSection2026 from "../Components/SliderBigBan/HeroSection2026";
import DownloadAppStrip from "../Components/DownloadAppStrip";
import StaticHero from "../Components/SliderBigBan/StaticHero";
import ScrollRevealVideo from "../Components/SliderBigBan/ScrollRevealVideo";
import KeynoteSpeakersSection from "./2025/Keynotes/KeynoteSpeakersSection";
import KeynoteAmaBanner2026 from "./2026/KeynoteSpeaker2026/KeynoteAmaBanner2026";
import KeynoteSpeaker2026 from "./2026/KeynoteSpeaker2026/KeynoteSpeaker2026";
import DiscussionPanel2026 from "./2026/DisscussionPanal2026/DiscussionPanel2026";
import FocusSession2026 from "./2026/FocusSession2026/FocusSession2026";
import DiscussionPannelSection from "./2025/DiscussionPannel/DiscussionPannelSection";
import JudgesSection2025 from "./2025/JudgesSection/JudgeSection2025";
import HeroImageSlider2025 from "../Components/SliderBigBan/HeroImageSlider2025";
import CountdownSlider2025 from "../Components/SliderBigBan/SliderMiniComponents/CountdownSlider2025";
import CountdownSlider2026 from "../Components/SliderBigBan/SliderMiniComponents/CountdownSlider2026";
import CountdownSlider2026Animated from "../Components/SliderBigBan/SliderMiniComponents/CountdownSlider2026Animated";
import GallarySection2025 from "./2025/GallarySection25/GallarySection2025";
import TestimonialSlider2025 from "../Components/Testmonials/TestimonialSlider2025";
import WinnerBanner from "../Components/SliderBigBan/WinnerBanner";
import WinnerBanner2026 from "../Components/WinnerBanner2026";
import HeroHighlightVideo from "../Components/HeroHighlightVideo";
import HeroFilmGate2026 from "../Components/HeroFilmGate2026";
import HeroKineticStrip2026 from "../Components/HeroKineticStrip2026";
import ImageStreamHeroSection from "../Components/ImageStreamHeroSection";
import TestimonialCommon from "../Components/Testmonials/TestimonialCommon";
import BFA26Section from "../Components/BFA26Section";
import BFA27Section from "../Components/BFA27Section";
import VideoGallerySection from "../Components/VideoGallerySection";
import { color } from "framer-motion";
import SponsorSection2026 from "../Components/SponsorSection2026";
import WhoAttendsBfaSection from "../Components/WhoAttendsBfaSection";
import WhoAttendsBfaTabsSection from "../Components/WhoAttendsBfaTabsSection";
import GlobalConnectivitySection from "../Components/GlobalConnectivitySection";
import EventHostSection from "./2026/host/EventHostSection";
import EventSchedule2026 from "./2026/Schedule2026/EventSchedule2026";
import Gallery2026 from "./2026/Gallery2026";
import RegisterInterest2027Section from "../Components/RegisterInterest2027Section";
import HeroFullscreenVideo from "../Components/HeroFullscreenVideo";
import EditionInterval2027 from "../Components/EditionInterval2027";
import ThemePrototype2027 from "./2027/ThemePrototype2027";

// BFA27 promo variant toggle (see also SHOW_RI27_BAR in App.js)
const SHOW_RI27_SECTION = true;

const Home = () => {
  const deadline = new Date("2025-08-31"); // change date here

  const [daysLeft, setDaysLeft] = useState(null);

  useEffect(() => {
    const updateCountdown = () => {
      const today = new Date();
      const diffTime = deadline.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 1) {
        setDaysLeft(`${diffDays} DAYS LEFT TO NOMINATE`);
      } else if (diffDays === 1) {
        setDaysLeft("1 DAY LEFT TO NOMINATE");
      } else if (diffDays === 0) {
        setDaysLeft("LAST DAY TO NOMINATE");
      } else {
        setDaysLeft("AWARDS NOMINATION CLOSED");
      }
    };

    updateCountdown(); // run immediately
    const interval = setInterval(updateCountdown, 1000 * 60 * 60); // check every hour

    return () => clearInterval(interval);
  }, [deadline]);

  const [showOverlay, setShowOverlay] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      if (rect.bottom <= window.innerHeight + 50) {
        setShowOverlay(true);
      } else {
        setShowOverlay(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const keynoteData = [
    {
      id: "/keynote-speaker-2025/ochebhoya-ekpete-leatherback",
      name: "Ochebhoya Ekpete",
      desig: "CEO, Leatherback UK",
      img: "../assets/img/keynotes/Ochebhoya_Ekpete Sixe_logo.png",
      keywords:
        "Simone Martinelli, Volume CEO, Brit FinTech Awards 2025, keynote speaker, fintech leader, remittance innovation, cross-border payments, MSB solutions, Mastercard, WorldRemit, payment scalability, fintech keynote speaker",
      imgDet: "../assets/img/keynotes/Ochebhoya Ekpete.png",
      desc: "Ochebhoya Ekpete is the CEO of Leatherback, UK, with over 15 years of experience in financial leadership...",
      fullDesc: `A visionary leader in the world of fintech, Simone Martinelli brings a wealth of expertise
and a passion for transforming global remittances. With an impressive career spanning
leadership roles at Mastercard and WorldRemit, Simone is a true remittance insider who
understands the complexities and opportunities of cross-border payments.
As the Founder and CEO of Volume, Simone is on a mission to redefine how money moves
worldwide — making cross-border transfers instant, effortless, and cost-efficient. His all-in-
one platform empowers remittance businesses with the speed, compliance, and scalability
they need to thrive in today’s competitive landscape.
Guided by his vision, Volume has become more than just a technology provider — it’s a
partner in growth, helping MSBs and payment companies break boundaries and deliver
exceptional value to customers.
Volume – Everything Remittance Needs, in One Platform`,
      points: [
        "Visionary leader in fintech and remittances",
        "Leadership experience at Mastercard and WorldRemit",
        "Founder & CEO of Volume, redefining cross-border payments",
        "Empowers MSBs and payment companies with speed and compliance",
      ],
      link: "/keynote-speaker-2025/simone-martinelli",
      actions: [
        {
          label: "LinkedIn Profile",
          link: "https://www.linkedin.com/in/simonem88/",
          color: "#0A66C2",
        },
      ],
    },
    {
      id: "/keynote-speaker-2025/simone-martinelli-volume",
      name: "Simone Martinelli",
      desig: "Founder & CEO, Volume",
      img: "../assets/img/keynotes/Simone-logo.png",
      keywords:
        "Simone Martinelli, Volume CEO, Brit FinTech Awards 2025, keynote speaker, fintech leader, remittance innovation, cross-border payments, MSB solutions, Mastercard, WorldRemit, payment scalability, fintech keynote speaker",
      imgDet: "../assets/img/keynote-details.png",
      desc: "A visionary leader in the world of fintech, Simone Martinelli brings a wealth of expertise and a passion for...",
      fullDesc: `A visionary leader in the world of fintech, Simone Martinelli brings a wealth of expertise
and a passion for transforming global remittances. With an impressive career spanning
leadership roles at Mastercard and WorldRemit, Simone is a true remittance insider who
understands the complexities and opportunities of cross-border payments.
As the Founder and CEO of Volume, Simone is on a mission to redefine how money moves
worldwide — making cross-border transfers instant, effortless, and cost-efficient. His all-in-
one platform empowers remittance businesses with the speed, compliance, and scalability
they need to thrive in today’s competitive landscape.
Guided by his vision, Volume has become more than just a technology provider — it’s a
partner in growth, helping MSBs and payment companies break boundaries and deliver
exceptional value to customers.
Volume – Everything Remittance Needs, in One Platform`,
      points: [
        "Visionary leader in fintech and remittances",
        "Leadership experience at Mastercard and WorldRemit",
        "Founder & CEO of Volume, redefining cross-border payments",
        "Empowers MSBs and payment companies with speed and compliance",
      ],
      link: "/keynote-speaker-2025/simone-martinelli",
      actions: [
        {
          label: "LinkedIn Profile",
          link: "https://www.linkedin.com/in/simonem88/",
          color: "#0A66C2",
        },
      ],
    },
  ];
  const navigate = useNavigate();
  const statsData = [
    {
      endValue: 70,
      duration: 2,
      title: "Businesses ",
      plus: "+",
      className: "before",
    },
    {
      endValue: 150,
      duration: 2,
      title: "Attendees",
      plus: "+",
      className: "before",
    },
    { endValue: 26, duration: 2, title: "Awards", plus: "+" },
  ];

  useEffect(() => {
    // Initialize odometers
    const odometers = document.querySelectorAll(".odometer");
    odometers.forEach((odometer) => {
      new Odometer({
        el: odometer,
        format: "(ddd).dd",
        theme: "default",
        duration: 2000, // Optional: Animation duration in milliseconds
      });
    });

    // Update counters
    const updateCounters = () => {
      // Get current time in milliseconds
      const currentTime = new Date().getTime();

      // Create the event date in UK timezone (BST)
      const eventTime = new Date(Date.UTC(2024, 9, 10, 18, 0, 0)).getTime(); // 10th Oct 2024, 7PM UK is 6PM UTC

      // Calculate time difference
      const timeDifference = eventTime - currentTime;

      // Calculate remaining days, hours, minutes, and seconds
      const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (timeDifference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

      // Check if odometers array is defined and not empty
      if (odometers.length > 0) {
        odometers[0].innerHTML = days;
        odometers[1].innerHTML = hours;
        odometers[2].innerHTML = minutes;
        odometers[3].innerHTML = seconds;
      }
    };

    // Update counters initially
    updateCounters();

    // Update counters every second
    const intervalId = setInterval(updateCounters, 1000);

    // Clean up
    return () => clearInterval(intervalId);
  }, []);

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(heroRef.current); // trigger only once
        }
      },
      { threshold: 0.2 } // 20% visible
    );

    if (heroRef.current) observer.observe(heroRef.current);

    return () => {
      if (heroRef.current) observer.unobserve(heroRef.current);
    };
  }, []);
  return (
    <div>
      <Helmet>
        <title>Brit Fintech Awards UK 2026</title>
        <meta
          name="description"
          content="Discover the UK’s most prestigious fintech
awards. Nominate, sponsor, or attend the
Brit Fintech Awards 2026."
        />
        {/* Facebook Meta Tags */}
        <meta property="og:url" content="https://britfintechawards.com/" />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Brit Fintech
Awards UK
2026"
        />
        <meta
          property="og:description"
          content="Discover the UK’s most prestigious fintech
awards. Nominate, sponsor, or attend the
Brit Fintech Awards 2026."
        />
        <meta
          property="og:image"
          content="https://britfintechawards.com/assets/img/event-conference/about.png"
        />

        <meta
          name="twitter:image"
          content="https://britfintechawards.com/assets/img/event-conference/about.png"
        />
        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:domain" content="britfintechawards.com" />
        <meta property="twitter:url" content="https://britfintechawards.com/" />
        <meta
          name="twitter:title"
          content="Brit Fintech
Awards UK
2026"
        />
        <meta
          name="twitter:description"
          content="Discover the UK’s most prestigious fintech
awards. Nominate, sponsor, or attend the
Brit Fintech Awards 2026."
        />
      </Helmet>

      <>
        {/* <div className="cs-height_75 cs-height_lg_75" /> */}
        {/* Start Hero Seciton */}
        <HeroFullscreenVideo />
        <EditionInterval2027 />
        <ThemePrototype2027 />
        {/* <InteractiveHero /> */}
        
        {/* <DynamicSliderSplit /> */}
        {/* <DynamicSliderVideo /> */}
        {/* <DownloadAppStrip /> */}
         {/* <HeroSection2026 /> */}
        {/* Compare A: <HeroHighlightVideo /> */}
        {/* Compare B: <HeroFilmGate2026 /> */}
        {/* <HeroKineticStrip2026 /> */}
        {/* <WinnerBanner2026 /> */}
        
        
        <WhoAttendsBfaTabsSection />
        <AnimatedStatsBeige
          stats={statsData}
          eyebrow="BFA 2026"
          title="A Look Back at Our Third Edition in Numbers."
        />
        {/* <AnimatedStats
          stats={statsData}
          eyebrow="BFA 2026"
          title="A Look Back at Our Third Edition in Numbers."
        /> */}
        <BFA27Section />
        
       
        {/* {SHOW_RI27_SECTION && <RegisterInterest2027Section />} */}
      
        {/* <BFA26Section /> */}
       
        {/* <ImageStreamHeroSection /> // tophy in centred and around there trophy imegs with there persons */}

       

        {/* <SponsorSection2026 /> */}


        {/* Testimonials (3rd section, above Sponsors) */}
       
       

        {/* <CountdownSlider2026Animated /> */}
       
       

       
        {/* <CountdownSlider2025/> */}
        {/* Compare A: minimal white strip */}
        {/* <CountdownSlider2026 /> */}
        {/* Compare B: animated hero-theme strip */}
       
        
        {/* <EventSchedule2026 /> */}
        {/* <KeynoteSpeaker2026 />  */}
        {/* <KeynoteAmaBanner2026 /> */}
        {/* <DiscussionPanel2026 /> */}
        {/* <FocusSession2026 /> */}
       
        
       
        {/* <EventHostSection /> */}
        
        {/* <StaticHero />
        <ScrollRevealVideo />  */}
        {/* <DynamicSlider/> */}
        {/* <WinnerBanner /> */}
        {/* <HeroImageSlider2025/> */}
        

        <div className="cs-height_0 cs-height_lg_0" />
        {/* <SponsorsSlider2025 /> */}

        {/* <div className="cs-height_20 cs-height_lg_20" /> */}
       
       
        {/* <Gallery2026 />

        <VideoGallerySection
          subtitle="BFA26 • CELEBRATING 26 OUTSTANDING WINNERS"
          heading="Recognised. Celebrated. Remembered."
          secondaryLink="/video-gallery-2026"
          secondaryLabel="Watch All Videos"
          videos={[
            {
              id: "jXwyVPmdhAk",
              title: "Celebrating 26 Outstanding Winners",
            },
          ]}
        /> */}
        
        <div className="cs-height_60 cs-height_lg_45" />
        <TestimonialCommon />
        <div className="cs-height_60 cs-height_lg_45" />
        <GlobalConnectivitySection />
       




        {/* <div className="container">
          <SponsorsSlider />
        </div> */}
        {/* 
 <section
      style={{
        width: "100%",
        padding: "20px 20px",
        backgroundColor: "#fff",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "36px",
          fontWeight: "700",
          marginBottom: "40px",
          color: "#222",
        }}
      >
        Key Notes
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {keynoteData.map((speaker) => (
          <div
            key={speaker.id}
            style={{
              background: "#fff",
              borderRadius: "16px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
              overflow: "hidden",
              transition: "transform 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <img
              src={speaker.img}
              alt={speaker.name}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "20px" }}>
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  marginBottom: "8px",
                  color: "#ff2e63",
                }}
              >
                {speaker.name}
              </h3>
              <p
                style={{
                  fontSize: "15px",
                  lineHeight: "1.6",
                  color: "#555",
                }}
              >
                {speaker.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section> */}
        <ErrorBoundary>
          {/* <GallerySection /> */}
         
        </ErrorBoundary>
        {/* Keynote Speakers Section 2026 */}
         

        {/* Discussion Pannel Section  */}

        {/* Jury 2026 Section */}
        {/* <section
          id="judges-section"
          className="py-16 bg-zinc-50"
        >
          <div className="container">
            <JudgesSection2026 />
          </div>
        </section> */}
        
       
        {/* <DiscussionPannelSection /> */}

        
        
      {/* <GallarySection2025 /> */}
        {/* End Hero Seciton */}

        {/* <div className="cs-height_60 cs-height_lg_45" /> */}

        {/* Get Support — 2027 theme: no photo, gold badge, navy type, same call and email buttons */}
        <section className="bfa-royal-2027 bfa-goudy bfa-support-2027">
          <style>{`
            .bfa-support-2027 {
              background:
                radial-gradient(70% 80% at 50% 0%, rgba(224, 180, 90, 0.22), transparent 62%),
                linear-gradient(180deg, var(--bfa-gold-pale, #fffceb) 0%, #ffffff 72%);
              border-top: 1px solid rgba(var(--bfa-gold-mid-rgb, 224, 180, 90), 0.45);
              border-bottom: 1px solid rgba(var(--bfa-gold-mid-rgb, 224, 180, 90), 0.35);
              padding: 88px 0 80px;
            }
            .bfa-support-2027__inner {
              max-width: 860px;
              margin: 0 auto;
              text-align: center;
            }
            .bfa-royal-2027.bfa-goudy.bfa-support-2027 .bfa-support-2027__badge {
              display: inline-flex;
              align-items: center;
              gap: 12px;
              margin: 0 0 18px;
              padding: 0;
              font-family: "Manrope", "Segoe UI", sans-serif !important;
              font-size: 12px !important;
              font-weight: 700 !important;
              letter-spacing: 0.22em !important;
              line-height: 1.2 !important;
              text-transform: uppercase !important;
              color: var(--bfa-gold-deep, #9a6929) !important;
            }
            .bfa-support-2027__badge::before,
            .bfa-support-2027__badge::after {
              content: "";
              width: 28px;
              height: 2px;
              flex-shrink: 0;
              background: var(--bfa-gold-mid, #e0b45a);
            }
            .bfa-royal-2027.bfa-goudy.bfa-support-2027 .bfa-support-2027__title {
              margin: 0 0 18px;
              color: var(--bfa-navy, #0e103d) !important;
              font-size: clamp(2.4rem, 4.2vw, 3.5rem) !important;
              line-height: 1.15 !important;
            }
            .bfa-royal-2027.bfa-goudy.bfa-support-2027 .bfa-support-2027__copy p {
              max-width: 720px;
              margin: 0 auto 14px;
              color: rgba(var(--bfa-navy-rgb, 14, 16, 61), 0.78) !important;
            }
            .bfa-support-2027__btns {
              display: flex;
              flex-wrap: wrap;
              justify-content: center;
              gap: 16px;
              margin-top: 28px;
            }
            .bfa-support-2027 .btn-pro-1,
            .bfa-support-2027 .btn-pro-2,
            .bfa-support-2027 .btn-pro-1 .cs-btn_subtext,
            .bfa-support-2027 .btn-pro-1 .cs-btn_text,
            .bfa-support-2027 .btn-pro-2 .cs-btn_subtext,
            .bfa-support-2027 .btn-pro-2 .cs-btn_text {
              font-family: "Manrope", "Segoe UI", sans-serif !important;
              color: var(--bfa-navy-deep, #090a11) !important;
              text-transform: none !important;
              letter-spacing: normal !important;
            }
            .bfa-support-2027 .cs-btn.cs-style4 {
              border: none !important;
              border-radius: 14px !important;
              padding: 14px 22px !important;
              box-shadow: 0 8px 18px rgba(154, 105, 41, 0.35) !important;
              text-decoration: none !important;
            }
            .bfa-support-2027 .cs-btn.cs-style4::after {
              display: none !important;
            }
            .bfa-support-2027 .btn-pro-1 {
              background: linear-gradient(135deg, #faf5a9 0%, #e0b45a 46%, #9a6929 100%) !important;
            }
            .bfa-support-2027 .btn-pro-1:hover {
              background: linear-gradient(135deg, #fffceb 0%, #faf5a9 40%, #c9953a 100%) !important;
              box-shadow: 0 12px 26px rgba(154, 105, 41, 0.4), 0 0 18px rgba(250, 245, 169, 0.35) !important;
              transform: translateY(-3px);
            }
            .bfa-support-2027 .btn-pro-2 {
              background: linear-gradient(135deg, #9a6929 0%, #e0b45a 52%, #faf5a9 100%) !important;
            }
            .bfa-support-2027 .btn-pro-2:hover {
              background: linear-gradient(135deg, #c9953a 0%, #faf5a9 55%, #fffceb 100%) !important;
              box-shadow: 0 12px 26px rgba(154, 105, 41, 0.4), 0 0 18px rgba(250, 245, 169, 0.3) !important;
              transform: translateY(-3px);
            }
            .bfa-support-2027 .cs-btn_icon {
              color: var(--bfa-navy-deep, #090a11) !important;
              font-size: 22px !important;
              margin-right: 12px !important;
            }
            .bfa-support-2027 .cs-btn_right {
              display: flex;
              flex-direction: column;
              align-items: flex-start;
              text-align: left;
            }
            .bfa-support-2027 .cs-btn_subtext {
              font-size: 12px !important;
              font-weight: 600 !important;
              margin-bottom: 2px !important;
              opacity: 0.72;
            }
            .bfa-support-2027 .cs-btn_text {
              font-size: 15px !important;
              font-weight: 700 !important;
              line-height: 1.2 !important;
            }
            @media (max-width: 767px) {
              .bfa-support-2027 {
                padding: 64px 0 56px;
              }
              .bfa-support-2027 .cs-btn.cs-style4 {
                width: 100%;
                justify-content: center;
              }
            }
          `}</style>
          <div className="container">
            <div className="bfa-support-2027__inner">
              <p className="bfa-support-2027__badge">We&apos;re here to help</p>
              <h2 className="bfa-support-2027__title">Get Support</h2>
              <div className="bfa-support-2027__copy">
                <p>
                  At the Brit Fintech Awards, we are dedicated to ensuring a
                  smooth and enjoyable experience for all our participants,
                  sponsors, and attendees. If you have any questions, need
                  assistance, or require further information, our team is here
                  to help!
                </p>
                <p>
                  Whether you need support with nominations, event details, or
                  any other inquiries, please don&apos;t hesitate to reach out.
                  Our dedicated team is available to provide prompt and
                  comprehensive assistance.
                </p>
              </div>
              <div className="bfa-support-2027__btns">
                <a href="tel:+442038283277" className="cs-btn cs-style4 btn-pro-1">
                  <span className="cs-btn_icon">
                    <i className="fas fa-phone-alt" />
                  </span>
                  <span className="cs-btn_right">
                    <span className="cs-btn_subtext">Call Us at</span>
                    <span className="cs-btn_text">+44 20 3828 3277</span>
                  </span>
                </a>
                <a
                  href="mailto:kudos@britfintechawards.com"
                  className="cs-btn cs-style4 btn-pro-2"
                >
                  <span className="cs-btn_icon">
                    <i className="fas fa-envelope" />
                  </span>
                  <span className="cs-btn_right">
                    <span className="cs-btn_subtext">Email Us</span>
                    <span className="cs-btn_text" style={{ textTransform: "lowercase" }}>
                      kudos@britfintechawards.com
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div
          className="cs-flying_img_wrap cs-style7 cs-parallax"
          style={{ display: "none" }}
        >
          <div className="cs-height_50 cs-height_lg_50" />
          <img
            src="../assets/img/event-conference/flying-img5.png"
            alt="Flying image"
            className="cs-flying_img cs-posiiton1 cs-to_up"
            loading="lazy"
          />
          <img
            src="../assets/img/event-conference/flying-img6.png"
            alt="Flying image"
            className="cs-flying_img cs-posiiton2 cs-to_up"
            loading="lazy"
          />

          <div
            className="container wow fadeInDown"
            data-wow-duration="1s"
            data-wow-delay="0.2s"
          >
            <div className="cs-section_heading cs-style2 text-center cs-size2 text-uppercase">
              <h2 className="cs-section_title cs-extra_bold">Who’s Speaking</h2>
              <div className="cs-height_5 cs-height_lg_5" />
            </div>
            <div className="cs-height_75 cs-height_lg_55" />
          </div>
          <div
            className="container wow fadeIn"
            data-wow-duration="1s"
            data-wow-delay="0.3s"
          >
            <div className="row justify-content-center">
              <div className="col-lg-4">
                <div className="cs-team_member cs-style8 text-center cs-white_bg">
                  <div className="cs-team_member_in cs-accent_5_bg cs-accent_5_bg_2_hover cs-transition_3 cs-accent_border cs-accent_border_2_hover">
                    <div className="cs-member_image position-relative">
                      <img
                        src="../assets/img/event-conference/team1.jpg"
                        alt="Member"
                        className="cs-accent_border cs-transition_3"
                        loading="lazy"
                      />
                    </div>
                    <div className="cs-member_info">
                      <h2 className="cs-member_name cs-semi_bold text-uppercase">
                        FCA SPEAKERS
                      </h2>
                      <p className="mb-0 pb-0">( Awaiting Confirmation )</p>
                      <div className="cs-member_designation cs-primary_color"></div>
                    </div>
                  </div>
                </div>
                <div className="cs-height_30 cs-height_lg_30" />
              </div>
              <div className="col-lg-4">
                <div className="cs-team_member cs-style8 text-center cs-white_bg">
                  <div className="cs-team_member_in cs-accent_5_bg cs-accent_5_bg_2_hover cs-transition_3 cs-accent_border cs-accent_border_2_hover">
                    <div className="cs-member_image position-relative">
                      <img
                        src="../assets/img/event-conference/team2.jpg"
                        alt="Member"
                        className="cs-accent_border cs-transition_3"
                        loading="lazy"
                      />
                    </div>
                    <div className="cs-member_info">
                      <h2 className="cs-member_name cs-semi_bold text-uppercase">
                        HMRC SPEAKERS
                      </h2>
                      <p></p>
                      <div className="cs-member_designation cs-primary_color"></div>
                    </div>
                  </div>
                </div>
                <div className="cs-height_30 cs-height_lg_30" />
              </div>
              <div className="col-lg-4">
                <div className="cs-team_member cs-style8 text-center cs-white_bg">
                  <div className="cs-team_member_in cs-accent_5_bg cs-accent_5_bg_2_hover cs-transition_3 cs-accent_border cs-accent_border_2_hover">
                    <div className="cs-member_image position-relative">
                      <img
                        src="../assets/img/event-conference/team3.jpg"
                        alt="Member"
                        className="cs-accent_border cs-transition_3"
                        loading="lazy"
                      />
                    </div>
                    <div className="cs-member_info">
                      <h2 className="cs-member_name cs-semi_bold text-uppercase">
                        DISCUSSION PANEL
                      </h2>
                      <p></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="cs-height_50 cs-height_lg_50" />
          </div>
        </div>

        {/* Start Video Popup */}

        <div className="cs-video_popup">
          <div className="cs-video_popup_overlay" />
          <div className="cs-video_popup_content">
            <div className="cs-video_popup_layer" />
            <div className="cs-video_popup_container">
              <div className="cs-video_popup_align">
                <div className="embed-responsive embed-responsive-16by9">
                  {/* <iframe className="embed-responsive-item" src="about:blank" /> */}
                </div>
              </div>
              <div className="cs-video_popup_close" />
            </div>
          </div>
        </div>
      </>
    </div>
  );
};

export default Home;
