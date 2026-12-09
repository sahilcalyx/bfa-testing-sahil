import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ATTENDEE_CATEGORIES, ATTENDEE_LOGOS } from "./attendeeLogos";

const ALL_TAB = "All";

const FOREN_FORMERLY_LEATHERBACK_LOGO =
  "/assets/img/attendee-logos/FOREN-formerly-LEATHERBACK.svg";

const withForenLogo = (item) =>
  item.name === "Leatherback" || item.name === "FOREN. formerly Leatherback" || item.foren
    ? {
        ...item,
        name: "FOREN. formerly Leatherback",
        logo: FOREN_FORMERLY_LEATHERBACK_LOGO,
        tall: true,
        foren: true,
      }
    : item;

const MSB_CATEGORY = {
  category: "MSB",
  subtitle: "Money Services Businesses — money transfer, remittance and currency exchange",
};

const TAB_CATEGORIES = [...ATTENDEE_CATEGORIES, MSB_CATEGORY];

/* Companies can appear in several tabs, so each tab lists its logos by name in display order */
const TAB_LOGO_NAMES = {
  MSB: [
    "Baaz Money",
    "Belyfted",
    "Blue Nile",
    "Finest Pay",
    "IFEPay",
    "K Money",
    "Kmbal",
    "Muthoot Global",
    "MyRemit",
    "NEC Money",
    "QF Remit",
    "Red Sea Money Transfer",
    "Super Transfer",
    "Teeparam",
    "Glory & Honour",
    "Mercury Danati",
    "Tigris Pay",
  ],
  Others: ["Complyport", "Kani", "Lumine Solicitors", "University of Bristol"],
  "Payout Companies": ["Chrisborough Group", "Disbuz", "Thunes", "GCC Exchange"],
  "Card Acquirers": ["Axcess Merchant Services", "Ecommpay", "Emerchantpay", "Trust Payments"],
  Payments: ["Orbital", "Sends", "LinkFX", "3ribe", "ECEX Group"],
  "Open Banking": ["Fena", "Volume", "Payceler"],
  "Identity Verification": ["GBG", "Sumsub"],
  Banking: ["Bank of London", "Clear Junction", "PURSE BAAS", "Peratera", "IFX Payments"],
};

const LOGOS_BY_NAME = new Map(ATTENDEE_LOGOS.map((item) => [item.name, item]));

/* On sm+ the tab bar breaks onto a second row starting at this tab */
const SECOND_ROW_START = "Identity Verification";

function LogoCard({ item }) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !item.logo || failed;

  return (
    <div className="flex h-[76px] sm:h-[96px] w-[calc(50%-0.3125rem)] sm:w-[168px] md:w-[172px] shrink-0 items-center justify-center rounded-2xl bg-white px-3 sm:px-4 border border-bfa-goldMid/20 shadow-[0_8px_24px_rgba(14,16,61,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-bfa-goldMid/55 hover:shadow-[0_14px_32px_rgba(154,105,41,0.16)]">
      {showPlaceholder ? (
        <span className="text-[10px] sm:text-[11px] font-manrope font-bold uppercase tracking-wide text-bfa-navy text-center leading-tight">
          {item.name}
        </span>
      ) : (
        <img
          src={item.logo}
          alt={item.name}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`${
            item.tall ? "max-h-[58px] sm:max-h-[78px]" : "max-h-[40px] sm:max-h-[54px]"
          } w-auto max-w-full object-contain`}
        />
      )}
    </div>
  );
}

/**
 * @param {"home" | "page"} variant
 *  - home: homepage section with link to full page
 *  - page: dedicated /who-attends-bfa page (tighter top padding for fixed header)
 */
