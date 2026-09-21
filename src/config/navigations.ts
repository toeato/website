import { Bike, Store, Users } from "lucide-react";

export const SOLUTION_ITEMS = [
  {
    title: "For Restaurants",
    desc: "Digital menus, live kitchen queues, and promo vouchers.",
    icon: Store,
    to: "/solutions#restaurants",
  },
  {
    title: "For Delivery Partners",
    desc: "Smart routing, transparent fees, and salary payouts.",
    icon: Bike,
    to: "/solutions#delivery",
  },
  {
    title: "For Food Lovers",
    desc: "Local discoveries, veg/non-veg filters, and live tracking.",
    icon: Users,
    to: "/solutions#customers",
  },
];

export const NAV_ITEMS = [
  { label: "Product", to: "/product" },
  { label: "Solutions", to: "/solutions" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  {
    label: "Partner Registration (Rider & Restaurant)",
    to: "/register",
    showIndicator: true,
    className:
      "col-span-2 px-3 py-2.5 rounded-lg text-sm font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 flex items-center justify-center gap-2",
  },
];

{
  /* <Link
                  to="/simulation"
                  className="col-span-2 px-3 py-2.5 rounded-lg text-sm font-bold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 flex items-center justify-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span>Live Order Simulator (Leaflet & 3D)</span>
                </Link> */
}
