const SOURCE = {
  linkedin: { icon: "fab fa-linkedin-in", label: "LinkedIn", color: "#0A66C2" },
  instagram: { icon: "fab fa-instagram", label: "Instagram", color: "#E1306C" },
};

export const TestimonialSlide = ({
  image,
  logoBg,
  initials,
  name,
  designation,
  source,
  link,
  children,
  canExpand,
  expanded,
  onToggle,
}) => {
  const social = SOURCE[source];

  return (
    <article className="bfa-t-card">
      <span className="bfa-t-mark" aria-hidden="true">
        <i className="fas fa-quote-right" />
      </span>
      <div className="bfa-t-person">
        <div
          className={`bfa-t-logo${image ? "" : " is-initials"}`}
          style={
            image && logoBg
              ? { background: logoBg, borderColor: logoBg }
              : undefined
          }
        >
          {image ? (
            <img src={image} alt="" />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        <div className="bfa-t-meta">
          <h3>{name}</h3>
          {designation ? <p>{designation}</p> : null}
          {social && link ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: social.color }}
              aria-label={`View ${name}'s post on ${social.label}`}
              title={social.label}
            >
              <i className={social.icon} />
            </a>
          ) : null}
        </div>
      </div>
      <div className="bfa-t-quote">{children}</div>
      {canExpand ? (
        <button type="button" className="bfa-t-more" onClick={onToggle}>
          {expanded ? "Read Less" : "Read More"}
        </button>
      ) : null}
    </article>
  );
};

export const TestimonialArrows = ({ onPrev, onNext }) => (
  <div className="bfa-t-arrows">
    <button type="button" aria-label="Previous testimonial" onClick={onPrev}>
      <i className="fas fa-angle-left" />
    </button>
    <button type="button" aria-label="Next testimonial" onClick={onNext}>
      <i className="fas fa-angle-right" />
    </button>
  </div>
);
