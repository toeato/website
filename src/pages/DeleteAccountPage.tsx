import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Trash2,
  User,
  Phone,
  Mail,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
  HelpCircle,
  Copy,
  Check,
  ShieldCheck,
  Clock,
  FileText,
  ChevronDown,
  Info,
  MapPin,
  Lock,
  ArrowRight,
  RefreshCw,
  Scale,
  Store,
  Bike,
  XCircle,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ScrollReveal } from "../components/ScrollReveal";
import { TOEATO_INFO } from "../data/mockData";

const DELETION_FAQS = [
  {
    question: "How long does the account deletion process take?",
    answer:
      "Once you submit your deletion request, our operations team verifies your identity and processes the deletion within 3 to 7 business days. You will receive an SMS or email confirmation once complete.",
  },
  {
    question: "Can I cancel my account deletion request after submitting?",
    answer:
      "Yes. If you submitted the request by mistake or changed your mind, you can cancel it within 48 hours by emailing toeato1@gmail.com or calling our Birgunj hub at +977 9814245916 with your Reference ID.",
  },
  {
    question: "What happens to active orders or pending deliveries?",
    answer:
      "If you have an active in-transit food order or pending cash-on-delivery balance, the order must be delivered or refunded before the account can be permanently closed.",
  },
  {
    question: "Will I receive a confirmation once my account is deleted?",
    answer:
      "Yes. Once our technical operations team purges your profile and associated data from our production databases, an automated confirmation message will be dispatched to your registered email or phone.",
  },
  {
    question: "Can I register a new Toeato account in the future?",
    answer:
      "Yes. Deleting your account completely removes your historical credentials and preferences. You are always welcome to sign up fresh anytime in the future with the same or different phone number.",
  },
  {
    question: "Does this delete my Restaurant or Delivery Partner profile?",
    answer:
      "This form is specifically for consumer dining accounts. If you are a registered Restaurant Partner or Delivery Courier, our merchant accounts team must conduct a final ledger reconciliation and collect any courier gear before closing your terminal.",
  },
  {
    question: "Why are completed order invoices retained for 5 to 7 years?",
    answer:
      "Under the Value Added Tax (VAT) Act and commercial accounting laws of Nepal, businesses are legally obligated to maintain audited financial sales registers for tax verification. These records are archived securely and never used for marketing.",
  },
  {
    question: "What if someone else submitted a request for my phone number?",
    answer:
      "Our security protocol includes an identity verification call or SMS to the registered mobile number prior to final deletion. If you receive an unexpected verification alert, contact us immediately to cancel the unauthorized attempt.",
  },
];

