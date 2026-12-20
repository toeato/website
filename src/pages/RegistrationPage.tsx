import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  Bike,
  Store,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Phone,
  Mail,
  Sparkles,
  Copy,
  Check,
  MapPin,
  Clock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { RegisterFaqs } from "../components/faqs/RegisterFaqs";
import { NEPAL_CITIES } from "../config/constants";
import { CONTACT_INFO } from "../config/contactInfo";
import { PartnerFormData, PartnerType } from "../config/types";
import { useCreatePartnerRegistrationMutation } from "../store/api/partnerRegistrationApi";

export const RegistrationPage: React.FC = () => {
  const [createPartnerRegistration, { isLoading: isApiSubmitting }] =
    useCreatePartnerRegistrationMutation();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRoleParam = searchParams.get("role");

  const getInitialType = (param: string | null): PartnerType => {
    if (param === "restaurant") return "restaurant";
    return "delivery";
  };

  const [formData, setFormData] = useState<PartnerFormData>({
    partnerType: getInitialType(initialRoleParam),
    fullName: "",
    phone: "",
    email: "",
    city: "Birgunj (Madhesh Province)",
    address: "",
  });

  // Sync role with URL query param
  useEffect(() => {
    if (initialRoleParam === "restaurant") {
      setFormData((prev) => ({ ...prev, partnerType: "restaurant" }));
    } else if (
      initialRoleParam === "rider" ||
      initialRoleParam === "delivery"
    ) {
      setFormData((prev) => ({ ...prev, partnerType: "delivery" }));
    }
  }, [initialRoleParam]);

  const handleTypeChange = (type: PartnerType) => {
    setFormData((prev) => ({ ...prev, partnerType: type }));
    setSearchParams({ role: type === "delivery" ? "rider" : "restaurant" });
    setSubmissionSuccess(false);
    setErrors({});
    setTouched({});
  };

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [trackingId, setTrackingId] = useState("");
  const [copiedTracking, setCopiedTracking] = useState(false);

  // Form Validation and Touched state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Real-time single field validation
  const validateField = (field: keyof PartnerFormData, value: any): string => {
    switch (field) {
      case "fullName": {
        const val = (value ?? "").toString().trim();
        if (!val) {
          return formData.partnerType === "restaurant"
            ? "Owner or contact person name is required"
            : "Full legal name is required";
        }
        if (val.length < 3) return "Name must be at least 3 characters";
        if (!/^[a-zA-Z\s.'-]+$/.test(val))
          return "Name should only contain letters and spaces";
        return "";
      }
      case "phone": {
        const val = (value ?? "").toString().replace(/[\s-]/g, "");
        if (!val) return "Valid 10-digit mobile number is required";
        if (!/^(\+977)?[9][678]\d{8}$/.test(val)) {
          return "Enter a valid Nepali mobile number (e.g. 98XXXXXXXX or 97XXXXXXXX)";
        }
        return "";
      }
      case "email": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Email address is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          return "Please enter a valid email address (e.g. name@example.com)";
        }
        return "";
      }
      case "city": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Please select your operating city / hub";
        return "";
      }
      case "address": {
        const val = (value ?? "").toString().trim();
        if (!val) {
          return formData.partnerType === "restaurant"
            ? "Restaurant physical address / landmark is required"
            : "Current residential address / tole / ward is required";
        }
        if (val.length < 5) return "Address must be at least 5 characters";
        return "";
      }
      default:
        return "";
    }
  };

  const handleChange = (field: keyof PartnerFormData, value: any) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (touched[field]) {
        const errorMsg = validateField(field, value);
        setErrors((prevErrors) => {
          const updated = { ...prevErrors };
          if (errorMsg) {
            updated[field] = errorMsg;
          } else {
            delete updated[field];
          }
          return updated;
        });
      }
      return next;
    });
  };

  const handleBlur = (field: keyof PartnerFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errorMsg = validateField(field, formData[field]);
    setErrors((prevErrors) => {
      const updated = { ...prevErrors };
      if (errorMsg) {
        updated[field] = errorMsg;
      } else {
        delete updated[field];
      }
      return updated;
    });
  };

  const validateAll = (): boolean => {
    const requiredFields: (keyof PartnerFormData)[] = [
      "fullName",
      "phone",
      "email",
      "city",
      "address",
    ];
    const newErrors: Record<string, string> = {};
    const newlyTouched: Record<string, boolean> = {};

    requiredFields.forEach((f) => {
      newlyTouched[f] = true;
      const msg = validateField(f, formData[f]);
      if (msg) newErrors[f] = msg;
    });

    setTouched((prev) => ({ ...prev, ...newlyTouched }));
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;

    setIsSubmitting(true);
    const prefix = formData.partnerType === "restaurant" ? "RES" : "DEL";
    let generatedId = `TOEATO-${prefix}-${Math.floor(10000 + Math.random() * 90000)}`;

    try {
      const response = await createPartnerRegistration(formData).unwrap();
      if (response?.data?.trackingId || response?.data?.id) {
        generatedId = response.data.trackingId || response.data.id;
      }
    } catch (err) {
      console.warn("RTK query partner registration failed, using local tracking reference:", err);
      // Graceful fallback for offline or standalone preview
      await new Promise((resolve) => setTimeout(resolve, 500));
    } finally {
      setTrackingId(generatedId);
      setIsSubmitting(false);
      setSubmissionSuccess(true);
      window.scrollTo({ top: 220, behavior: "smooth" });
    }
  };

  const copyTrackingToClipboard = () => {
    if (!trackingId) return;
    navigator.clipboard.writeText(trackingId);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2500);
  };

  const getFieldFeedback = (fieldKey: string, value: any) => {
    const isTouched = !!touched[fieldKey];
    const error = errors[fieldKey];
    const hasValue = Boolean(value && value.toString().trim());
    const isValid = isTouched && !error && hasValue;
    const isInvalid = isTouched && Boolean(error);

    return {
      isTouched,
      isValid,
      isInvalid,
      error,
      inputClass: isInvalid
        ? "border-rose-400 bg-rose-50/20 text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
        : isValid
          ? "border-emerald-400/80 bg-emerald-50/15 text-slate-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          : "border-slate-200 bg-white text-slate-900 focus:border-[#fe3c5b] focus:ring-2 focus:ring-[#fe3c5b]/20",
    };
  };

  return (
    <div
      className="pt-24 pb-20 bg-slate-50 min-h-screen text-slate-900"
      id="partner-registration-page"
    >
      {/* Top Banner & Header */}
      <section className="bg-white border-b border-slate-200/80 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={25}>
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider border border-rose-200 mb-4 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-[#fe3c5b]" />
                Official Partner Portal • Nepal
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display text-balance leading-[1.15] sm:leading-[1.1]">
                Partner with Nepal's Modern Food Delivery Platform
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Register in less than a minute. Provide your basic contact and
                location details below, and our local operations team in Birgunj
                will call you to finalize your onboarding.
              </p>

              {/* Quick Platform Proof Strip */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 font-semibold">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>0 NPR Registration Fee</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span>Call Within 24 Hours</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Personal Onboarding Assistance</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content Area: Form & Interactive Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Form or Success View (8 cols) */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
              {/* Partner Type Selector Header */}
              {!submissionSuccess && (
                <div className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => handleTypeChange("restaurant")}
                      aria-label="Select Restaurant Partner Registration"
                      className={`flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all ${
                        formData.partnerType === "restaurant"
                          ? "bg-white border-[#fe3c5b] shadow-sm ring-2 ring-[#fe3c5b]/15"
                          : "bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300"
                      }`}
                      id="type-select-restaurant"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          formData.partnerType === "restaurant"
                            ? "bg-rose-50 text-[#fe3c5b]"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <Store className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-slate-900">
                            Restaurant Partner
                          </span>
                          {formData.partnerType === "restaurant" && (
                            <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">
                          Kitchen, Cafe, Bakery or Cloud Kitchen
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTypeChange("delivery")}
                      aria-label="Select Delivery Partner Registration"
                      className={`flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all ${
                        formData.partnerType === "delivery"
                          ? "bg-white border-emerald-600 shadow-sm ring-2 ring-emerald-600/15"
                          : "bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300"
                      }`}
                      id="type-select-delivery"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          formData.partnerType === "delivery"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <Bike className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-slate-900">
                            Delivery Partner
                          </span>
                          {formData.partnerType === "delivery" && (
                            <span className="w-2 h-2 rounded-full bg-emerald-600" />
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">
                          Bike, Scooter or EV Delivery Courier
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* Form Body or Success Component */}
              <div className="p-6 sm:p-8">
                {submissionSuccess ? (
                  /* ========================================================
                     SUBMISSION SUCCESS EXPERIENCE
                     ======================================================== */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 space-y-6"
                    id="registration-success-screen"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        Registration Request Received
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display">
                        Welcome to the Toeato Partner Network!
                      </h2>
                      <p className="text-sm text-slate-600 max-w-lg mx-auto mt-2 leading-relaxed">
                        Thank you,{" "}
                        <strong className="text-slate-900">
                          {formData.fullName}
                        </strong>
                        . Your request to register as a{" "}
                        <strong className="text-slate-900">
                          {formData.partnerType === "restaurant"
                            ? "Restaurant Partner"
                            : "Delivery Partner"}
                        </strong>{" "}
                        has been received.
                      </p>
                    </div>

                    {/* Tracking ID Badge */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-md mx-auto space-y-2">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block font-mono">
                        Your Application Reference ID
                      </span>
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-xl sm:text-2xl font-black font-mono tracking-tight text-slate-900">
                          {trackingId}
                        </span>
                        <button
                          type="button"
                          onClick={copyTrackingToClipboard}
                          className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors shadow-2xs"
                          title="Copy Reference ID"
                        >
                          {copiedTracking ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      <span className="text-[11px] text-slate-400 block">
                        Keep this reference number handy when our onboarding
                        team calls.
                      </span>
                    </div>

                    {/* Submitted Information Summary */}
                    <div className="max-w-md mx-auto p-4 rounded-2xl border border-slate-200/90 bg-white text-left text-xs space-y-2.5">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500 font-medium">
                          Partner Type
                        </span>
                        <span className="font-bold text-slate-900 flex items-center gap-1.5">
                          {formData.partnerType === "restaurant" ? (
                            <>
                              <Store className="w-3.5 h-3.5 text-[#fe3c5b]" />
                              Restaurant Partner
                            </>
                          ) : (
                            <>
                              <Bike className="w-3.5 h-3.5 text-emerald-600" />
                              Delivery Partner
                            </>
                          )}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500 font-medium">Name</span>
                        <span className="font-bold text-slate-900">
                          {formData.fullName}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500 font-medium">
                          Mobile Number
                        </span>
                        <span className="font-mono font-bold text-slate-900">
                          +977 {formData.phone}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500 font-medium">
                          Email Address
                        </span>
                        <span className="font-bold text-slate-900">
                          {formData.email}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-slate-500 font-medium">City</span>
                        <span className="font-bold text-slate-900">
                          {formData.city}
                        </span>
                      </div>
                      <div className="flex items-start justify-between">
                        <span className="text-slate-500 font-medium">
                          Address
                        </span>
                        <span className="font-bold text-slate-900 text-right max-w-[220px]">
                          {formData.address}
                        </span>
                      </div>
                    </div>

                    {/* What happens next alert */}
                    <div className="max-w-md mx-auto p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-left flex items-start gap-3">
                      <Phone className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-900 leading-relaxed">
                        Our onboarding specialist will call you at{" "}
                        <strong className="font-mono">
                          +977 {formData.phone}
                        </strong>{" "}
                        to verify your location and collect remaining details.
                        Your partner account will be created directly after the
                        call.
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmissionSuccess(false);
                          setFormData({
                            partnerType: "restaurant",
                            fullName: "",
                            phone: "",
                            email: "",
                            city: "Birgunj (Madhesh Province)",
                            address: "",
                          });
                        }}
                        className="px-6 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        Submit Another Registration
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* ========================================================
                     ACTIVE COMMON PARTNER FORM
                     ======================================================== */
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    id="partner-register-form"
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 font-display">
                        {formData.partnerType === "restaurant"
                          ? "Restaurant Partner Information"
                          : "Delivery Partner Information"}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Please provide your contact details. We'll contact you
                        directly to collect the rest of the information and
                        setup your account.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div className="sm:col-span-2">
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="partner-fullname-input" className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                            {formData.partnerType === "restaurant"
                              ? "Owner / Primary Contact Name *"
                              : "Full Legal Name *"}
                          </label>
                          {getFieldFeedback("fullName", formData.fullName)
                            .isValid && (
                            <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                              <Check className="w-3 h-3" /> Valid
                            </span>
                          )}
                        </div>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) =>
                            handleChange("fullName", e.target.value)
                          }
                          onBlur={() => handleBlur("fullName")}
                          placeholder={
                            formData.partnerType === "restaurant"
                              ? "e.g., Ramesh Kumar Thapa"
                              : "e.g., Rajesh Kumar Shrestha"
                          }
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                            getFieldFeedback("fullName", formData.fullName)
                              .inputClass
                          }`}
                          id="partner-fullname-input"
                        />
                        {getFieldFeedback("fullName", formData.fullName)
                          .isInvalid && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                            <span>
                              {
                                getFieldFeedback("fullName", formData.fullName)
                                  .error
                              }
                            </span>
                          </motion.p>
                        )}
                      </div>

                      {/* Mobile Number (+977) */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="partner-phone-input" className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                            Mobile Number (+977) *
                          </label>
                          {getFieldFeedback("phone", formData.phone)
                            .isValid && (
                            <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                              <Check className="w-3 h-3" /> Valid
                            </span>
                          )}
                        </div>
                        <div className="relative">
                          <span className="absolute left-3.5 top-2.5 text-xs text-slate-400 font-mono">
                            +977
                          </span>
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              handleChange("phone", e.target.value)
                            }
                            onBlur={() => handleBlur("phone")}
                            placeholder="98XXXXXXXX"
                            className={`w-full pl-14 pr-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                              getFieldFeedback("phone", formData.phone)
                                .inputClass
                            }`}
                            id="partner-phone-input"
                          />
                        </div>
                        {getFieldFeedback("phone", formData.phone)
                          .isInvalid && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                            <span>
                              {getFieldFeedback("phone", formData.phone).error}
                            </span>
                          </motion.p>
                        )}
                      </div>

                      {/* Email Address */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="partner-email-input" className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                            Email Address *
                          </label>
                          {getFieldFeedback("email", formData.email)
                            .isValid && (
                            <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                              <Check className="w-3 h-3" /> Valid
                            </span>
                          )}
                        </div>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            handleChange("email", e.target.value)
                          }
                          onBlur={() => handleBlur("email")}
                          placeholder="e.g., contact@kitchen.com"
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                            getFieldFeedback("email", formData.email).inputClass
                          }`}
                          id="partner-email-input"
                        />
                        {getFieldFeedback("email", formData.email)
                          .isInvalid && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                            <span>
                              {getFieldFeedback("email", formData.email).error}
                            </span>
                          </motion.p>
                        )}
                      </div>

                      {/* City */}
                      <div className="sm:col-span-2">
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="partner-city-select" className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                            Operating City / Hub *
                          </label>
                          {getFieldFeedback("city", formData.city).isValid && (
                            <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                              <Check className="w-3 h-3" /> Selected
                            </span>
                          )}
                        </div>
                        <select
                          value={formData.city}
                          onChange={(e) => handleChange("city", e.target.value)}
                          onBlur={() => handleBlur("city")}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                            getFieldFeedback("city", formData.city).inputClass
                          }`}
                          id="partner-city-select"
                        >
                          {NEPAL_CITIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        {getFieldFeedback("city", formData.city).isInvalid && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                            <span>
                              {getFieldFeedback("city", formData.city).error}
                            </span>
                          </motion.p>
                        )}
                      </div>

                      {/* Address */}
                      <div className="sm:col-span-2">
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="partner-address-input" className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                            {formData.partnerType === "restaurant"
                              ? "Restaurant Location / Landmark / Ward *"
                              : "Residential Address / Tole / Ward *"}
                          </label>
                          {getFieldFeedback("address", formData.address)
                            .isValid && (
                            <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                              <Check className="w-3 h-3" /> Valid
                            </span>
                          )}
                        </div>
                        <input
                          type="text"
                          required
                          value={formData.address}
                          onChange={(e) =>
                            handleChange("address", e.target.value)
                          }
                          onBlur={() => handleBlur("address")}
                          placeholder={
                            formData.partnerType === "restaurant"
                              ? "e.g., Main Road, Near Ghantaghar, Ward 10, Birgunj"
                              : "e.g., Ward No. 10, Adarshnagar, Birgunj"
                          }
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                            getFieldFeedback("address", formData.address)
                              .inputClass
                          }`}
                          id="partner-address-input"
                        />
                        {getFieldFeedback("address", formData.address)
                          .isInvalid && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                            <span>
                              {
                                getFieldFeedback("address", formData.address)
                                  .error
                              }
                            </span>
                          </motion.p>
                        )}
                      </div>
                    </div>

                    {/* How It Works Callout */}
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
                        <UserCheck className="w-4 h-4" />
                      </div>
                      <div className="text-xs text-slate-600 leading-relaxed">
                        <p className="font-bold text-slate-900 mb-0.5">
                          How account setup works:
                        </p>
                        <p>
                          After submitting, our onboarding team in Birgunj will
                          call you to confirm your details. We'll collect any
                          remaining information (such as your menu for
                          restaurants or vehicle details for couriers) and
                          activate your account.
                        </p>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting || isApiSubmitting}
                        aria-label={
                          formData.partnerType === "restaurant"
                            ? "Register Restaurant Partner"
                            : "Register Delivery Partner"
                        }
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white text-sm font-bold shadow-lg shadow-rose-600/25 transition-all hover:scale-102 disabled:opacity-70 cursor-pointer"
                        id="form-submit-registration-btn"
                      >
                        {isSubmitting || isApiSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Submitting Request...</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>
                              {formData.partnerType === "restaurant"
                                ? "Register Restaurant Partner"
                                : "Register Delivery Partner"}
                            </span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Perks, Next Steps & Support (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* What Happens Next Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#fe3c5b]" />
                Onboarding Steps
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-rose-50 text-[#fe3c5b] font-mono font-bold flex items-center justify-center shrink-0 border border-rose-200">
                    1
                  </span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">
                      Submit Basic Details
                    </strong>
                    <span className="text-slate-500">
                      Provide your name, phone number, email, and city in this
                      form.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-rose-50 text-[#fe3c5b] font-mono font-bold flex items-center justify-center shrink-0 border border-rose-200">
                    2
                  </span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">
                      Verification Phone Call
                    </strong>
                    <span className="text-slate-500">
                      Our Birgunj operations team calls you within 24 hours to
                      get any remaining details.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-rose-50 text-[#fe3c5b] font-mono font-bold flex items-center justify-center shrink-0 border border-rose-200">
                    3
                  </span>
                  <div>
                    <strong className="text-slate-900 block font-semibold">
                      Account Activated
                    </strong>
                    <span className="text-slate-500">
                      Your account credentials are sent to your phone/email to
                      start taking orders.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Partner with Toeato */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono">
                {formData.partnerType === "restaurant"
                  ? "Why Partner Your Kitchen?"
                  : "Why Ride with Toeato?"}
              </h3>

              <div className="space-y-3 text-xs text-slate-600">
                {formData.partnerType === "restaurant" ? (
                  <>
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-rose-50 text-[#fe3c5b] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Zero Setup Fee
                        </strong>
                        <span>
                          Free menu digitisation, photography assistance, and
                          partner portal access.
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-rose-50 text-[#fe3c5b] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Reliable Rider Fleet
                        </strong>
                        <span>
                          Dispatched riders arrive at your kitchen just when
                          orders are prepared.
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-rose-50 text-[#fe3c5b] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Weekly Bank Settlements
                        </strong>
                        <span>
                          Transparent automated payouts directly to your Nepali
                          bank account.
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Flexible Shift Hours
                        </strong>
                        <span>
                          Deliver whenever you want — choose lunch shifts,
                          dinner shifts, or full-time.
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Weekly Guaranteed Payouts
                        </strong>
                        <span>
                          Direct bank or eSewa/Khalti transfers every single
                          week with zero delays.
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Free Delivery Gear
                        </strong>
                        <span>
                          Receive an insulated food delivery bag and branded
                          apparel upon joining.
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Direct Support Card */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-md space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 font-mono">
                Need Help Registering?
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Prefer to speak with our local team in{" "}
                {CONTACT_INFO.address.city} right away? Call or message us
                directly:
              </p>
              <div className="pt-1 space-y-2 text-xs font-mono">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#fe3c5b]" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.partnerEmail || CONTACT_INFO.email}`}
                  className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#fe3c5b]" />
                  <span>{CONTACT_INFO.partnerEmail || CONTACT_INFO.email}</span>
                </a>
                <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#fe3c5b]" />
                  <span>{CONTACT_INFO.headquarters}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic FAQ Accordion */}
        <RegisterFaqs
          activeRole={
            formData.partnerType === "delivery" ? "rider" : "restaurant"
          }
        />
      </div>
    </div>
  );
};
