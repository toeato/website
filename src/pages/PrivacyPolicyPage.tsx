import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";

const POLICY_SECTIONS = [
  { id: "scope", label: "Scope" },
  { id: "who", label: "Who We Are" },
  { id: "app-specific", label: "Customer, Delivery & Restaurant Apps" },
  { id: "information-collected", label: "Information We Collect" },
  { id: "refer-and-points", label: "Refer & Earn and Points" },
  { id: "how-we-use", label: "How We Use Data" },
  { id: "permissions", label: "Device Permissions" },
  { id: "sharing", label: "Data Sharing" },
  { id: "security", label: "Security" },
  { id: "retention", label: "Data Retention" },
  { id: "deletion", label: "Account Deletion" },
  { id: "rights", label: "Your Rights" },
  { id: "cookies", label: "Cookies & Storage" },
  { id: "children", label: "Children's Privacy" },
  { id: "compliance", label: "Governing Law" },
  { id: "updates", label: "Policy Updates" },
  { id: "contact", label: "Contact" },
];

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div
      className="pt-24 pb-20 bg-white min-h-screen text-slate-900"
      id="privacy-policy-page"
    >
      {/* Header */}
      <section className="py-12 md:py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-slate-500 mb-4"
          >
            <Link to="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-medium">Privacy Policy</span>
          </nav>

          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-display">
              Privacy policy
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              How {CONTACT_INFO.company} collects, uses, protects, and deletes
              personal information across the Toeato apps and website.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Last updated: December 21, 2026 &middot; Governing law: Nepal
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Table of Contents */}
          <aside className="hidden lg:block lg:col-span-3">
            <nav
              aria-label="Privacy policy sections"
              className="sticky top-28 space-y-1.5 text-xs"
            >
              <p className="font-semibold text-slate-900 mb-3">On this page</p>
              {POLICY_SECTIONS.map((section, idx) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block py-1 text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <span className="tabular-nums text-slate-400 mr-2">
                    {idx + 1}.
                  </span>
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Policy Prose */}
          <main className="lg:col-span-9 max-w-3xl divide-y divide-slate-200 text-sm text-slate-600 leading-relaxed">
            {/* 1. Scope */}
            <section id="scope" className="scroll-mt-28 pb-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                1. Scope
              </h2>
              <p>
                This policy applies to all apps and web services operated by{" "}
                <strong className="text-slate-900">
                  {CONTACT_INFO.company}
                </strong>
                :
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>
                  Toeato Customer App for Android on Google Play (
                  <a
                    href={CONTACT_INFO.apps.userAndroid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-slate-900 underline underline-offset-2 hover:text-[#fe3c5b]"
                  >
                    <span>{CONTACT_INFO.appPackage}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  )
                </li>
                <li>Toeato Customer App for iOS on the Apple App Store</li>
                <li>
                  Web ordering at{" "}
                  <a
                    href={CONTACT_INFO.customerWeb}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-900 underline underline-offset-2 hover:text-[#fe3c5b]"
                  >
                    {CONTACT_INFO.customerWeb.replace(/^https?:\/\//, "")}
                  </a>
                </li>
                <li>
                  This website (
                  {CONTACT_INFO.website.replace(/^https?:\/\//, "")}), including
                  partner registration and account deletion forms
                </li>
                <li>
                  The Toeato Restaurant Partner app, Toeato Delivery Rider
                  mobile app, and internal Admin / Operations dashboards
                </li>
              </ul>
              <p>
                By creating an account, browsing menus, or placing an order, you
                acknowledge the practices described in this policy.
              </p>
            </section>

            {/* 2. Who We Are */}
            <section id="who" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                2. Who We Are
              </h2>
              <p>
                <strong className="text-slate-900">
                  {CONTACT_INFO.company}
                </strong>{" "}
                is registered in {CONTACT_INFO.address.district} District,{" "}
                {CONTACT_INFO.address.country}, and serves as the data
                controller for personal information processed on Toeato.
              </p>
              <p className="text-xs text-slate-500">
                Headquarters: {CONTACT_INFO.address.full} &middot; Phone:{" "}
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="hover:text-slate-900 underline underline-offset-2"
                >
                  {CONTACT_INFO.phone}
                </a>{" "}
                &middot; Email:{" "}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-slate-900 underline underline-offset-2"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </section>

            {/* 3. App-Specific Functionality & Data */}
            <section id="app-specific" className="scroll-mt-28 py-9 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                3. Customer, Delivery &amp; Restaurant Apps
              </h2>
              <p>
                Toeato operates dedicated applications for each role in our
                marketplace. Depending on which app you use, we process
                role-specific operational data:
              </p>
              <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Customer App (Toeato)
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600 space-y-1.5">
                    <p>
                      Supports phone OTP and email/password login, saved
                      delivery addresses with map pins, browsing local
                      restaurants and product variants, applying promotions and
                      coupons, paying via Cash on Delivery or digital wallets
                      (eSewa, Khalti, Fonepay), adding optional rider tips
                      (100% passed to your delivery partner), tracking live
                      rider ETAs, chatting with your assigned rider, rating or
                      liking restaurants/dishes/riders, and receiving
                      deep-linked order notifications. Basic profile and
                      preference data may be cached locally on your device for
                      faster app startup.
                    </p>
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Delivery Partner App
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600 space-y-1.5">
                    <p>
                      Processes rider verification details (identity, vehicle,
                      driving license, shift), active duty status, real-time
                      GPS coordinates streamed over secure connections for live
                      order assignment and customer ETA tracking, order pickup
                      and delivery completion timestamps, Cash on Delivery (COD)
                      collection and settlement ledger balances, 100% rider tip
                      earnings, delivery duration/performance statistics, and
                      in-app customer chat.
                    </p>
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Restaurant Partner App
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600 space-y-1.5">
                    <p>
                      Processes outlet profile and verification details (store
                      name, address, map coordinates, cuisines, food type,
                      opening/closing hours, cover image, and menu), product and
                      variant catalogs, restaurant-funded offers and promotion
                      participation, incoming Kitchen Order Ticket (KOT)
                      acceptance and preparation status, commission and payout
                      settlement ledgers, and customer ratings/likes.
                    </p>
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Website &amp; Operations
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600 space-y-1.5">
                    <p>
                      Processes partner onboarding leads (including restaurant
                      map pin coordinates), contact inquiries, online account
                      deletion requests, and role-based operations/settlement
                      workflows.
                    </p>
                  </dd>
                </div>
              </dl>
            </section>

            {/* 4. Information We Collect */}
            <section
              id="information-collected"
              className="scroll-mt-28 py-9 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900 font-display">
                4. Information We Collect
              </h2>
              <p>
                We collect only what is needed to fulfill food orders, support
                rewards, coordinate delivery riders, and keep accounts secure.
              </p>
              <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Identity &amp; contact
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Name, verified mobile number (for OTP login), email address
                    (optional, for invoices and notices), and optional profile
                    photo.
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Delivery &amp; location
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Saved delivery addresses, drop-off instructions, selected
                    city, and approximate or precise GPS location while using
                    the app or during active deliveries.
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Orders &amp; payments
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Items ordered, cooking notes, order reference IDs, itemized
                    totals, VAT and delivery fees, payment method (Cash on
                    Delivery, eSewa, Khalti, ConnectIPS, or Fonepay), and
                    payment confirmation status.
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Referrals &amp; rewards
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Referral codes or links used, referrer-to-referee links,
                    prior order eligibility, eligible item totals (excluding
                    delivery charges and tips), referral credits and reward
                    points earned, balance, redemption history, and adjustments
                    for cancelled or refunded orders.
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Reviews, likes &amp; chat
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Ratings, reviews, and favourite/like actions on restaurants,
                    dishes, and delivery partners, as well as real-time order
                    chat messages between customers, riders, and support.
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Partner submissions
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    If you apply through{" "}
                    <Link
                      to="/register"
                      className="text-slate-900 underline underline-offset-2 hover:text-[#fe3c5b]"
                    >
                      Partner Registration
                    </Link>
                    , we collect applicant contact details, restaurant map
                    coordinates, banner images, optional menu PDFs or images,
                    and rider vehicle or license eligibility information.
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Device &amp; technical
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Device model, operating system, app version, IP address,
                    push notification tokens (FCM), and crash or performance
                    logs.
                  </dd>
                </div>
              </dl>
            </section>

            {/* 5. Refer & Earn and Order Reward Points */}
            <section
              id="refer-and-points"
              className="scroll-mt-28 py-9 space-y-4"
            >
              <h2 className="text-lg font-bold text-slate-900 font-display">
                5. Refer &amp; Earn and Order Reward Points
              </h2>
              <p>
                Toeato offers referral credits and order reward points{" "}
                <strong className="text-slate-900">
                  exclusively to Customer accounts
                </strong>{" "}
                (delivery partner and restaurant accounts do not earn loyalty
                or referral points). Below are the current program terms and how
                related data is handled:
              </p>

              <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm">
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Refer &amp; Earn
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600 space-y-1.5">
                    <p>
                      To generate a unique referral code, you must have a
                      minimum of <strong className="text-slate-900">Rs 1,000</strong>{" "}
                      in prior orders. When another user applies your referral
                      code, both you and that user receive{" "}
                      <strong className="text-slate-900">
                        10 referral credits
                      </strong>{" "}
                      (1 referral credit = Rs 1, totaling Rs 10 each).
                    </p>
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Order reward points
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600 space-y-1.5">
                    <p>
                      On each order, you earn{" "}
                      <strong className="text-slate-900">
                        1% of the item total only
                      </strong>
                      —delivery charges and tips are excluded. For example, if
                      your payable amount is Rs 150 (Rs 100 item total + Rs 35
                      delivery charge + Rs 15 tip), reward points are calculated
                      only on the Rs 100 item total, giving you Rs 1 in reward
                      points.
                    </p>
                  </dd>
                </div>
                <div className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-semibold text-slate-900">
                    Using credits &amp; points
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Both referral credits and order reward points can be
                    redeemed while ordering with{" "}
                    <strong className="text-slate-900">
                      no minimum order value
                    </strong>
                    , and both can be used together on the same order.
                  </dd>
                </div>
              </dl>

              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>
                  <strong className="text-slate-900">
                    Privacy &amp; attribution:
                  </strong>{" "}
                  When a referral code is applied, we link the two accounts
                  solely to verify eligibility and issue credits. Neither user
                  sees the other&apos;s phone number, address, or order details.
                </li>
                <li>
                  <strong className="text-slate-900">
                    Adjustments &amp; abuse prevention:
                  </strong>{" "}
                  We record credits, points, redemptions, and reversals for
                  cancelled or refunded orders, and may use phone numbers, order
                  status, and basic device or IP signals to detect duplicate
                  accounts, self-referrals, or misuse.
                </li>
                <li>
                  <strong className="text-slate-900">
                    Account deletion &amp; re-registration:
                  </strong>{" "}
                  When your account is permanently deleted, your referral code,
                  unredeemed referral credits, and order reward points are
                  removed and cannot be restored. To prevent repeat abuse, we
                  retain a minimal, restricted record indicating that a mobile
                  number or email address has already used the referral program.
                  If you later recreate an account using the same mobile number
                  or email address, the new account will not be eligible to use
                  another referral code.
                </li>
              </ul>
            </section>

            {/* 6. How We Use Data */}
            <section id="how-we-use" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                6. How We Use Information
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>
                  Fulfill food orders, send items to restaurant kitchens, and
                  dispatch nearby delivery riders.
                </li>
                <li>
                  Credit, track, adjust, and redeem Refer &amp; Earn rewards and
                  order-total loyalty points.
                </li>
                <li>
                  Send order status notifications, OTP logins, and essential
                  account updates via SMS or push notifications.
                </li>
                <li>
                  Provide customer support and resolve delivery, refund,
                  or reward inquiries.
                </li>
                <li>
                  Prevent fake orders, duplicate accounts, referral abuse, and
                  payment fraud.
                </li>
                <li>
                  Meet Nepal tax, VAT, and accounting record-keeping rules.
                </li>
              </ul>
            </section>

            {/* 7. Device Permissions */}
            <section id="permissions" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                7. Device Permissions
              </h2>
              <p>
                You can grant or revoke any permission at any time in your
                device settings:
              </p>
              <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm">
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-mono text-xs font-semibold text-slate-900">
                    Location
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    In the Customer app, used while active to show nearby
                    restaurants and set delivery pins. In the Delivery Partner
                    app, used while on duty and during active deliveries to
                    assign orders, compute live ETAs, and share delivery
                    progress.
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-mono text-xs font-semibold text-slate-900">
                    Notifications
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Used for order updates, rider arrival alerts, and optional
                    reward or offer notices.
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-mono text-xs font-semibold text-slate-900">
                    Phone (optional)
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Enables calling your assigned rider or support directly from
                    the order screen.
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-4 font-mono text-xs font-semibold text-slate-900">
                    Files &amp; photos
                  </dt>
                  <dd className="sm:col-span-8 text-slate-600">
                    Accessed only when you explicitly choose a profile photo,
                    restaurant banner image, or optional menu PDF/image.
                  </dd>
                </div>
              </dl>
              <p className="text-xs text-slate-500">
                Toeato never accesses your camera, microphone, or photo library
                in the background.
              </p>
            </section>

            {/* 8. Data Sharing */}
            <section id="sharing" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                8. Data Sharing &amp; Third Parties
              </h2>
              <p className="text-slate-900 font-medium">
                We do not sell, rent, or trade your personal information or
                phone number to advertisers or data brokers.
              </p>
              <p>
                We share data only as needed with the following parties to
                operate the service:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>
                  <strong className="text-slate-900">
                    Restaurant partners:
                  </strong>{" "}
                  Order items, first name, and preparation notes needed to
                  prepare your meal.
                </li>
                <li>
                  <strong className="text-slate-900">Delivery riders:</strong>{" "}
                  Delivery address, contact number for handover, and payable
                  amount on Cash on Delivery orders.
                </li>
                <li>
                  <strong className="text-slate-900">Payment providers:</strong>{" "}
                  eSewa, Khalti, ConnectIPS, and Fonepay process digital
                  payments directly within their own secure systems.
                </li>
                <li>
                  <strong className="text-slate-900">
                    Cloud infrastructure:
                  </strong>{" "}
                  Hosting, database, and push-notification services (including
                  Google Cloud / Firebase) protected by encryption and access
                  controls.
                </li>
              </ul>
            </section>

            {/* 9. Security */}
            <section id="security" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                9. Security &amp; Data Safety
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>
                  All traffic between the apps, website, and servers is
                  encrypted in transit via HTTPS (TLS).
                </li>
                <li>
                  Stored account and order records are encrypted at rest on
                  managed cloud infrastructure.
                </li>
                <li>
                  Access to support and operational tools is limited to
                  authorized staff using role-based access controls and activity
                  logging.
                </li>
                <li>
                  You can request permanent account and data deletion online at
                  any time.
                </li>
              </ul>
            </section>

            {/* 10. Data Retention */}
            <section id="retention" className="scroll-mt-28 py-9 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                10. Data Retention
              </h2>
              <div className="overflow-x-auto border-y border-slate-200">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                      <th className="py-3 pr-4 font-semibold">Category</th>
                      <th className="py-3 px-4 font-semibold">Period</th>
                      <th className="py-3 pl-4 font-semibold">Reason</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="py-3 pr-4 font-medium text-slate-900">
                        Profile &amp; saved addresses
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        While account is active
                      </td>
                      <td className="py-3 pl-4">
                        Removed upon verified account deletion.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-slate-900">
                        Referrals &amp; reward points
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        While account is active
                      </td>
                      <td className="py-3 pl-4">
                        Balances and codes are deleted with your account. A
                        minimal record of mobile number/email referral usage is
                        retained solely to prevent reusing referral codes after
                        re-registration.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-slate-900">
                        Completed invoices &amp; VAT records
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        5 to 7 years
                      </td>
                      <td className="py-3 pl-4">
                        Required under Nepal VAT and accounting laws.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-slate-900">
                        Support messages &amp; call logs
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        90 to 180 days
                      </td>
                      <td className="py-3 pl-4">
                        Order issue resolution and quality review.
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-slate-900">
                        Device push tokens
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        Until logout or uninstall
                      </td>
                      <td className="py-3 pl-4">
                        Invalidated immediately upon account deletion.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 11. Account Deletion */}
            <section id="deletion" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                11. Account Deletion
              </h2>
              <p>
                You can request permanent deletion of your Toeato customer
                account at any time. Verified requests are typically completed
                within 3 to 7 business days, after which your profile, login
                credentials, saved addresses, referral link, and active points
                balance are removed from active systems. Only legally required
                tax/VAT invoice records and a minimal mobile number/email flag
                for already-used referral eligibility are retained.
              </p>
              <div className="pt-1">
                <Link
                  to={CONTACT_INFO.deleteAccount}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#fe3c5b] hover:underline"
                >
                  <span>Go to Delete Account form</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </section>

            {/* 12. Your Rights */}
            <section id="rights" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                12. Your Rights &amp; Choices
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                <li>
                  <strong className="text-slate-900">Access:</strong> Request a
                  summary of your profile, past orders, and reward points
                  history.
                </li>
                <li>
                  <strong className="text-slate-900">Correction:</strong> Update
                  your name, saved addresses, and contact details in the app.
                </li>
                <li>
                  <strong className="text-slate-900">Deletion:</strong> Request
                  permanent removal of your account via{" "}
                  <Link
                    to={CONTACT_INFO.deleteAccount}
                    className="text-slate-900 underline underline-offset-2 hover:text-[#fe3c5b]"
                  >
                    /delete_account
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-slate-900">Notifications:</strong> Turn
                  off promotional alerts in your app or device settings.
                </li>
              </ul>
            </section>

            {/* 13. Cookies & Storage */}
            <section id="cookies" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                13. Cookies &amp; Local Storage
              </h2>
              <p>
                On our website and web ordering app (
                {CONTACT_INFO.customerWeb.replace(/^https?:\/\//, "")}), we use
                essential cookies and local storage only to keep you signed in,
                save your selected address and cart, and maintain reliable page
                performance. We do not use cross-site advertising cookies.
              </p>
            </section>

            {/* 14. Children's Privacy */}
            <section id="children" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                14. Children's Privacy
              </h2>
              <p>
                Toeato is intended for general audiences and is not directed to
                children under 13. We do not knowingly collect personal
                information from children under 13; if any such data is
                identified, we will promptly remove it.
              </p>
            </section>

            {/* 15. Governing Law */}
            <section id="compliance" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                15. Governing Law &amp; Compliance
              </h2>
              <p>
                Toeato operates under the laws of Nepal, including the
                Individual Privacy Act, 2075, the Electronic Transactions Act,
                2063, and the Consumer Protection Act, 2075.
              </p>
            </section>

            {/* 16. Policy Updates */}
            <section id="updates" className="scroll-mt-28 py-9 space-y-3">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                16. Policy Updates
              </h2>
              <p>
                We may update this policy when features, legal requirements, or
                reward programs change. The &ldquo;Last updated&rdquo; date at
                the top of this page reflects the latest revision. For major
                changes, we will notify users inside the app or by SMS before
                they take effect.
              </p>
            </section>

            {/* 17. Contact */}
            <section id="contact" className="scroll-mt-28 pt-9 space-y-4">
              <h2 className="text-lg font-bold text-slate-900 font-display">
                17. Contact
              </h2>
              <p>
                For privacy questions, data access requests, or complaints,
                contact our team in {CONTACT_INFO.address.city}:
              </p>
              <dl className="divide-y divide-slate-100 border-y border-slate-200 text-sm">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <dt className="sm:col-span-4 text-slate-500">Email</dt>
                  <dd className="sm:col-span-8">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-slate-900 hover:text-[#fe3c5b] transition-colors"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <dt className="sm:col-span-4 text-slate-500">Phone</dt>
                  <dd className="sm:col-span-8">
                    <a
                      href={`tel:${CONTACT_INFO.phoneRaw}`}
                      className="text-slate-900 hover:text-[#fe3c5b] transition-colors tabular-nums"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <dt className="sm:col-span-4 text-slate-500">
                    Support Hours
                  </dt>
                  <dd className="sm:col-span-8 text-slate-800">
                    {CONTACT_INFO.supportHoursFull}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1">
                  <dt className="sm:col-span-4 text-slate-500">Address</dt>
                  <dd className="sm:col-span-8 text-slate-800">
                    {CONTACT_INFO.address.full}
                  </dd>
                </div>
              </dl>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};