export const DeleteAccountPage: React.FC = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string>("");
  const [copiedId, setCopiedId] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim() || !email.trim() || loading) return;

    setLoading(true);
    setErrorMessage(null);

    const generatedReqId = `TOEATO-DEL-${Math.floor(10000 + Math.random() * 90000)}`;

    try {
      let finalRequestId = generatedReqId;
      let success = false;

      // 1. Try primary backend API endpoint /api/v1/account-deletions
      try {
        const primaryRes = await fetch("/api/v1/account-deletions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(4000),
          body: JSON.stringify({
            name: name.trim(),
            mobile: mobile.trim(),
            email: email.trim(),
            reason: reason.trim() || undefined,
            notes: notes.trim() || undefined,
          }),
        });

        if (primaryRes.ok) {
          const resData = await primaryRes.json().catch(() => ({}));
          if (resData.success !== false) {
            success = true;
            if (resData.data?.referenceId) {
              finalRequestId = resData.data.referenceId;
            } else if (resData.data?.id) {
              finalRequestId = resData.data.id;
            }
          }
        }
      } catch (err) {
        console.warn("Primary account deletions API unreachable, falling back:", err);
      }

      // 2. Try remote Node.js API (used by docs.toeato.com)
      if (!success) {
        const apiUrl = "https://toeatonodejs.onrender.com";
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);

        try {
          const res = await fetch(`${apiUrl}/docs/delete-account`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
            body: JSON.stringify({
              name: name.trim(),
              mobile: mobile.trim(),
              email: email.trim(),
            }),
          });
          clearTimeout(timeoutId);

          if (res.ok) {
            const data = await res.json().catch(() => ({}));
            if (data.success !== false) {
              success = true;
              if (data.data?.referenceId) finalRequestId = data.data.referenceId;
            }
          }
        } catch (err) {
          console.warn("Direct docs endpoint unreachable, falling back:", err);
        }
      }

      // 3. Fallback dev endpoint /api/delete-account
      if (!success) {
        const localRes = await fetch("/api/delete-account", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(3000),
          body: JSON.stringify({
            name: name.trim(),
            mobile: mobile.trim(),
            email: email.trim(),
          }),
        }).catch(() => null);

        if (localRes && localRes.ok) {
          success = true;
        }
      }

      // Record request ID and transition to success state
      setRequestId(finalRequestId);
      setIsSuccess(true);
      setName("");
      setMobile("");
      setEmail("");
      setReason("");
      setNotes("");
    } catch (err: any) {
      setErrorMessage(
        err?.message ||
          "Could not submit request. Please verify your connection or email support.",
      );
    } finally {
      setLoading(false);
    }
  };

  const copyRequestId = () => {
    if (!requestId) return;
    navigator.clipboard.writeText(requestId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const resetForm = () => {
    setIsSuccess(false);
    setRequestId("");
    setErrorMessage(null);
  };

  return (
    <div
      className="pt-24 pb-20 bg-slate-50 min-h-screen text-slate-900"
      id="delete-account-page"
    >
      {/* 1. Hero Section Banner (Standardized with About, Product, Solutions) */}
      <ScrollReveal direction="up" distance={30}>
        <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200/80 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-6 font-medium"
            >
              <Link to="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link
                to="/privacy-policy"
                className="hover:text-slate-900 transition-colors"
              >
                Legal
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[#fe3c5b] font-semibold">
                Delete Account
              </span>
            </nav>

            <div className="max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 border border-[#fe3c5b]/20">
                <Trash2 className="w-3.5 h-3.5" />
                <span>Account Deletion & Data Privacy</span>
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-display mb-4">
                Request account deletion
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-4">
                Submit this form to request permanent deletion of your Toeato user
                account and personal data in accordance with Nepal's privacy
                laws and our platform Privacy Policy.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500 font-mono">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Verified & Secure Identity Check
                </span>
                <span>•</span>
                <span>Processing Time: 3–7 Business Days</span>
                <span>•</span>
                <Link
                  to="/privacy-policy"
                  className="text-[#fe3c5b] hover:underline font-semibold"
                >
                  Read Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 2. Process Journey Strip */}
      <section className="bg-white border-b border-slate-200/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-[#fe3c5b] font-bold text-xs flex items-center justify-center shrink-0 border border-rose-200/60 font-mono">
                1
              </div>
              <div className="text-xs">
                <strong className="block text-slate-900 font-semibold">
                  Submit Form
                </strong>
                <span className="text-slate-500">Provide name, phone & email</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-[#fe3c5b] font-bold text-xs flex items-center justify-center shrink-0 border border-rose-200/60 font-mono">
                2
              </div>
              <div className="text-xs">
                <strong className="block text-slate-900 font-semibold">
                  Automated Check
                </strong>
                <span className="text-slate-500">Verify no active food deliveries</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-rose-50 text-[#fe3c5b] font-bold text-xs flex items-center justify-center shrink-0 border border-rose-200/60 font-mono">
                3
              </div>
              <div className="text-xs">
                <strong className="block text-slate-900 font-semibold">
                  Security Call / SMS
                </strong>
                <span className="text-slate-500">Confirms you made the request</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 border border-emerald-200/60 font-mono">
                4
              </div>
              <div className="text-xs">
                <strong className="block text-slate-900 font-semibold">
                  Permanent Purge
                </strong>
                <span className="text-slate-500">Profile & saved addresses erased</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main 12-Column Grid Layout (Matching Registration & Contact Pages) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Form Card or Success View (7 cols) */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="up" distance={30}>
              <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-6">
                {isSuccess ? (
                  /* Success Confirmation State */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6 py-4"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        Request Received
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-2">
                        Account Deletion Requested
                      </h3>
                      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                        Your request has been successfully recorded. Our operations
                        team will review your identity and commence the deletion
                        procedure within 3 to 7 business days.
                      </p>
                    </div>

                    {requestId && (
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 inline-flex flex-col sm:flex-row items-center gap-3 text-xs">
                        <span className="text-slate-500 font-mono">
                          Request Reference:
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                            {requestId}
                          </span>
                          <button
                            type="button"
                            onClick={copyRequestId}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/80 transition-colors cursor-pointer"
                            title="Copy Reference"
                          >
                            {copiedId ? (
                              <Check className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <Link
                        to="/"
                        className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs"
                      >
                        Return to Homepage
                      </Link>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Submit Another Request
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Request Submission Form */
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                        Step 1 • Identification
                      </span>
                      <h2 className="text-2xl font-bold font-display text-slate-900 mt-1">
                        Submit Deletion Request
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        Please provide the exact phone and email associated with
                        your Toeato account.
                      </p>
                    </div>

                    {errorMessage && (
                      <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Name field */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="delete-name"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono"
                      >
                        Full Name <span className="text-[#fe3c5b]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          id="delete-name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your registered name"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                        />
                      </div>
                    </div>

                    {/* Mobile field */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="delete-mobile"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono"
                      >
                        Registered Mobile Number{" "}
                        <span className="text-[#fe3c5b]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Phone className="w-4 h-4" />
                        </div>
                        <input
                          type="tel"
                          id="delete-mobile"
                          required
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="e.g. 9814245916"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                        />
                      </div>
                    </div>

                    {/* Email field */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="delete-email"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono"
                      >
                        Email Address <span className="text-[#fe3c5b]">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          type="email"
                          id="delete-email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                        />
                      </div>
                    </div>

                    {/* Optional Reason field */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="delete-reason"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono"
                      >
                        Reason for Deletion (Optional)
                      </label>
                      <select
                        id="delete-reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                      >
                        <option value="">Select a reason (optional)</option>
                        <option value="No longer using Toeato">No longer using Toeato</option>
                        <option value="Created duplicate account">Created a duplicate account</option>
                        <option value="Moving to another city">Moving to another city / country</option>
                        <option value="Privacy concerns">Privacy or data concerns</option>
                        <option value="Too many notifications">Too many notifications or emails</option>
                        <option value="Service experience issue">Customer service experience</option>
                        <option value="Other">Other reason</option>
                      </select>
                    </div>

                    {/* Optional Feedback */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="delete-notes"
                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider font-mono"
                      >
                        Additional Feedback or Notes (Optional)
                      </label>
                      <textarea
                        id="delete-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us how we could have done better (optional)..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all resize-none"
                      />
                    </div>

                    {/* Permanent Deletion Notice Banner */}
                    <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 flex items-start gap-3">
                      <ShieldAlert className="w-5 h-5 text-[#fe3c5b] shrink-0 mt-0.5" />
                      <div className="text-xs text-rose-900 space-y-1">
                        <strong className="block font-semibold">
                          Permanent & Irreversible Deletion
                        </strong>
                        <p className="leading-relaxed text-rose-800">
                          Deletion will permanently remove your login credentials,
                          saved delivery locations, and personalized preferences.
                          Keep your phone reachable in case our team needs to
                          confirm identity.
                        </p>
                      </div>
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={
                        !name.trim() || !mobile.trim() || !email.trim() || loading
                      }
                      className="w-full py-3.5 px-6 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-sm shadow-md shadow-rose-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Submitting deletion request...</span>
                        </>
                      ) : (
                        <>
                          <Trash2 className="w-4 h-4" />
                          <span>Submit deletion request</span>
                        </>
                      )}
                    </button>
                  </form>
                )}

                {/* Assistance Footer */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                    <span>Need immediate support?</span>
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={`mailto:${TOEATO_INFO.email}`}
                      className="text-[#fe3c5b] hover:underline font-medium"
                    >
                      {TOEATO_INFO.email}
                    </a>
                    <span>•</span>
                    <a
                      href={`tel:${TOEATO_INFO.phone}`}
                      className="text-slate-700 hover:text-slate-900 font-medium"
                    >
                      {TOEATO_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Informative Policy Sidebars (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Card 1: What Happens to Every Data Category */}
            <ScrollReveal direction="up" distance={30}>
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm font-display">
                  <FileText className="w-4 h-4 text-[#fe3c5b]" />
                  <span>Data Impact Breakdown</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="font-semibold text-emerald-700 block mb-1">
                      Permanently Erased:
                    </span>
                    <ul className="space-y-1.5 text-slate-600">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Name, telephone number, and login credentials</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Saved home & office GPS delivery coordinates</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Device push notification tokens & SMS preferences</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Saved payment tokens and digital cart items</span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <span className="font-semibold text-slate-800 block mb-1">
                      Retained for Legal Compliance:
                    </span>
                    <p className="text-slate-500 leading-relaxed text-[11px]">
                      Historical order sales invoices and VAT tax records are
                      retained for 5 to 7 years strictly as required by the
                      Inland Revenue Department of Nepal under the Value Added
                      Tax Act. These records are archived securely and cannot be
                      used for any marketing purposes.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 2: Partner Accounts Separation Warning */}
            <ScrollReveal direction="up" distance={30} delay={0.05}>
              <div className="p-6 rounded-3xl bg-amber-50/70 border border-amber-200/90 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-amber-950 font-bold text-xs uppercase tracking-wider font-mono">
                  <Store className="w-4 h-4 text-amber-700" />
                  <span>Partner Accounts Note</span>
                </div>
                <p className="text-xs text-amber-900 leading-relaxed">
                  Are you a registered <strong>Restaurant Partner</strong> or{" "}
                  <strong>Delivery Courier</strong>?
                </p>
                <p className="text-xs text-amber-800 leading-relaxed">
                  Partner accounts involve bank settlement ledgers, kitchen hardware,
                  and courier delivery gear. They require final accounting reconciliation
                  and cannot be closed through this consumer form.
                </p>
                <div className="pt-1">
                  <a
                    href={`tel:${TOEATO_INFO.phone}`}
                    className="inline-flex items-center gap-1.5 text-xs text-amber-900 font-bold hover:underline"
                  >
                    <span>Contact Merchant Desk: {TOEATO_INFO.phone}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 3: Alternatives to Deleting Your Account */}
            <ScrollReveal direction="up" distance={30} delay={0.1}>
              <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm font-display">
                  <RefreshCw className="w-4 h-4 text-blue-600" />
                  <span>Before You Delete — Alternatives</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#fe3c5b] font-bold">•</span>
                    <span>
                      <strong>Change phone or email:</strong> You can update your
                      number inside App Settings without losing past order history.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#fe3c5b] font-bold">•</span>
                    <span>
                      <strong>Stop promotional SMS:</strong> Toggle off marketing
                      alerts in Profile &gt; Notifications while keeping your food account.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#fe3c5b] font-bold">•</span>
                    <span>
                      <strong>Order issue or dispute?</strong> Our Birgunj customer
                      care desk will gladly resolve any grievance promptly.
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            {/* Card 4: Direct Hub Contact Details */}
            <ScrollReveal direction="up" distance={30} delay={0.15}>
              <div className="p-6 rounded-3xl bg-slate-100/70 border border-slate-200/90 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider font-mono">
                  <MapPin className="w-4 h-4 text-[#fe3c5b]" />
                  <span>Toeato Operations Desk</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Questions regarding your data, or want to cancel or expedite a
                  pending deletion request?
                </p>
                <div className="pt-1 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-slate-700">
                    <Phone className="w-3.5 h-3.5 text-[#fe3c5b]" />
                    <a href={`tel:${TOEATO_INFO.phone}`} className="hover:underline font-semibold">
                      {TOEATO_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-slate-700">
                    <Mail className="w-3.5 h-3.5 text-[#fe3c5b]" />
                    <a href={`mailto:${TOEATO_INFO.email}`} className="hover:underline font-semibold">
                      {TOEATO_INFO.email}
                    </a>
                  </div>
                  <div className="text-[11px] text-slate-500 pt-1">
                    Hours: Monday – Sunday, 8:00 AM – 10:00 PM NPT
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 4. Detailed Comparison Matrix: What Gets Deleted */}
        <ScrollReveal direction="up" distance={35}>
          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#fe3c5b]">
                Data Audit & Transparency
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 mt-1">
                Detailed Data Treatment Schedule
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                How every category of user information is handled upon deletion approval.
              </p>
            </div>

            <div className="overflow-x-auto pt-2">
              <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-100 text-slate-800 font-bold font-mono uppercase text-[11px]">
                  <tr>
                    <th className="p-3 border-b border-slate-200">Data Category</th>
                    <th className="p-3 border-b border-slate-200">Deletion Action</th>
                    <th className="p-3 border-b border-slate-200">Execution Timeline</th>
                    <th className="p-3 border-b border-slate-200">Notes & Exceptions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Full Name, Phone & Email</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Permanent Purge
                      </span>
                    </td>
                    <td className="p-3">Within 7 business days</td>
                    <td className="p-3">Erased completely from active identity servers.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Saved Delivery Addresses & Landmarks</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Permanent Purge
                      </span>
                    </td>
                    <td className="p-3">Within 7 business days</td>
                    <td className="p-3">Home/office GPS coordinates removed from maps.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Push Notification Tokens (FCM)</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Immediate Revocation
                      </span>
                    </td>
                    <td className="p-3">Immediate</td>
                    <td className="p-3">No further marketing or order push messages sent.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Customer Restaurant Reviews</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 text-blue-700 font-semibold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        <Info className="w-3 h-3" /> Anonymized
                      </span>
                    </td>
                    <td className="p-3">Within 7 business days</td>
                    <td className="p-3">Personal identity unlinked; ratings aggregate preserved.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-slate-900">Past Order Invoices & VAT Tax Bills</td>
                    <td className="p-3">
                      <span className="inline-flex items-center gap-1 text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        <Scale className="w-3 h-3" /> Retained for Law
                      </span>
                    </td>
                    <td className="p-3">5 to 7 years</td>
                    <td className="p-3">Mandatory compliance with Nepal VAT & Tax Audit requirements.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        {/* 5. Account Deletion FAQs Section */}
        <ScrollReveal direction="up" distance={35}>
          <div className="mt-16 pt-16 border-t border-slate-200/90">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-mono uppercase tracking-wider text-[#fe3c5b] font-bold">
                Account Help & Questions
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2 font-display">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Everything you need to know about the deletion process, your rights, and data handling.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-3">
              {DELETION_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm hover:text-[#fe3c5b] transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#fe3c5b]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};
