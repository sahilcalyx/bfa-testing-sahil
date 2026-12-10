import React from "react";
import { Helmet } from "react-helmet";
import DownloadAppSection from "../Components/DownloadAppSection";
import AboutHeroBanner from "../Components/AboutHeroBanner";

const DownloadApp = () => {
  return (
    <div className="bfa-royal-2027 bfa-goudy font-manrope bfa-download-page">
      <Helmet>
        <title>Download the BFA App | Brit FinTech Awards 2026</title>
        <meta
          name="description"
          content="Download the official Brit FinTech Awards app. Access event schedules, networking tools, live updates, and more — all from your phone."
        />
        <meta
          name="keywords"
          content="BFA App, Brit Fintech Awards App, Download BFA, Event App, FinTech Awards 2026"
        />
        <meta name="author" content="Brit Fintech Awards" />
        <meta
          property="og:title"
          content="Download the BFA App | Brit FinTech Awards 2026"
        />
        <meta
          property="og:description"
          content="Get the official BFA event app for schedules, networking, live updates and more."
        />
      </Helmet>

      {/* HERO SECTION */}
      <div className="cs-height_90 cs-height_lg_80" />
      <AboutHeroBanner
        title="Download the BFA App"
        subtitle="Your companion for the Brit FinTech Awards 2026"
      />

      {/* MAIN CONTENT */}
      <DownloadAppSection />
    </div>
  );
};

export default DownloadApp;
