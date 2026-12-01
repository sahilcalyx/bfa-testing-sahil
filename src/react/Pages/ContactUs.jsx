import axios from "axios";
import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { Helmet } from "react-helmet";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import DownloadCTASection from "../Components/DownloadCTASection";

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com/profile.php?id=61562935702047",
    icon: "fab fa-facebook-f",
    label: "Facebook",
  },
  {
    href: "https://www.instagram.com/britfintechawards?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
    icon: "fab fa-instagram",
    label: "Instagram",
  },
  {
    href: "https://www.youtube.com/channel/UCgNc-YNzudiVdnGZPh_4gmQ",
    icon: "fab fa-youtube",
    label: "YouTube",
  },
  {
    href: "https://www.linkedin.com/company/britfintechawards/posts/?feedView=all",
    icon: "fab fa-linkedin",
    label: "LinkedIn",
  },
  {
    href: "https://x.com/BritFintech",
    icon: "fab fa-twitter",
    label: "X",
  },
];

const CONTACT_CARDS = [
  {
    label: "Phone",
    value: "+44 20 3828 3277",
    href: "tel:+442038283277",
    icon: "fas fa-phone-alt",
  },
  {
    label: "General & Support",
    value: "kudos@britfintechawards.com",
    href: "mailto:kudos@britfintechawards.com",
    icon: "far fa-address-book",
  },
  {
    label: "Press & Marketing",
    value: "marketing@britfintechawards.com",
    href: "mailto:marketing@britfintechawards.com",
    icon: "far fa-envelope",
  },
];

const INQUIRY_OPTIONS = [
  {
    value: "general",
    kicker: "Support desk",
    title: "General support",
    hint: "Events, tickets, and questions",
    email: "kudos@britfintechawards.com",
    icon: "far fa-address-book",
  },
  {
    value: "marketing",
    kicker: "Media desk",
    title: "Press & marketing",
    hint: "Interviews, coverage, and partnerships",
    email: "marketing@britfintechawards.com",
    icon: "far fa-envelope",
  },
];

const fieldClass = (hasError) =>
  [
    "box-border h-12 w-full min-w-0 rounded-lg bg-white px-4 text-[15px] font-medium leading-none text-bfa-navy",
    "placeholder:text-bfa-navy/40 outline-none transition",
    "shadow-[inset_0_0_0_1px_#d5d3df]",
    "hover:shadow-[inset_0_0_0_1px_#9a6929]",
    "focus:shadow-[inset_0_0_0_2px_#0e103d]",
    hasError ? "bg-red-50 shadow-[inset_0_0_0_2px_#c8102e]" : "",
  ].join(" ");

const selectClass = (hasError) =>
  [
    fieldClass(hasError),
    "appearance-none bg-[length:12px_8px] bg-[right_14px_center] bg-no-repeat pr-10",
  ].join(" ");

const SELECT_CHEVRON = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' viewBox='0 0 12 8'%3E%3Cpath stroke='%230e103d' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.6' d='M1.5 1.75 6 6.25l4.5-4.5'/%3E%3C/svg%3E\")",
};

const ContactUs = () => {
  const [captchaToken, setCaptchaToken] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
    inquiryType: "general",
    reCaptcha: "",
  });
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [agreePrivacyPolicy, setAgreePrivacyPolicy] = useState(false);

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
  };

  const setInquiryType = (value) => {
    setFormData((prev) => ({ ...prev, inquiryType: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.inquiryType;
      return next;
    });
  };

  const handleTitleChange = (e) => {
    const { value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      title: value,
    }));

    if (value) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        title: "",
      }));
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData({
      ...formData,
      [id]: value,
    });

    const updatedErrors = { ...errors };

    switch (id) {
      case "firstName":
        if (!value.trim()) {
          updatedErrors.firstName = "First Name is required";
        } else if (/[^a-zA-Z\s]/.test(value)) {
          updatedErrors.firstName =
            "Numbers and special characters are not allowed in First Name";
        } else {
          delete updatedErrors.firstName;
        }
        break;
      case "lastName":
        if (!value.trim()) {
          updatedErrors.lastName = "Last Name is required";
        } else if (/[^a-zA-Z\s]/.test(value)) {
          updatedErrors.lastName =
            "Numbers and special characters are not allowed in Last Name";
        } else {
          delete updatedErrors.lastName;
        }
        break;
      case "email": {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value) || value.includes(" ")) {
          updatedErrors.email = "Invalid email address";
        } else {
          delete updatedErrors.email;
        }
        break;
      }
      case "phone":
      case "mobile": {
        let numericValue = value;
        if (numericValue.startsWith("+")) {
          numericValue = "+" + numericValue.slice(1).replace(/\D/g, "");
        } else {
          numericValue = numericValue.replace(/\D/g, "");
        }

        setFormData((prevFormData) => ({
          ...prevFormData,
          phone: numericValue,
        }));

        if (
          numericValue.startsWith("+")
            ? numericValue.length < 15
            : numericValue.length < 10
        ) {
          updatedErrors.phone =
            "Mobile Number should be Min 10 digits and max 15 digits";
        } else {
          delete updatedErrors.phone;
        }
        break;
      }
      case "inquiryType":
        if (!value) {
          updatedErrors.inquiryType = "Please select an enquiry type";
        } else {
          delete updatedErrors.inquiryType;
        }
        break;
      default:
        break;
    }

    setErrors(updatedErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First Name is required";
    } else if (/[^a-zA-Z\s]/.test(formData.firstName)) {
      newErrors.firstName = "Numbers are not allowed in First Name";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last Name is required";
    } else if (/[^a-zA-Z\s]/.test(formData.lastName)) {
      newErrors.lastName = "Numbers are not allowed in Last Name";
    }

    if (!formData.phone?.trim()) {
      newErrors.phone = "Mobile is required";
    } else if (!/^\+?[0-9]{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Mobile is invalid";
    }
    if (!formData.title) {
      newErrors.title = "Please select a title";
    }
    if (!formData.inquiryType) {
      newErrors.inquiryType = "Please select an enquiry type";
    }

    if (!agreePrivacyPolicy) {
      Swal.fire({
        title: "Error!",
        text: "Please accept the terms and conditions.",
        icon: "error",
        confirmButtonText: "Close",
      });
      newErrors.agreePrivacyPolicy = "Please accept the terms and conditions.";
    }
    setErrors(errors);
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const isMarketing = formData.inquiryType === "marketing";
      const apiEndpoint = isMarketing
        ? "/api/contact/marketing"
        : "/api/contact";
      const finalFormData = {
        ...formData,
        phone: formData.phone,
        reCaptcha: captchaToken,
      };
      axios
        .post(apiEndpoint, finalFormData)
        .then((response) => {
          if (response.data.response === false) {
            console.error("Error:", response.data.data);

            setErrorMessage(response.data.data);

            Swal.fire({
              title: "Error!",
              text: response.data.data,
              icon: "error",
              confirmButtonText: "Close",
            });
          } else {
            setAgreePrivacyPolicy(false);
            setShowModal(true);
            setCaptchaToken("");
            if (window.grecaptcha) {
              window.grecaptcha.reset();
            }
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error submitting the form:", error);
          const errorMessage =
            error.response?.data?.data ||
            "An error occurred during form submission. Please try again.";
          Swal.fire({
            title: "Error!",
            text: errorMessage,
            icon: "error",
            confirmButtonText: "Close",
          });
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      title: "",
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      message: "",
      inquiryType: "general",
    });
  };

  const handleCheckboxChange = (e) => {
    setAgreePrivacyPolicy(e.target.checked);
    if (e.target.checked) {
      setErrors((prevErrors) => {
        const next = { ...prevErrors };
        delete next.privacyPolicy;
        delete next.agreePrivacyPolicy;
        return next;
      });
    }
  };

  return (
    <div className="bfa-royal-2027 bfa-goudy font-manrope bg-white">
      <Helmet>
        <title>Brit Fintech Awards Inquiry | Fintech Award UK</title>
        <meta
          name="description"
          content="Get in touch with the Fintech Awards UK 2024 team for inquiries, support, or more information. We’re here to assist with all your questions about the awards."
        />
        <meta
          name="keywords"
          content="Brit Fintech Awards, Contact Us, Contact Information, Inquiry, Partnership Opportunities"
        />
        <meta name="author" content="Brit Fintech Awards" />
        <meta
          property="og:title"
          content="Brit Fintech Awards Inquiry | Fintech Award UK"
        />
        <meta
          property="og:description"
          content="Get in touch with the Fintech Awards UK 2024 team for inquiries, support, or more information. We’re here to assist with all your questions about the awards."
        />
        <meta
          property="og:image"
          content="https://britfintechawards.com/assets/img/contact-us.png"
        />
      </Helmet>

      {/* Original hero banner */}
      <div className="cs-height_90 cs-height_lg_80" />
      <div
        className="cs-hero cs-style12 cs-type1 cs-center text-center cs-parallax cs-hobble"
        style={{
          backgroundImage: 'url("../assets/img/event-conference/hero-img.jpg")',
        }}
      >
        <div className="cs-hero_pattern cs-hover_layer3" style={{}}>
          <div className="cs-hero_pattern_in cs-bg_parallax" />
        </div>
        <div
          className="container wow fadeInDown"
          data-wow-duration="1s"
          data-wow-delay="0.2s"
          style={{
            visibility: "visible",
            animationDuration: "1s",
            animationDelay: "0.2s",
            animationName: "fadeInDown",
          }}
        >
          <div className="cs-hero_text text-left">
            <h1
              className="cs-hero_title cs-extra_bold cs-white pb-3 mb-0"
              style={{ marginTop: "40px !important" }}
            >
              Contact Us
            </h1>
            <p className="pb-0 mb-0 text-left text-white">
              Let's Connect: Reach Out Today!
            </p>
            <div className="cs-height_10 cs-height_lg_0" />
          </div>
        </div>
        <div
          className="cs-hero_img cs-bg"
          data-src="../assets/img/creative-agency/hero-img.jpg"
          style={{
            backgroundImage:
              'url("../assets/img/creative-agency/hero-img.jpg")',
          }}
        >
          <div className="cs-hero_img_circle" />
        </div>
      </div>

      {/* Contact section below banner */}
      <section id="contact" className="bg-[#f4f3f8] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid w-full max-w-6xl items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(280px,0.88fr)_minmax(0,1.4fr)] lg:gap-8 lg:px-8">
          {/* Quick contact */}
          <aside className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#070814] via-[#0e103d] to-[#24306a] p-7 text-white sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 top-0 h-48 w-48 rounded-full bg-bfa-goldMid/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-[#3d4a8a]/40 blur-3xl"
            />

            <div className="relative z-[1] flex h-full flex-col">
              <h2 className="font-goudy text-2xl text-white">Talk to us</h2>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white/70">
                Prefer not to use the form? Email or call — we reply within 1–2
                business days.
              </p>

              <div className="mt-8 space-y-6">
                {CONTACT_CARDS.map((card) => (
                  <a
                    key={card.label}
                    href={card.href}
                    className="flex items-start gap-3.5 text-white no-underline transition hover:text-bfa-goldLight"
                  >
                    <i
                      className={`${card.icon} mt-1 w-4 shrink-0 text-center text-bfa-goldLight`}
                      aria-hidden
                    />
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-wide text-bfa-goldLight">
                        {card.label}
                      </span>
                      <span className="mt-1 block break-all text-[15px] font-semibold leading-snug text-white">
                        {card.value}
                      </span>
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-bfa-goldMid">
                  Follow us
                </p>
                <div className="flex items-center justify-between">
                  {SOCIAL_LINKS.map((item) => (
                    <NavLink
                      key={item.label}
                      to={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center text-bfa-goldLight no-underline transition hover:text-white"
                    >
                      <i
                        className={`${item.icon} w-4 text-center text-[16px] leading-none`}
                        aria-hidden
                      />
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Easy form */}
          <div className="rounded-2xl bg-white p-6 shadow-[0_16px_40px_rgba(14,16,61,0.08)] sm:p-8 lg:p-9">
            <h2 className="font-goudy text-2xl text-bfa-navy sm:text-3xl">
              Send a message
            </h2>
            <p className="mt-1 text-sm font-medium text-bfa-navy/55">
              All fields are required. Takes about a minute.
            </p>

            <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
              <fieldset>
                <legend className="mb-3 text-sm font-semibold text-bfa-navy">
                  Who should we send this to?
                </legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {INQUIRY_OPTIONS.map((option) => {
                    const selected = formData.inquiryType === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`relative flex min-h-[168px] cursor-pointer flex-col overflow-hidden rounded-xl p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bfa-goldMid has-[:focus-visible]:ring-offset-2 ${
                          selected
                            ? "bg-gradient-to-br from-[#070814] via-[#0e103d] to-[#24306a] shadow-[0_12px_28px_rgba(14,16,61,0.28)]"
                            : "bg-[#f7f6fb] ring-1 ring-[#e4e2ec] hover:ring-bfa-goldMid"
                        }`}
                      >
                        <span
                          aria-hidden
                          className={`absolute inset-x-0 top-0 h-0.5 ${
                            selected ? "bg-gradient-to-r from-bfa-goldDeep via-bfa-goldLight to-bfa-goldMid" : "bg-transparent"
                          }`}
                        />
                        <input
                          type="radio"
                          name="inquiryType"
                          className="sr-only"
                          checked={selected}
                          onChange={() => setInquiryType(option.value)}
                        />
                        <span className="flex items-start justify-between gap-3">
                          <span className="min-w-0">
                            <span
                              className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${
                                selected ? "text-bfa-goldMid" : "text-bfa-goldDeep"
                              }`}
                            >
                              <i
                                className={`${option.icon} mr-1.5 text-[11px]`}
                                aria-hidden
                              />
                              {option.kicker}
                            </span>
                            <span
                              className={`mt-1.5 block text-[15px] font-bold leading-snug ${
                                selected ? "text-white" : "text-bfa-navy"
                              }`}
                            >
                              {option.title}
                            </span>
                          </span>
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              selected
                                ? "bg-bfa-goldLight text-[#0e103d]"
                                : "border border-[#c8c5d4] bg-white"
                            }`}
                            aria-hidden
                          >
                            {selected && (
                              <i className="fas fa-check text-[10px] leading-none" />
                            )}
                          </span>
                        </span>
                        <span
                          className={`mt-1 text-xs leading-relaxed ${
                            selected ? "text-white/60" : "text-bfa-navy/50"
                          }`}
                        >
                          {option.hint}
                        </span>
                        <span
                          className={`mt-auto border-t pt-3 ${
                            selected ? "border-white/15" : "border-[#e4e2ec]"
                          }`}
                        >
                          <span
                            className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
                              selected ? "text-white/45" : "text-bfa-navy/40"
                            }`}
                          >
                            Sends to
                          </span>
                          <span
                            className={`mt-1 block break-all text-[13px] font-semibold leading-snug ${
                              selected ? "text-bfa-goldLight" : "text-bfa-goldDeep"
                            }`}
                          >
                            {option.email}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.inquiryType && (
                  <p className="mt-2 text-sm font-medium text-bfa-red">
                    {errors.inquiryType}
                  </p>
                )}
              </fieldset>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="firstName"
                    className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                  >
                    First name
                  </label>
                  <div className="flex gap-2">
                    <select
                      id="title"
                      aria-label="Title"
                      className={`${selectClass(!!errors.title)} w-[108px] shrink-0`}
                      style={SELECT_CHEVRON}
                      onChange={handleTitleChange}
                      value={formData.title}
                    >
                      <option value="">Title</option>
                      <option value="Mr">Mr</option>
                      <option value="Mrs">Mrs</option>
                      <option value="Miss">Miss</option>
                      <option value="Ms">Ms</option>
                      <option value="Other">Other</option>
                    </select>
                    <input
                      type="text"
                      id="firstName"
                      autoComplete="given-name"
                      className={`${fieldClass(!!errors.firstName)} min-w-0 flex-1`}
                      placeholder="First name"
                      onChange={handleChange}
                      value={formData.firstName}
                      maxLength={130}
                    />
                  </div>
                  {(errors.title || errors.firstName) && (
                    <p className="mt-1 text-sm font-medium text-bfa-red">
                      {errors.title || errors.firstName}
                    </p>
                  )}
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="lastName"
                    className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                  >
                    Last name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    autoComplete="family-name"
                    className={fieldClass(!!errors.lastName)}
                    placeholder="Last name"
                    onChange={handleChange}
                    maxLength={130}
                    value={formData.lastName}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-sm font-medium text-bfa-red">
                      {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                  >
                    Mobile
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    className={fieldClass(!!errors.phone)}
                    placeholder="+44 20 3828 3277"
                    maxLength={15}
                    onChange={handleChange}
                    value={formData.phone}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm font-medium text-bfa-red">
                      {errors.phone}
                    </p>
                  )}
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="email"
                    className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    autoComplete="email"
                    className={fieldClass(!!errors.email)}
                    placeholder="name@company.com"
                    maxLength={130}
                    onChange={handleChange}
                    value={formData.email}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm font-medium text-bfa-red">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-semibold text-bfa-navy"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className={`${fieldClass(!!errors.message)} h-auto min-h-[132px] py-3 leading-relaxed resize-y`}
                  placeholder="Tell us how we can help"
                  onChange={handleChange}
                  value={formData.message}
                />
                {errors.message && (
                  <p className="mt-1 text-sm font-medium text-bfa-red">
                    {errors.message}
                  </p>
                )}
              </div>

              <div>
                <ReCAPTCHA
                  sitekey="6LdxNigqAAAAAJ6jU9uuhEtrAw-s8J_qnsGCVvj5"
                  onChange={handleCaptchaChange}
                />
                {errors.captcha && (
                  <p className="mt-1 text-sm font-medium text-bfa-red">
                    {errors.captcha}
                  </p>
                )}
              </div>

              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  id="privacyPolicy"
                  checked={agreePrivacyPolicy}
                  onChange={handleCheckboxChange}
                  className="mt-1 h-4 w-4 shrink-0 accent-bfa-navy"
                />
                <span className="text-sm font-medium leading-relaxed text-bfa-navy/70">
                  I have read and agreed to the{" "}
                  <a
                    href="/terms-and-conditions"
                    className="font-semibold text-bfa-goldDeep underline underline-offset-2 hover:text-bfa-navy"
                  >
                    Terms and Conditions
                  </a>
                </span>
              </label>
              {errors.agreePrivacyPolicy && (
                <p className="text-sm font-medium text-bfa-red">
                  {errors.agreePrivacyPolicy}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-lg bg-gradient-to-r from-[#090a11] via-[#0e103d] to-[#24306a] text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:from-[#0e103d] hover:via-[#1a275c] hover:to-[#0e103d] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[200px] sm:px-12"
              >
                {loading ? "Sending..." : "Send message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <DownloadCTASection />

      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-bfa-navy/30 px-4">
          <div
            className="w-full max-w-sm bg-white p-8 text-center shadow-xl"
            role="dialog"
            aria-labelledby="contact-success-title"
            aria-modal="true"
          >
            <img
              src="../assets/img/success.gif"
              alt=""
              className="mx-auto mb-4 block max-w-[180px]"
            />
            <h4
              id="contact-success-title"
              className="font-goudy text-xl text-bfa-navy"
            >
              Thank you for contacting us!
            </h4>
            <p className="mt-2 text-sm font-medium text-bfa-navy/60">
              We will get back to you shortly.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-6 bg-bfa-navy px-7 py-2.5 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-bfa-navyDeep"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactUs;
