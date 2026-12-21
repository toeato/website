import React from "react";
import { CONTACT_INFO } from "../config/contactInfo";
import { ContactForm } from "../components/form/ContactForm";

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-24 pb-16 bg-white min-h-screen" id="contact-page">
      {/* Header */}
      <section className="py-12 md:py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-display">
              Contact
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Questions about an order, the Customer App, delivery areas, or
              general support? Reach out using the details or form below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Direct Company Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1">
              <h2 className="text-lg font-bold font-display text-slate-900">
                {CONTACT_INFO.company}
              </h2>
              <p className="text-xs text-slate-500">
                Registered in {CONTACT_INFO.address.country}
              </p>
            </div>

            <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm">
              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Address
                </dt>
                <dd className="mt-1 text-slate-800">
                  {CONTACT_INFO.address.full}
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-slate-800 hover:text-[#fe3c5b] transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Promotions
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT_INFO.promotionsEmail}`}
                    className="text-slate-800 hover:text-[#fe3c5b] transition-colors"
                  >
                    {CONTACT_INFO.promotionsEmail}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={`tel:${CONTACT_INFO.phoneRaw}`}
                    className="text-slate-800 hover:text-[#fe3c5b] transition-colors tabular-nums"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </dd>
              </div>

              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Support Hours
                </dt>
                <dd className="mt-1 text-slate-800">
                  {CONTACT_INFO.supportHoursFull}
                </dd>
              </div>
            </dl>

            <p className="text-xs text-slate-500">{CONTACT_INFO.responseSLA}</p>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};
