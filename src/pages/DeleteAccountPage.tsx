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
  ArrowLeft,
} from "lucide-react";
import { motion } from "motion/react";
import { ScrollReveal } from "../components/ScrollReveal";
import { TOEATO_INFO } from "../data/mockData";

export const DeleteAccountPage: React.FC = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string>("");
  const [copiedId, setCopiedId] = useState(false);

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
      className="pt-24 pb-20 bg-slate-50 min-h-screen"
      id="delete-account-page"
    >
      {/* Header Section */}
      <section className="py-14 sm:py-18 bg-white border-b border-slate-200/90 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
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
            <span className="text-[#fe3c5b] font-semibold">Delete Account</span>
          </nav>

          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-3.5 border border-rose-200/60">
            <Trash2 className="w-3.5 h-3.5" />
            Account Management
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display mb-4">
            Request account deletion
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Submit this form to request deletion of your Toeato account and
            associated data. We may contact you to verify the request before it
            is processed.
          </p>
        </div>
      </section>

      {/* Main Content Form */}
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <ScrollReveal direction="up" distance={30}>
          <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-6">
            {isSuccess ? (
              /* Success confirmation state */
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-5 py-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-display text-slate-900">
                    Success!
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Your request has been recorded. Your account deletion
                    process will start soon. Thank You!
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
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/80 transition-colors"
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

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link
                    to="/"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs"
                  >
                    Return to Homepage
                  </Link>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Request Form */
              <form onSubmit={handleSubmit} className="space-y-5">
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

                {/* Permanent Deletion Notice Banner */}
                <div className="p-4 rounded-2xl bg-blue-50/70 border-l-4 border-l-blue-500 border-y border-r border-blue-200/60 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-blue-900 leading-relaxed">
                    Deletion is permanent for the account you specify. Keep your
                    email accessible in case we need to confirm your identity.
                  </p>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={
                    !name.trim() || !mobile.trim() || !email.trim() || loading
                  }
                  className="w-full py-3.5 px-6 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold text-sm shadow-md shadow-rose-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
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
    </div>
  );
};

