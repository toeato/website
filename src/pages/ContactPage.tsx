import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  MessageSquare,
} from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { TOEATO_INFO } from "../data/mockData";

export const ContactPage: React.FC = () => {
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
  const [city, setCity] = useState("Birgunj");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(3000),
        body: JSON.stringify({
          name,
          email,
          phone,
          city,
          subject,
          organization,
          message,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch {
      // Graceful fallback for static environments
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen" id="contact-page">
      {/* Header */}
      <ScrollReveal direction="up" distance={30}>
        <section className="py-16 md:py-20 bg-white border-b border-slate-100 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 border border-[#fe3c5b]/20">
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight font-display">
              Let's grow together on Toeato.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
              Whether you are expanding your restaurant's delivery sales,
              seeking flexible courier earnings, or integrating our POS API—we
              are here to support you.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Main Content Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Company Details */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal direction="up" distance={35}>
              <div className="p-6 sm:p-8 rounded-3xl bg-white text-slate-800 border border-slate-200/90 shadow-sm space-y-6">
                <div>
                  <h3 className="text-xl font-bold font-display text-slate-900">
                    Toeato Headquarters
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Toeato Pvt. Ltd. (Registered in Nepal)
                  </p>
                </div>

                <div className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center shrink-0 text-[#fe3c5b] border border-rose-100">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-xs uppercase tracking-wider font-mono">
                        Location
                      </strong>
                      <span>{TOEATO_INFO.headquarters}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center shrink-0 text-[#fe3c5b] border border-rose-100">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-xs uppercase tracking-wider font-mono">
                        Official Email
                      </strong>
                      <a
                        href={`mailto:${TOEATO_INFO.email}`}
                        className="hover:text-slate-900 text-slate-600 transition-colors"
                      >
                        {TOEATO_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0 text-emerald-600 border border-emerald-100">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-xs uppercase tracking-wider font-mono">
                        Support Hotline
                      </strong>
                      <a
                        href={`tel:${TOEATO_INFO.phone}`}
                        className="hover:text-slate-900 text-slate-600 transition-colors"
                      >
                        {TOEATO_INFO.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>
                    Responses typically provided within 24 business hours.
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Generic Contact Inquiry Form */}
          <div className="lg:col-span-7">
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
                    Have a question, feedback, or business proposal? Complete
                    the form below and our team will get in touch with you.
                  </p>
                </div>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 text-center rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3"
                  >
                    <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-emerald-900">
                      Inquiry Received Successfully
                    </h3>
                    <p className="text-xs text-emerald-700 max-w-md mx-auto leading-relaxed">
                      Thank you,{" "}
                      <strong className="font-semibold">
                        {name || "there"}
                      </strong>
                      . Our team in Birgunj has received your inquiry regarding{" "}
                      <strong className="font-semibold">{subject}</strong> and
                      will reach out to you at {email || phone} within 24
                      business hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Binod Shrestha"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+977 980-0000000"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="binod@example.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          City / Region *
                        </label>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] bg-white"
                        >
                          <option value="Birgunj">
                            Birgunj (Madhesh Province)
                          </option>
                          <option value="Kalaiya">
                            Kalaiya (Bara, Madhesh Province)
                          </option>
                          <option value="Kathmandu">Kathmandu Valley</option>
                          <option value="Pokhara">Pokhara (Gandaki)</option>
                          <option value="Other">Other Region in Nepal</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Inquiry Subject / Topic *
                        </label>
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] bg-white"
                        >
                          <option value="General Inquiry">
                            General Inquiry
                          </option>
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
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Organization / Business Name{" "}
                          <span className="text-slate-400 font-normal">
                            (Optional)
                          </span>
                        </label>
                        <input
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="e.g. Acme Foods or Individual"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Message / Inquiry Details *
                      </label>
                      <textarea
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
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] disabled:opacity-75 text-white font-bold text-xs shadow-md transition-colors"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending Inquiry via API...</span>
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
          </div>
        </div>
      </div>
    </div>
  );
};
