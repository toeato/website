import { Clock, Mail, Phone, MapPin, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { CONTACT_INFO } from "../config/contactInfo";
import { ContactForm } from "../components/form/ContactForm";

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen" id="contact-page">
      {/* Header */}
      <ScrollReveal direction="up" distance={30}>
        <section className="py-16 md:py-20 bg-white border-b border-slate-100 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 border border-[#fe3c5b]/20">
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-display text-balance leading-[1.15] sm:leading-[1.1]">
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Company Details */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal direction="up" distance={35}>
              <div className="p-6 sm:p-8 rounded-3xl bg-white text-slate-800 border border-slate-200/90 shadow-sm space-y-6">
                <div>
                  <h3 className="text-xl font-bold font-display text-slate-900">
                    {CONTACT_INFO.name} Headquarters
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {CONTACT_INFO.company} (Registered in{" "}
                    {CONTACT_INFO.address.country})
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
                      <span>{CONTACT_INFO.address.full}</span>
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
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="hover:text-slate-900 text-slate-600 transition-colors"
                      >
                        {CONTACT_INFO.email}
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
                        href={`tel:${CONTACT_INFO.phoneRaw}`}
                        className="hover:text-slate-900 text-slate-600 transition-colors"
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center shrink-0 text-amber-600 border border-amber-100">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <strong className="block text-slate-900 text-xs uppercase tracking-wider font-mono">
                        Support Hours
                      </strong>
                      <span>{CONTACT_INFO.supportHoursFull}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>{CONTACT_INFO.responseSLA}</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Generic Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};
