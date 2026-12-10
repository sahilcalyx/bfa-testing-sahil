import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const Counter = ({ endValue, duration, isVisible, plus = "" }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setValue(endValue);
      return;
    }

    let start = 0;
    const steps = Math.max(duration, 0.4) * 60;
    const increment = endValue / steps;
    let frame;

    const tick = () => {
      start += increment;
      if (start >= endValue) {
        setValue(endValue);
        return;
      }
      setValue(Math.floor(start));
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [endValue, duration, isVisible]);

  return (
    <StatNumber>
      {value}
      {plus ? <Plus>{plus}</Plus> : null}
    </StatNumber>
  );
};

const AnimatedStatsBeige = ({
  stats,
  eyebrow = "BFA 2026",
  title = "A Look Back at Our Third Edition in Numbers.",
}) => {
  const [visibleIndexes, setVisibleIndexes] = useState([]);
  const statsRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = parseInt(entry.target.dataset.index, 10);
          setVisibleIndexes((prev) =>
            prev.includes(index) ? prev : [...prev, index]
          );
        });
      },
      { threshold: 0.35 }
    );

    statsRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [stats]);

  return (
    <StatsBand aria-label={title || "Event figures"}>
      {eyebrow || title ? (
        <SectionHead>
          {eyebrow ? <SectionKicker>{eyebrow}</SectionKicker> : null}
          {title ? <SectionHeading>{title}</SectionHeading> : null}
        </SectionHead>
      ) : null}
      <StatsRow>
        {stats.map((stat, index) => {
          const shown = visibleIndexes.includes(index);
          return (
            <StatItem
              key={`${stat.title}-${index}`}
              data-index={index}
              ref={(el) => {
                statsRefs.current[index] = el;
              }}
              $isVisible={shown}
              $index={index}
            >
              <StatValue>
                <Counter
                  endValue={stat.endValue}
                  duration={stat.duration}
                  isVisible={shown}
                  plus={stat.plus}
                />
              </StatValue>
              <StatRule aria-hidden="true" />
              <StatTitle>{stat.title}</StatTitle>
            </StatItem>
          );
        })}
      </StatsRow>
    </StatsBand>
  );
};

const StatsBand = styled.section`
  position: relative;
  background:
    radial-gradient(
      58% 90% at 50% 42%,
      rgba(var(--bfa-gold-mid-rgb, 224, 180, 90), 0.22),
      transparent 70%
    ),
    linear-gradient(
      180deg,
      #ffffff 0%,
      var(--bfa-gold-pale, #fffceb) 46%,
      #f3ead6 100%
    );
  color: var(--bfa-navy, #0e103d);
  padding: 64px 28px;
  overflow: hidden;

  &::before,
  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(var(--bfa-gold-deep-rgb, 154, 105, 41), 0.12) 8%,
      var(--bfa-gold-warm, #c9953a) 28%,
      var(--bfa-gold-mid, #e0b45a) 50%,
      var(--bfa-gold-warm, #c9953a) 72%,
      rgba(var(--bfa-gold-deep-rgb, 154, 105, 41), 0.12) 92%,
      transparent 100%
    );
  }

  &::before {
    top: 0;
  }

  &::after {
    bottom: 0;
  }

  @media (max-width: 768px) {
    padding: 48px 20px;
  }
`;

const SectionHead = styled.header`
  max-width: 760px;
  margin: 0 auto 44px;
  text-align: center;
`;

const SectionKicker = styled.p`
  margin: 0 0 12px;
  font-family: "Manrope", "Segoe UI", sans-serif !important;
  font-size: 0.78rem;
  font-weight: 700 !important;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--bfa-gold-deep, #9a6929);
`;

const SectionHeading = styled.h2`
  margin: 0;
  font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
  font-weight: 700 !important;
  font-synthesis: weight;
  font-style: normal;
  font-size: clamp(1.85rem, 3.6vw, 2.75rem);
  line-height: 1.18;
  letter-spacing: 0;
  text-transform: none;
  color: var(--bfa-navy, #0e103d);
`;

const StatsRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: stretch;
  max-width: 1080px;
  margin: 0 auto;

  @media (max-width: 700px) {
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
`;

const StatItem = styled.div`
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 8px 36px;
  position: relative;
  opacity: ${(p) => (p.$isVisible ? 1 : 0)};
  transform: translateY(${(p) => (p.$isVisible ? "0" : "18px")});
  transition:
    opacity 0.7s ease ${(p) => p.$index * 0.12}s,
    transform 0.7s ease ${(p) => p.$index * 0.12}s;

  &:not(:last-child)::after {
    content: "";
    position: absolute;
    right: 0;
    top: 14%;
    bottom: 14%;
    width: 1px;
    background: linear-gradient(
      180deg,
      transparent,
      rgba(var(--bfa-gold-deep-rgb, 154, 105, 41), 0.55),
      transparent
    );
  }

  @media (max-width: 700px) {
    width: 100%;
    max-width: 280px;
    padding: 22px 12px;

    &:not(:last-child)::after {
      top: auto;
      right: 18%;
      left: 18%;
      bottom: 0;
      width: auto;
      height: 1px;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(var(--bfa-gold-deep-rgb, 154, 105, 41), 0.55),
        transparent
      );
    }
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    transition: none;
  }
`;

const StatValue = styled.div`
  line-height: 0.9;
`;

const StatNumber = styled.div`
  font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
  font-weight: 700 !important;
  font-synthesis: weight;
  font-style: normal;
  font-size: clamp(3.4rem, 6.4vw, 5.75rem);
  letter-spacing: -0.02em;
  line-height: 0.9;
  color: var(--bfa-gold-deep, #9a6929);
  background: linear-gradient(
    180deg,
    var(--bfa-gold-warm, #c9953a) 0%,
    var(--bfa-gold-deep, #9a6929) 46%,
    #6b4516 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Plus = styled.span`
  font-family: "GoudyOldStyle", "Palatino Linotype", "Book Antiqua", serif !important;
  font-weight: 700 !important;
  font-synthesis: weight;
  -webkit-text-fill-color: var(--bfa-gold-deep, #9a6929);
  color: var(--bfa-gold-deep, #9a6929);
  font-size: 0.62em;
  margin-left: 0.04em;
`;

const StatRule = styled.span`
  display: block;
  width: 36px;
  height: 1px;
  margin: 16px auto 14px;
  background: linear-gradient(
    90deg,
    transparent,
    var(--bfa-gold-warm, #c9953a),
    transparent
  );
`;

const StatTitle = styled.div`
  font-family: "Manrope", "Segoe UI", sans-serif !important;
  font-size: 0.78rem;
  font-weight: 700 !important;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(var(--bfa-navy-rgb, 14, 16, 61), 0.62);
  line-height: 1.35;
  transition: color 0.3s ease;

  ${StatItem}:hover & {
    color: var(--bfa-gold-deep, #9a6929);
  }

  @media (max-width: 768px) {
    font-size: 0.72rem;
    letter-spacing: 0.16em;
  }
`;

export default AnimatedStatsBeige;
