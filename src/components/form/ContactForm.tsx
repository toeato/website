import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  Send,
  Copy,
  Check,
} from "lucide-react";
import { motion } from "motion/react";
import { ScrollReveal } from "../ScrollReveal";

import { useCreateContactInquiryMutation } from "../../store/api/contactInquiryApi";

const normalizeMobileNumber = (value: string): string => {
  const cleaned = value.trim().replace(/[\s\-()]/g, "");
  if (cleaned.startsWith("+977")) {
    return cleaned.slice(4);
  }
  if (cleaned.startsWith("977") && cleaned.length === 13) {
    return cleaned.slice(3);
  }
  return cleaned;
};

const isValidMobileNumber = (value: string): boolean => {
  const normalized = normalizeMobileNumber(value);
  return /^\d{10}$/.test(normalized);
};

export const ContactForm: React.FC = () => {
  const [createContactInquiry, { isLoading: isApiSubmitting }] =
    useCreateContactInquiryMutation();
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get("role");
  const defaultSubject =
    initialRole === "restaurant"
      ? "Restaurant Partnership"
      : initialRole === "delivery"
        ? "Courier / Rider Inquiry"
        : "General Inquiry";
  const [subject, setSubject] = useState(defaultSubject);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Birgunj (Madhesh Province)");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState(
    "Inquiry Received Successfully",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [trackingId, setTrackingId] = useState("");
  const [copiedTracking, setCopiedTracking] = useState(false);

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    if (errorMessage) setErrorMessage(null);
    if (phoneError) {
      if (isValidMobileNumber(value)) {
        setPhoneError(null);
      }
    }
  };

  const handlePhoneBlur = () => {
    if (phone.trim() && !isValidMobileNumber(phone)) {
      setPhoneError("Enter a valid 10-digit mobile number");
    } else {
      setPhoneError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const normalizedPhone = normalizeMobileNumber(phone);
    if (!/^\d{10}$/.test(normalizedPhone)) {
      const validationMsg = "Enter a valid 10-digit mobile number";
      setPhoneError(validationMsg);
      setErrorMessage(validationMsg);
      return;
    }

    setPhoneError(null);
    setIsSubmitting(true);

    try {
      const response = await createContactInquiry({
        name: name.trim(),
        email: email.trim(),
        phone: normalizedPhone,
        city: city.trim(),
        subject: subject.trim(),
        organization: organization.trim() || undefined,
        message: message.trim(),
      }).unwrap();

      if (response?.success === false) {
        const apiError =
          response.message ||
          "Unable to submit inquiry. Please verify your details and try again.";
        setErrorMessage(apiError);
        if (
          apiError.toLowerCase().includes("mobile") ||
          apiError.toLowerCase().includes("phone")
        ) {
          setPhoneError(apiError);
        }
        return;
      }

      const resolvedId =
        response?.data?.trackingId ||
        response?.data?.id ||
        response?.trackingId ||
        `TOEATO-INQ-${Math.floor(10000 + Math.random() * 90000)}`;

      setTrackingId(resolvedId);
      setSuccessMessage(response?.message || "Inquiry Received Successfully");
      setIsSubmitted(true);
    } catch (err: any) {
      const apiError =
        err?.data?.message ||
        err?.error ||
        err?.message ||
        "Unable to submit inquiry. Please check your details and try again.";
      setErrorMessage(apiError);
      if (
        typeof apiError === "string" &&
        (apiError.toLowerCase().includes("mobile") ||
          apiError.toLowerCase().includes("phone"))
      ) {
        setPhoneError(apiError);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyTracking = () => {
    if (!trackingId) return;
    navigator.clipboard.writeText(trackingId);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  return (
    <ScrollReveal direction="up" distance={35} delay={0.05}>
      <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-6">
        {/* Form Header */}
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-4 h-4 text-[#fe3c5b]" />
            <h3 className="text-xl font-bold font-display text-slate-900">
              Send an Inquiry
            </h3>
          </div>
          <p className="text-xs text-slate-500">
            Have a question, feedback, or business proposal? Complete the form
            below and our team will get in touch with you.
          </p>
        </div>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 text-center rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-emerald-900 font-display">
                {successMessage}
              </h3>
              <p className="text-xs text-emerald-700 max-w-md mx-auto mt-1 leading-relaxed">
                Thank you,{" "}
                <strong className="font-semibold">{name || "there"}</strong>.
                Our team in Birgunj has received your message regarding{" "}
                <strong className="font-semibold">{subject}</strong> and will
                reach out to you at{" "}
                <strong className="font-mono">{phone || email}</strong> within
                24 business hours.
              </p>
            </div>

            {/* Reference Badge */}
            {trackingId && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-xs font-mono text-emerald-900 shadow-2xs">
                <span>
                  Reference: <strong>{trackingId}</strong>
                </span>
                <button
                  type="button"
                  onClick={copyTracking}
                  className="p-1 rounded hover:bg-emerald-50 text-emerald-700"
                  title="Copy reference number"
                >
                  {copiedTracking ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            )}

            <div>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setMessage("");
                }}
                className="mt-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Send Another Message
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 text-[#fe3c5b] shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMessage) setErrorMessage(null);
                  }}
                  placeholder="e.g. Binod Shrestha"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number (+977) *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  onBlur={handlePhoneBlur}
                  aria-invalid={Boolean(phoneError)}
                  aria-describedby={phoneError ? "contact-phone-error" : undefined}
                  placeholder="98XXXXXXXX"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 font-mono ${
                    phoneError
                      ? "border-rose-400 bg-rose-50/30 focus:ring-rose-500/20 focus:border-rose-500"
                      : "border-slate-200 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                  }`}
                />
                {phoneError && (
                  <p
                    id="contact-phone-error"
                    className="mt-1 text-[11px] font-medium text-rose-600"
                  >
                    {phoneError}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="binod@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                />
              </div>

              <div>
                <label htmlFor="contact-city" className="block text-xs font-semibold text-slate-700 mb-1">
                  City / Region *
                </label>
                <select
                  id="contact-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] bg-white"
                >
                  <option value="Birgunj (Madhesh Province)">
                    Birgunj (Madhesh Province)
                  </option>
                  <option value="Kalaiya (Bara, Madhesh Province)">
                    Kalaiya (Bara, Madhesh Province)
                  </option>
                  <option value="Kathmandu Valley">Kathmandu Valley</option>
                  <option value="Pokhara (Gandaki)">Pokhara (Gandaki)</option>
                  <option value="Hetauda (Bagmati)">Hetauda (Bagmati)</option>
                  <option value="Janakpur (Madhesh)">Janakpur (Madhesh)</option>
                  <option value="Other">Other Region in Nepal</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                  Inquiry Subject / Topic *
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] bg-white"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Restaurant Partnership">
                    Restaurant Partnership
                  </option>
                  <option value="Courier / Rider Inquiry">
                    Courier / Rider Inquiry
                  </option>
                  <option value="Customer Support & Feedback">
                    Customer Support & Feedback
                  </option>
                  <option value="Press & Media">Press & Media</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-org" className="block text-xs font-semibold text-slate-700 mb-1">
                  Organization / Business Name{" "}
                  <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="e.g. Acme Foods or Individual"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1">
                Your Message / Inquiry Details *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Please share details regarding your inquiry, questions, or how we can assist you..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isApiSubmitting}
              aria-label="Submit Inquiry to Toeato"
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] disabled:opacity-75 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
            >
              {isSubmitting || isApiSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to Toeato</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </ScrollReveal>
  );
};
