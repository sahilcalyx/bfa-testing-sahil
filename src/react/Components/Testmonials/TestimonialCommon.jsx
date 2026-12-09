import React, { useState } from "react";
import TestimonialSlider2025 from "./TestimonialSlider2025";
import TestimonialSlider2026 from "./TestimonialSlider2026";
import Testimonial from "./TestimonialSlider";
import "./testimonials.css";

const YEARS = ["2026", "2025", "2024"];

const TestimonialCommon = () => {
  const [activeTab, setActiveTab] = useState("2026");

  return (
    <section className="bfa-testimonials">
      <div className="container">
        <div className="bfa-t-head">
          <h2>Testimonials</h2>
          <div className="bfa-t-rule" />
          <div className="bfa-t-years" role="tablist" aria-label="Testimonial year">
            {YEARS.map((year) => (
              <button
                key={year}
                type="button"
                role="tab"
                aria-selected={activeTab === year}
                className={activeTab === year ? "is-active" : undefined}
                onClick={() => setActiveTab(year)}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        <div>
          {activeTab === "2026" && <TestimonialSlider2026 />}
          {activeTab === "2025" && <TestimonialSlider2025 />}
          {activeTab === "2024" && <Testimonial />}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCommon;
