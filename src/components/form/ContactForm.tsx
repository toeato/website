import React, { useState, useRef, useEffect } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ScrollReveal } from "../ScrollReveal";
import { useCreateContactInquiryMutation } from "../../store/api/contactInquiryApi";

type Step = 1 | 2 | 3;

const STEPS: { id: Step; label: string; icon: React.ElementType }[] = [
  { id: 1, label: "Name", icon: User },
  { id: 2, label: "Phone", icon: Phone },
  { id: 3, label: "Message", icon: MessageSquare },
];

const normalizeMobileNumber = (value: string): string => {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("977") && digits.length === 13) {
    return digits.slice(3);
  }
  return digits.slice(0, 10);
};

const isValidMobileNumber = (value: string): boolean => {
  return /^\d{10}$/.test(value);
};

export const ContactForm: React.FC = () => {
  const [createContactInquiry, { isLoading: isApiSubmitting }] =
    useCreateContactInquiryMutation();

  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [nameError, setNameError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [messageError, setMessageError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState(
    "Inquiry Received Successfully",
  );
  const [trackingId, setTrackingId] = useState("");
  const [copiedTracking, setCopiedTracking] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isSubmitted) return;
    const timer = setTimeout(() => {
      if (step === 1) nameInputRef.current?.focus();
      if (step === 2) phoneInputRef.current?.focus();
      if (step === 3) messageInputRef.current?.focus();
    }, 150);
    return () => clearTimeout(timer);
  }, [step, isSubmitted]);

  const progressPercent = isSubmitted ? 100 : Math.round((step / 3) * 100);

  const validateStep1 = (): boolean => {
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError("Please enter your full name");
      return false;
    }
    if (trimmed.length < 2) {
      setNameError("Name must be at least 2 characters");
      return false;
    }
    setNameError(null);
    return true;
  };

  const validateStep2 = (): boolean => {
    if (!isValidMobileNumber(phone)) {
      setPhoneError("Enter a valid 10-digit mobile number");
      return false;
    }
    setPhoneError(null);
    return true;
  };

  const validateStep3 = (): boolean => {
    if (!message.trim()) {
      setMessageError("Please share your inquiry message");
      return false;
    }
    setMessageError(null);
    return true;
  };

  const handleNext = () => {
    setErrorMessage(null);
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleBack = () => {
    setErrorMessage(null);
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  };

  const handleStepSelect = (targetStep: Step) => {
    if (isSubmitted || isSubmitting || isApiSubmitting) return;
    setErrorMessage(null);

    if (targetStep < step) {
      setStep(targetStep);
      return;
    }
    if (targetStep === 2 && validateStep1()) {
      setStep(2);
    } else if (targetStep === 3 && validateStep1() && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (step === 1) {
      if (validateStep1()) setStep(2);
      return;
    }

    if (step === 2) {
      if (validateStep2()) setStep(3);
      return;
    }

    if (!validateStep1()) {
      setStep(1);
      return;
    }

    const normalizedPhone = normalizeMobileNumber(phone);
    if (!/^\d{10}$/.test(normalizedPhone)) {
      setPhoneError("Enter a valid 10-digit mobile number");
      setErrorMessage("Enter a valid 10-digit mobile number");
      setStep(2);
      return;
    }

    if (!validateStep3()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await createContactInquiry({
        name: name.trim(),
        phone: normalizedPhone,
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
          setStep(2);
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
        setStep(2);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setStep(1);
    setName("");
    setPhone("");
    setMessage("");
    setNameError(null);
    setPhoneError(null);
    setMessageError(null);
    setErrorMessage(null);
    setTrackingId("");
  };

  const copyTracking = () => {
    if (!trackingId) return;
    navigator.clipboard.writeText(trackingId);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  const busy = isSubmitting || isApiSubmitting;

  return (
    <ScrollReveal direction="up" distance={35} delay={0.05}>
      <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-6">
        {/* Form Header */}
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center justify-between gap-3 mb-1">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#fe3c5b]" />
              <h3 className="text-xl font-bold font-display text-slate-900">
                Send an Inquiry
              </h3>
            </div>
            <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
              {isSubmitted ? "Completed" : `Step ${step} of 3`}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Share your name, phone number, and message in three quick steps.
          </p>

          {/* Top Progressive Bar & Step Indicators */}
          <div className="mt-5 space-y-3">
            <div
              className="h-2 w-full rounded-full bg-slate-100 overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Inquiry progress"
            >
              <motion.div
                className={`h-full rounded-full transition-colors duration-300 ${
                  isSubmitted ? "bg-emerald-500" : "bg-[#fe3c5b]"
                }`}
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {STEPS.map((item) => {
                const Icon = item.icon;
                const isDone = isSubmitted || step > item.id;
                const isCurrent = !isSubmitted && step === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleStepSelect(item.id)}
                    disabled={isSubmitted || busy}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition-all text-xs font-semibold ${
                      isDone
                        ? "bg-emerald-50/70 border-emerald-200 text-emerald-800"
                        : isCurrent
                          ? "bg-rose-50/70 border-[#fe3c5b]/40 text-slate-900 shadow-2xs"
                          : "bg-slate-50 border-slate-200/70 text-slate-400"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                        isDone
                          ? "bg-emerald-500 text-white"
                          : isCurrent
                            ? "bg-[#fe3c5b] text-white"
                            : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        <Icon className="w-3 h-3" />
                      )}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 sm:p-8 text-center rounded-2xl bg-gradient-to-b from-emerald-50 to-white border border-emerald-200 space-y-5"
          >
            <div className="relative w-14 h-14 mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/25">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-white border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-emerald-950 font-display">
                {successMessage}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800/90 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="font-bold">{name.trim()}</strong>.
                We have received your message and our team will call you on{" "}
                <strong className="font-mono">
                  {normalizeMobileNumber(phone)}
                </strong>{" "}
                within 24 business hours.
              </p>
            </div>

            {trackingId && (
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-emerald-200 text-xs font-mono text-emerald-900 shadow-2xs">
                <span>
                  Reference: <strong>{trackingId}</strong>
                </span>
                <button
                  type="button"
                  onClick={copyTracking}
                  className="p-1 rounded-lg hover:bg-emerald-50 text-emerald-700 transition-colors"
                  title="Copy reference number"
                  aria-label="Copy reference number"
                >
                  {copiedTracking ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            )}

            <div className="pt-1">
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Send Another Inquiry
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium"
              >
                <AlertCircle className="w-4 h-4 text-[#fe3c5b] shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-name"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-bold text-slate-900 mb-1.5"
                    >
                      1. What is your full name? *
                    </label>
                    <p className="text-xs text-slate-500 mb-3">
                      Let us know who we should ask for when we reach out.
                    </p>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (nameError) setNameError(null);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      aria-invalid={Boolean(nameError)}
                      aria-describedby={
                        nameError ? "contact-name-error" : undefined
                      }
                      placeholder="e.g. Binod Shrestha"
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                        nameError
                          ? "border-rose-400 bg-rose-50/30 focus:ring-rose-500/20 focus:border-rose-500"
                          : "border-slate-200 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                      }`}
                    />
                    {nameError && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs font-medium text-rose-600"
                      >
                        {nameError}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white font-bold text-xs shadow-md transition-colors"
                  >
                    <span>Continue to Phone Number</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-phone"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-bold text-slate-900"
                      >
                        2. What is your 10-digit phone number? *
                      </label>
                      <span
                        className={`text-[11px] font-mono font-semibold tabular-nums ${
                          phone.length === 10
                            ? "text-emerald-600"
                            : "text-slate-400"
                        }`}
                      >
                        {phone.length}/10
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">
                      Hi <span className="font-semibold text-slate-700">{name.trim()}</span>, share your 10-digit mobile number so our team can reach you.
                    </p>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-semibold text-slate-500 select-none">
                        +977
                      </span>
                      <input
                        ref={phoneInputRef}
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        pattern="[0-9]{10}"
                        required
                        value={phone}
                        onChange={(e) => {
                          const sanitized = normalizeMobileNumber(e.target.value);
                          setPhone(sanitized);
                          if (errorMessage) setErrorMessage(null);
                          if (phoneError && isValidMobileNumber(sanitized)) {
                            setPhoneError(null);
                          }
                        }}
                        aria-invalid={Boolean(phoneError)}
                        aria-describedby={
                          phoneError ? "contact-phone-error" : undefined
                        }
                        placeholder="98XXXXXXXX"
                        className={`w-full pl-14 pr-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 font-mono tracking-wide ${
                          phoneError
                            ? "border-rose-400 bg-rose-50/30 focus:ring-rose-500/20 focus:border-rose-500"
                            : "border-slate-200 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                        }`}
                      />
                    </div>
                    {phoneError && (
                      <p
                        id="contact-phone-error"
                        className="mt-1.5 text-xs font-medium text-rose-600"
                      >
                        {phoneError}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex items-center justify-center gap-1.5 py-3.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white font-bold text-xs shadow-md transition-colors"
                    >
                      <span>Continue to Message</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-message"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-bold text-slate-900 mb-1.5"
                    >
                      3. How can we help you? *
                    </label>
                    <p className="text-xs text-slate-500 mb-3">
                      Briefly describe your question, restaurant inquiry, or feedback.
                    </p>
                    <textarea
                      ref={messageInputRef}
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (messageError) setMessageError(null);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      aria-invalid={Boolean(messageError)}
                      aria-describedby={
                        messageError ? "contact-message-error" : undefined
                      }
                      placeholder="Write your message here..."
                      className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 resize-none ${
                        messageError
                          ? "border-rose-400 bg-rose-50/30 focus:ring-rose-500/20 focus:border-rose-500"
                          : "border-slate-200 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                      }`}
                    />
                    {messageError && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs font-medium text-rose-600"
                      >
                        {messageError}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={busy}
                      className="flex items-center justify-center gap-1.5 py-3.5 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors disabled:opacity-60"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={busy}
                      aria-label="Submit Inquiry to Toeato"
                      className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] disabled:opacity-75 text-white font-bold text-xs shadow-md transition-colors"
                    >
                      {busy ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Submitting Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        )}
      </div>
    </ScrollReveal>
  );
};