const WhoAttendsBfaTabsSection = ({ variant = "home" }) => {
  const [activeTab, setActiveTab] = useState(ALL_TAB);
  const isPage = variant === "page";

  const tabs = useMemo(() => [ALL_TAB, ...TAB_CATEGORIES.map((c) => c.category)], []);

  const activeCategory = useMemo(
    () => TAB_CATEGORIES.find((c) => c.category === activeTab) || null,
    [activeTab]
  );

  const visibleItems = useMemo(() => {
    const items =
      activeTab === ALL_TAB
        ? ATTENDEE_LOGOS
        : (TAB_LOGO_NAMES[activeTab] || []).map((name) => LOGOS_BY_NAME.get(name)).filter(Boolean);
    return items.map(withForenLogo);
  }, [activeTab]);

  const subtitle =
    activeTab === ALL_TAB
      ? "Featuring some of the leading names that have been part of the Brit FinTech Awards."
      : activeCategory?.subtitle;

  return (
    <section
      className={`bfa-who-attends-2027 relative overflow-hidden bg-[#f8f6f0] font-manrope ${
        isPage ? "pt-24 pb-16 md:pt-28 md:pb-24" : "py-16 md:py-24"
      }`}
    >
      {/* Beat global Poppins rules so Goudy/Manrope actually apply */}
      <style>{`
        .bfa-who-attends-2027,
        .bfa-who-attends-2027 p,
        .bfa-who-attends-2027 a,
        .bfa-who-attends-2027 button,
        .bfa-who-attends-2027 span,
        .bfa-who-attends-2027 li,
        .bfa-who-attends-2027 label {
          font-family: "Manrope", "Segoe UI", system-ui, sans-serif !important;
        }
        .bfa-who-attends-2027 h2,
        .bfa-who-attends-2027 h3 {
          font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
          font-weight: 700 !important;
          font-synthesis: weight !important;
          font-style: normal !important;
          text-transform: none !important;
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 14% 18%, #e0b45a 0, transparent 30%), radial-gradient(circle at 86% 78%, #0e103d 0, transparent 34%)",
        }}
      />

      <div className="container relative z-10">
        {/* Title block */}
        <div className="mx-auto max-w-3xl text-center mb-10 md:mb-12">
          <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.18em] text-bfa-goldDeep md:text-sm">
            Attendees
          </p>
          <h2 className="m-0 font-goudy text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight text-bfa-navy normal-case">
            Who Attends BFA?
          </h2>

          <p className="mx-auto mt-5 mb-0 max-w-2xl font-manrope text-base sm:text-lg text-bfa-navy/70 font-normal leading-relaxed">
            Every year, BFA brings senior decision-makers from across financial services.
            Explore attendee brands across banking, payments, acquiring, payouts, and more.
          </p>

          {!isPage && (
            <div className="mt-6">
              <Link
                to="/who-attends-bfa"
                className="inline-flex items-center gap-2 font-manrope text-sm font-bold uppercase tracking-[0.14em] text-bfa-goldDeep hover:text-bfa-navy transition-colors duration-200"
              >
                <span>View full page</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>

        <div className="mx-auto max-w-6xl">
          {/* Tabs bar */}
          <div className="mb-6 md:mb-10 grid grid-cols-2 xs:grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <React.Fragment key={tab}>
                  {tab === SECOND_ROW_START && (
                    <span aria-hidden="true" className="hidden sm:block basis-full h-0" />
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-xl px-3 py-2.5 sm:px-4 sm:py-2.5 text-[11px] sm:text-sm font-manrope font-bold tracking-wide transition-all duration-200 whitespace-nowrap border text-center ${
                      isActive
                        ? "bg-gradient-to-br from-bfa-navy via-bfa-navy to-bfa-navyDeep text-bfa-goldLight border-bfa-goldMid/50 shadow-md shadow-bfa-navy/25"
                        : "bg-white text-bfa-navy/70 border-bfa-goldMid/25 hover:border-bfa-goldMid/55 hover:text-bfa-navy"
                    }`}
                  >
                    {tab}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Active panel */}
          <div className="rounded-[24px] sm:rounded-[28px] border border-bfa-goldMid/25 bg-white/80 px-3 py-6 sm:px-8 sm:py-10 md:px-10 shadow-[0_16px_40px_rgba(14,16,61,0.06)]">
            <div className="mb-5 sm:mb-7 text-center">
              <h3 className="m-0 font-goudy text-base sm:text-xl md:text-2xl font-bold tracking-tight text-bfa-navy normal-case">
                {activeTab === ALL_TAB ? "All Categories" : activeTab}
              </h3>
              <p className="mx-auto mt-2 mb-0 max-w-xl font-manrope text-xs sm:text-sm text-bfa-navy/55 font-medium leading-relaxed">
                {subtitle}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4">
              {visibleItems.map((item) => (
                <LogoCard key={item.name} item={item} />
              ))}
            </div>

            {activeTab === ALL_TAB && (
              <p className="mt-5 sm:mt-7 mb-0 text-center font-manrope text-xs sm:text-sm text-bfa-navy/40 font-medium">
                And many more.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoAttendsBfaTabsSection;
