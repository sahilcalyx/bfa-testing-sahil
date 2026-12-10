import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet";
import { NavLink, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
} from "@mui/material";
import ReCAPTCHA from "react-google-recaptcha";
import PrcingTable from "../Components/PrcingTable";
import PricingBFA from "../Components/PricingBFA";
import AboutHeroBanner from "../Components/AboutHeroBanner";
import DownloadCTASection from "../Components/DownloadCTASection";
// Set to false to re-open the sponsorship enquiry form.
const FORM_BLOCKED = true;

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

const SPONSOR_BENEFITS = [
  "Engage directly with fintech leaders through 1-2-1 meetings",
  "Showcase your brand with prime exhibit space",
  "Build relationships via exclusive networking opportunities",
  "Generate high-quality leads through targeted lead-generation channels",
  "Accelerate your brand visibility and industry presence",
  "Position your company as a thought leader in fintech",
];

const Sponsors = () => {
  const [showModal, setShowModal] = useState(false);
  const [showModal2, setShowModal2] = useState(false);
  const [ErrorMessage, setErrorMessage] = useState("");
  const initialItemCount = 5;
  const [loading, setLoading] = useState(false);
  const [visibleItemCount, setVisibleItemCount] = useState(initialItemCount);
  const [visibleItemCount2, setVisibleItemCount2] = useState(initialItemCount);
  const [visibleItemCount3, setVisibleItemCount3] = useState(initialItemCount);
  const [agreePrivacyPolicy, setAgreePrivacyPolicy] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isExpanded2, setIsExpanded2] = useState(false);
  const [isExpanded3, setIsExpanded3] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");

  const location = useLocation();

  useEffect(() => {
    const rawHash = location.hash || window.location.hash;
    const hash = rawHash.replace("#", "");
    if (
      hash !== "next_section" &&
      hash !== "sponsorship-categories" &&
      hash !== "sponsorship-form"
    ) {
      return;
    }

    const scrollToTarget = () => {
      const targetElement = document.getElementById(hash);
      if (targetElement) {
        const y = targetElement.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    };

    scrollToTarget();
    setTimeout(scrollToTarget, 100);
    setTimeout(scrollToTarget, 500);
    setTimeout(scrollToTarget, 1000);
  }, [location.hash]);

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

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
  };
  const items = [
    "Brand Awareness",
    "Logo on signage",
    "Logo on the event website with your service information in 500 words with images.",
    "Logo on the table flyers/table notice",
    "Logo on the event registration page.",
    "Logo on Registration signage.",
    "Sponsor of Fintech of the Year Award",
    "Logo on all videos produced for the event (including Promo, Kick-Off, and Highlight videos).",
    "Logo on the event’s Thank You email",
    "General Session Promo Video (2 min or less).",
    "Opportunity to display the logo on the provided notepad to be used during the event",
    "Recognition as a co-host of the event",
    "Recognition in 6 social media posts and 3 newsletters.",
    "Recognition in the Fintech magazine column of the event.",
    "Inclusion in Marketing campaigns.",
    "Speaking Opportunity on Main Stage giving introductory remarks",
    "1 Exhibit Space",
  ];

  const items2 = [
    "Logo on signage",
    "Logo on the event website with your service information in 500 words with images.",
    "Logo on the table flyers/table notice",
    "Logo on the event registration page.",
    "Logo on e-blast communications",
    "Sponsor of Fintech Innovation Award",
    "General Session Promo Video (1 min or less)",
    "Recognition in 4 social media posts and 2 newsletters.",
    "Recognition in the Fintech magazine column of the event.",
    "1 Exhibit Space",
  ];

  const items3 = [
    "Logo on the event website with your service information in 300 words",
    "Logo branding at the venue, in all marketing of the event",

    "Opportunity to display the logo on the provided notepad and the pen to be used during the event.",
    "Recognition in 2 social media posts and 2 newsletters.",
    "Recognition in the Fintech magazine column of the event.",
    "1 Exhibit Space",
  ];

  const handleToggle = () => {
    setIsExpanded((prevState) => !prevState);
    if (isExpanded) {
      setVisibleItemCount(initialItemCount);
    } else {
      setVisibleItemCount(items.length);
    }
  };
  const handleToggle2 = () => {
    setIsExpanded2((prevState) => !prevState);
    if (isExpanded2) {
      setVisibleItemCount2(initialItemCount);
    } else {
      setVisibleItemCount2(items.length);
    }
  };

  const handleToggle3 = () => {
    setIsExpanded3((prevState) => !prevState);
    if (isExpanded3) {
      setVisibleItemCount3(initialItemCount);
    } else {
      setVisibleItemCount3(items.length);
    }
  };
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNo: "",
    email: "",
    companyName: "",
    role: "",
    sponsorship: "",
    companyInfo: "",
    title: "",
    reCaptcha: "",
  });
  const [errors, setErrors] = useState({});
  const [pricing, setPricing] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;

    // Update the form values
    setFormData({
      ...formData,
      [id]: value,
    });

    // Validate the input as the user types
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
      case "email":
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value) || value.includes(" ")) {
          updatedErrors.email = "Invalid email address";
        } else {
          delete updatedErrors.email;
        }
        break;
      case "companyName":
        if (!value.trim()) {
          updatedErrors.companyName = "Company Name is required";
        } else if (/[^a-zA-Z\s]/.test(value)) {
          updatedErrors.companyName = "Numbers are not allowed in Company Name";
        } else {
          delete updatedErrors.companyName;
        }
        break;
      case "role":
        if (!value.trim()) {
          updatedErrors.role = "Role in Company is required";
        } else if (/[^a-zA-Z\s]/.test(value)) {
          updatedErrors.role = "Numbers are not allowed in Role";
        } else {
          delete updatedErrors.role;
        }
        break;
      case "sponsorship":
        if (!value.trim()) {
          updatedErrors.sponsorship = "Select Sponsorship is required";
        } else {
          delete updatedErrors.sponsorship;
        }
        break;
      case "phoneNo":
        let numericValue = value;
        // Check if the mobile number starts with a "+"
        if (numericValue.startsWith("+")) {
          // Remove all non-numeric characters except "+"
          numericValue = "+" + numericValue.slice(1).replace(/\D/g, "");
        } else {
          // Remove all non-numeric characters
          numericValue = numericValue.replace(/\D/g, "");
        }

        // Update form data with cleaned mobile number
        setFormData((prevFormData) => ({
          ...prevFormData,
          [id]: numericValue,
        }));

        // Check if the mobile number is at least 10 digits (excluding the "+")
        if (
          numericValue.startsWith("+")
            ? numericValue.length < 11
            : numericValue.length < 10
        ) {
          updatedErrors.phoneNo =
            "Mobile Number should be Min 10 digits and max 15 digits";
        } else {
          delete updatedErrors.phoneNo;
        }
        break;
      default:
        break;
    }

    setErrors(updatedErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (FORM_BLOCKED) return;
    setLoading(true); // Set loading to true when the form is submitted

    // Form validation
    const errors = {};

    if (!formData.firstName.trim()) {
      errors.firstName = "First Name is required";
    } else if (/[^a-zA-Z\s]/.test(formData.firstName)) {
      errors.firstName = "Numbers are not allowed in First Name";
    }

    if (!formData.lastName.trim()) {
      errors.lastName = "Last Name is required";
    } else if (/[^a-zA-Z\s]/.test(formData.lastName)) {
      errors.lastName = "Numbers are not allowed in Last Name";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }

    if (!formData.companyName.trim()) {
      errors.companyName = "Company Name is required";
    } else if (/[^a-zA-Z\s]/.test(formData.companyName)) {
      errors.companyName = "Numbers are not allowed in Company Name";
    }

    // if (!captchaToken) {
    //   errors.captcha = "Captcha is required";
    // }

    if (!formData.role.trim()) {
      errors.role = "Role in Company is required";
    } else if (/[^a-zA-Z\s]/.test(formData.role)) {
      errors.role = "Numbers are not allowed in Role";
    }

    if (!formData.sponsorship.trim()) {
      errors.sponsorship = "Select Sponsorship is required";
    }

    if (!agreePrivacyPolicy) {
      Swal.fire({
        title: "Error!",
        text: "Please accept the terms and conditions.",
        icon: "error",
        confirmButtonText: "Close",
      });
      errors.agreePrivacyPolicy = "Please accept the terms and conditions.";
    }
    if (!formData.phoneNo.trim()) {
      errors.phoneNo = "Mobile No is required";
    } else if (!/^\+?[0-9]{10,15}$/.test(formData.phoneNo)) {
      errors.phoneNo = "Mobile No is invalid";
    }
    if (!formData.title) {
      errors.title = "Please select a title";
    }

    setErrors(errors);
    setErrors(errors);
    // If no errors, make API call
    if (Object.keys(errors).length === 0) {
      const finalFormData = {
        ...formData, // Spread the formData fields
        reCaptcha: captchaToken, // Add the captcha token
      };
      try {
        const response = await axios.post(
          "/api/sponsor",
          finalFormData
        );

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
          console.log(response.data);
          // Reset form data
          setFormData({
            title: "",
            firstName: "",
            lastName: "",
            phoneNo: "",
            email: "",
            companyName: "",
            role: "",
            sponsorship: "",
            companyInfo: "",
          });

          setShowModal(true);
          setAgreePrivacyPolicy(false);
          setCaptchaToken(""); // Reset captcha token
          if (window.grecaptcha) {
            window.grecaptcha.reset();
          }
        }
      } catch (error) {
        console.error("Sponsor form submission error:", error);
        const errorMessage = error.response?.data?.data || "An error occurred while saving your data. Please try again later.";
        Swal.fire({
          title: "Error!",
          text: errorMessage,
          icon: "error",
          confirmButtonText: "Close",
        });
      }
    }

    setLoading(false); // Set loading to false after form submission is handled
  };

  const handleCheckboxChange = (e) => {
    setAgreePrivacyPolicy(e.target.checked);
    if (e.target.checked) {
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors };
        delete newErrors.privacyPolicy;
        return newErrors;
      });
    }
  };

  return (
    <div className="bfa-royal-2027 bfa-goudy font-manrope bg-white">
      <Helmet>
        <title>
          Become a Sponsor at Brit Fintech Awards | Sponsorship Categories
        </title>
        <meta
          name="description"
          content="Become a sponsor at the Brit Fintech Awards and gain visibility while supporting fintech innovation. Partner with a leading UK financial awards event."
        />
        <meta
          name="keywords"
          content="Brit Fintech Awards, Sponsors, Sponsorship Opportunities, Fintech Support, Financial Technology Partners"
        />
        <meta name="author" content="Brit Fintech Awards" />
        <meta
          property="og:title"
          content="Become a Sponsor at Brit Fintech Awards | Sponsorship Categories"
        />
        <meta
          property="og:description"
          content="Become a sponsor at the Brit Fintech Awards and gain visibility while supporting fintech innovation. Partner with a leading UK financial awards event."
        />
        <meta
          property="og:image"
          content="https://britfintechawards.com/assets/img/sponsors.png"
        />
      </Helmet>

      <div className="cs-height_90 cs-height_lg_80" />
      <AboutHeroBanner
        title="Sponsorship Categories"
        subtitle="Invest in Innovation: Sponsor the Brit Fintech Awards."
      />

      <section
        id="sponsorship-categories"
        className="relative overflow-hidden bg-[#f4f3f8] py-12 sm:py-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(224,180,90,0.16),transparent_70%)]"
        />
        <div className="container relative z-[1]">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-bfa-goldDeep md:text-sm">
              Become a sponsor
            </p>
            <h2 className="font-goudy text-3xl font-bold leading-tight text-bfa-navy md:text-4xl lg:text-[2.65rem]">
              Sponsorship packages
            </h2>
            <p className="mx-auto mt-5 max-w-2xl font-manrope text-[1.05rem] font-medium leading-relaxed text-bfa-navy/75 md:text-[1.125rem]">
              The Brit Fintech Awards presents sponsorship opportunities crafted
              for visibility, exposure, and engagement within the fintech
              community. Explore the packages below.
            </p>
          </div>
          <PrcingTable />
        </div>
      </section>

      <section
        id="sponsorship-form"
        className="relative overflow-hidden bg-[#f4f3f8] py-12 sm:py-16 lg:py-20"
      >
        <span id="next_section" className="sr-only" />
        <div className="mx-auto grid w-full max-w-6xl items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(280px,0.88fr)_minmax(0,1.4fr)] lg:gap-8 lg:px-8">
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
              <h2 className="font-goudy text-2xl text-white">
                Your influence in the FinTech revolution is one step away.
              </h2>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white/70">
                Sponsor the Brit Fintech Awards 2026 and:
              </p>

              <ul className="mt-8 space-y-4">
                {SPONSOR_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white">
                    <span
                      aria-hidden
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bfa-goldMid"
                    />
                    <span className="text-[15px] font-medium leading-snug text-white/90">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-white/15 pt-6">
                <NavLink
                  to="/terms-and-conditions"
                  className="text-sm font-medium text-white/70 no-underline transition hover:text-bfa-goldLight"
                >
                  <em>* Terms and Conditions Apply</em>
                </NavLink>
              </div>
            </div>
          </aside>

          <div className="rounded-2xl bg-white p-6 shadow-[0_16px_40px_rgba(14,16,61,0.08)] sm:p-8 lg:p-9">
            <h2 className="font-goudy text-2xl text-bfa-navy sm:text-3xl">
              Ready to sponsor?
            </h2>
            <p className="mt-1 text-sm font-medium text-bfa-navy/55">
              Complete the form now and join our sponsors list.
            </p>

            <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
              <fieldset
                disabled={FORM_BLOCKED}
                aria-disabled={FORM_BLOCKED}
                className={FORM_BLOCKED ? "min-w-0 space-y-5 opacity-60" : "min-w-0 space-y-5"}
                style={FORM_BLOCKED ? { border: 0, margin: 0, padding: 0, cursor: "not-allowed" } : { border: 0, margin: 0, padding: 0 }}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="firstName"
                      className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                    >
                      First name
                    </label>
                    <div className="flex min-w-0 flex-nowrap gap-2">
                      <select
                        id="title"
                        aria-label="Title"
                        className={`${selectClass(!!errors.title)} !w-[108px] max-w-[108px] shrink-0`}
                        style={SELECT_CHEVRON}
                        onChange={handleTitleChange}
                        value={formData.title}
                      >
                        <option value="">Title</option>
                        <option value="Mr">Mr</option>
                        <option value="Mrs">Mrs</option>
                        <option value="Miss">Miss</option>
                        <option value="Other">Other</option>
                      </select>
                      <input
                        type="text"
                        id="firstName"
                        autoComplete="given-name"
                        className={`${fieldClass(!!errors.firstName)} !w-auto min-w-0 flex-1`}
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
                      htmlFor="phoneNo"
                      className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                    >
                      Mobile
                    </label>
                    <input
                      type="tel"
                      id="phoneNo"
                      autoComplete="tel"
                      inputMode="tel"
                      className={fieldClass(!!errors.phoneNo)}
                      placeholder="Mobile Number"
                      maxLength={15}
                      onChange={handleChange}
                      value={formData.phoneNo}
                    />
                    {errors.phoneNo && (
                      <p className="mt-1 text-sm font-medium text-bfa-red">
                        {errors.phoneNo}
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
                      placeholder="Email Address"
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

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="companyName"
                      className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                    >
                      Company name
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      autoComplete="organization"
                      className={fieldClass(!!errors.companyName)}
                      placeholder="Company Name"
                      maxLength={130}
                      onChange={handleChange}
                      value={formData.companyName}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-sm font-medium text-bfa-red">
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                  <div className="min-w-0">
                    <label
                      htmlFor="role"
                      className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                    >
                      Role in company
                    </label>
                    <input
                      type="text"
                      id="role"
                      autoComplete="organization-title"
                      className={fieldClass(!!errors.role)}
                      placeholder="Role in Company"
                      onChange={handleChange}
                      value={formData.role}
                      maxLength={130}
                    />
                    {errors.role && (
                      <p className="mt-1 text-sm font-medium text-bfa-red">
                        {errors.role}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sponsorship"
                    className="mb-1.5 block h-5 text-sm font-semibold leading-5 text-bfa-navy"
                  >
                    Select sponsorship
                  </label>
                  <select
                    id="sponsorship"
                    className={selectClass(!!errors.sponsorship)}
                    style={{ ...SELECT_CHEVRON, cursor: "pointer" }}
                    onChange={handleChange}
                    value={formData.sponsorship}
                  >
                    <option value="">Select Sponsorship</option>
                    <option value="Platinum Sponsor">Platinum Sponsor</option>
                    <option value="Gold Sponsor">Gold Sponsor</option>
                    <option value="Silver Sponsor">Silver Sponsor</option>
                  </select>
                  {errors.sponsorship && (
                    <p className="mt-1 text-sm font-medium text-bfa-red">
                      {errors.sponsorship}
                    </p>
                  )}
                </div>

                <div className="hidden">
                  <input
                    type="text"
                    id="pricing"
                    disabled
                    value={pricing}
                    readOnly
                  />
                </div>

                <div>
                  <label
                    htmlFor="companyInfo"
                    className="mb-1.5 block text-sm font-semibold text-bfa-navy"
                  >
                    How can we help
                  </label>
                  <textarea
                    id="companyInfo"
                    rows={5}
                    className={`${fieldClass(!!errors.companyInfo)} h-auto min-h-[132px] resize-y py-3 leading-relaxed`}
                    placeholder="How can we help"
                    onChange={handleChange}
                    value={formData.companyInfo}
                  />
                  {errors.companyInfo && (
                    <p className="mt-1 text-sm font-medium text-bfa-red">
                      {errors.companyInfo}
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
                  disabled={loading || FORM_BLOCKED}
                  className="h-12 w-full rounded-lg bg-gradient-to-r from-[#090a11] via-[#0e103d] to-[#24306a] text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:from-[#0e103d] hover:via-[#1a275c] hover:to-[#0e103d] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[200px] sm:px-12"
                >
                  {loading ? "Submitting..." : "Submit Interest"}
                </button>
              </fieldset>
            </form>
          </div>
        </div>
      </section>

      <DownloadCTASection variant="2027" />

      {showModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-bfa-navy/30 px-4">
          <div
            className="w-full max-w-sm bg-white p-8 text-center shadow-xl"
            role="dialog"
            aria-labelledby="sponsor-success-title"
            aria-modal="true"
          >
            <img
              src="../assets/img/success.gif"
              alt=""
              className="mx-auto mb-4 block max-w-[180px]"
            />
            <h4
              id="sponsor-success-title"
              className="font-goudy text-xl text-bfa-navy"
            >
              Thank you for your interest in sponsorship.
            </h4>
            <p className="mt-2 text-sm font-medium text-bfa-navy/60">
              We will contact you shortly. If you have any urgent inquiries,
              please feel free to contact us at{" "}
              <a
                href="tel:+442038283277"
                className="font-semibold text-bfa-goldDeep no-underline hover:text-bfa-navy"
              >
                +44 20 3828 3277
              </a>
            </p>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="mt-6 bg-bfa-navy px-7 py-2.5 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-bfa-navyDeep"
            >
              Close
            </button>
          </div>
        </div>
      )}
      {showModal2 && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-bfa-navy/30 px-4">
          <div
            className="w-full max-w-sm bg-white p-8 text-center shadow-xl"
            role="dialog"
            aria-labelledby="sponsor-error-title"
            aria-modal="true"
          >
            <h4
              id="sponsor-error-title"
              className="font-goudy text-xl text-bfa-navy"
            >
              {ErrorMessage}
            </h4>
            <button
              type="button"
              onClick={() => setShowModal2(false)}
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

export default Sponsors;
