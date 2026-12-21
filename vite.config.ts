import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, Plugin } from "vite";
import { CONTACT_INFO } from "./src/config/contactInfo";

function apiDevMiddleware(): Plugin {
  return {
    name: "api-dev-middleware",
    configureServer(server) {
      // Health check endpoint
      server.middlewares.use("/api/health", (_req, res) => {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(
          JSON.stringify({ status: "ok", timestamp: new Date().toISOString() }),
        );
      });

      // Partner Inquiry endpoints
      const handleContactInquiry = (req: any, res: any) => {
        if (req.method === "POST") {
          let body = "";
          req.on("data", (chunk: any) => {
            body += chunk;
          });
          req.on("end", () => {
            try {
              const parsed = JSON.parse(body || "{}");
              const trimmedName = String(parsed.name || "").trim();
              const trimmedMessage = String(parsed.message || "").trim();
              const rawPhone = String(parsed.phone || "")
                .trim()
                .replace(/[\s\-()]/g, "");
              const normalizedPhone = rawPhone.startsWith("+977")
                ? rawPhone.slice(4)
                : rawPhone.startsWith("977") && rawPhone.length === 13
                  ? rawPhone.slice(3)
                  : rawPhone;

              if (!trimmedName || trimmedName.length < 2) {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json");
                res.end(
                  JSON.stringify({
                    success: false,
                    message: "Please enter your full name",
                  }),
                );
                return;
              }

              if (!/^\d{10}$/.test(normalizedPhone)) {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json");
                res.end(
                  JSON.stringify({
                    success: false,
                    message: "Enter a valid 10-digit mobile number",
                  }),
                );
                return;
              }

              if (!trimmedMessage) {
                res.statusCode = 400;
                res.setHeader("Content-Type", "application/json");
                res.end(
                  JSON.stringify({
                    success: false,
                    message: "Please enter your inquiry message",
                  }),
                );
                return;
              }

              const trackingId = `TOEATO-INQ-${Math.floor(10000 + Math.random() * 90000)}`;
              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  success: true,
                  trackingId,
                  data: {
                    id: trackingId,
                    trackingId,
                    name: trimmedName,
                    phone: normalizedPhone,
                    message: trimmedMessage,
                    status: "new",
                    createdAt: new Date().toISOString(),
                  },
                  message: "Inquiry Received Successfully",
                }),
              );
            } catch {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  success: false,
                  message: "Invalid inquiry request",
                }),
              );
            }
          });
        } else {
          res.statusCode = 405;
          res.end();
        }
      };
      server.middlewares.use("/api/v1/contact-inquiries", handleContactInquiry);
      server.middlewares.use("/api/inquiry", handleContactInquiry);

      // Partner Registration endpoints
      const handlePartnerRegistration = (req: any, res: any) => {
        if (req.method === "POST") {
          let body = "";
          req.on("data", (chunk: any) => {
            body += chunk;
          });
          req.on("end", () => {
            let parsed: Record<string, any> = {};
            let role = "rider";
            try {
              parsed = JSON.parse(body || "{}");
              if (parsed.partnerType) role = parsed.partnerType;
              else if (parsed.role) role = parsed.role;
            } catch {}
            const prefix = role === "restaurant" ? "RES" : "DEL";
            const trackingId = `TOEATO-${prefix}-${Math.floor(10000 + Math.random() * 90000)}`;
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                success: true,
                trackingId,
                data: {
                  id: trackingId,
                  trackingId,
                  partnerType: role,
                  fullName: parsed.fullName,
                  phone: parsed.phone,
                  email: parsed.email,
                  city: parsed.city,
                  address: parsed.address,
                  ...(role === "delivery" || role === "rider"
                    ? {
                        vehicleType: parsed.vehicleType,
                        hasLicense: parsed.hasLicense,
                        licenseNumber: parsed.licenseNumber,
                        hasOwnVehicle: parsed.hasOwnVehicle,
                        preferredShift: parsed.preferredShift,
                        hasSmartphone: parsed.hasSmartphone,
                        isAdult: parsed.isAdult,
                      }
                    : {
                        name: parsed.name,
                        description: parsed.description,
                        ownerName: parsed.ownerName || parsed.fullName,
                        ownerMobile: parsed.ownerMobile || parsed.phone,
                        ownerEmail: parsed.ownerEmail || parsed.email,
                        mobile: parsed.mobile || parsed.phone,
                        street: parsed.street,
                        type: parsed.type,
                        isPureVeg: parsed.isPureVeg,
                        cuisines: parsed.cuisines,
                        openingTime: parsed.openingTime,
                        closingTime: parsed.closingTime,
                        avgPreparationTimeMinutes:
                          parsed.avgPreparationTimeMinutes,
                        deliveryTime: parsed.deliveryTime,
                        minOrderValue: parsed.minOrderValue,
                        minimumOrder: parsed.minimumOrder,
                        ...(parsed.coverImage
                          ? { coverImage: parsed.coverImage }
                          : {}),
                        ...(parsed.menuFile
                          ? {
                              menuFile: parsed.menuFile,
                              menuFileName: parsed.menuFileName,
                              menuFileType: parsed.menuFileType,
                            }
                          : {}),
                      }),
                  status:
                    role === "restaurant" ? "pending_approval" : "pending",
                  createdAt: new Date().toISOString(),
                },
                timestamp: new Date().toISOString(),
              }),
            );
          });
        } else {
          res.statusCode = 405;
          res.end();
        }
      };
      server.middlewares.use(
        "/api/v1/partner-registrations",
        handlePartnerRegistration,
      );
      server.middlewares.use("/api/register", handlePartnerRegistration);

      // Account Deletion endpoints
      const handleAccountDeletion = (req: any, res: any) => {
        if (req.method === "POST") {
          let body = "";
          req.on("data", (chunk: any) => {
            body += chunk;
          });
          req.on("end", () => {
            const chars =
              "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
            let trackingId = "";
            for (let i = 0; i < 20; i++) {
              trackingId += chars.charAt(
                Math.floor(Math.random() * chars.length),
              );
            }
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                success: true,
                message: "Account deletion request received",
                data: {
                  id: trackingId,
                  trackingId,
                  referenceId: trackingId,
                  status: "pending",
                  createdAt: new Date().toISOString(),
                },
              }),
            );
          });
        } else {
          res.statusCode = 405;
          res.end();
        }
      };

      server.middlewares.use(
        "/api/v1/account-deletions",
        handleAccountDeletion,
      );
      server.middlewares.use("/api/delete-account", handleAccountDeletion);

      // Chat API endpoints
      const handleChat = (req: any, res: any) => {
        if (req.method === "POST") {
          let body = "";
          req.on("data", (chunk: any) => {
            body += chunk;
          });
          req.on("end", () => {
            try {
              const { message } = JSON.parse(body || "{}");
              const query = (message || "").toLowerCase();
              let reply = `Toeato is Nepal’s premier unified food delivery platform and restaurant management software suite headquartered in **${CONTACT_INFO.address.city}, ${CONTACT_INFO.address.country}**.\n\nWe connect diners with 150+ top restaurants with a 21.4-min average delivery time!\n\nVisit **/register** to join as a rider or restaurant partner, or check out **/about** for our full story!`;

              if (
                query.includes("hi") ||
                query.includes("hello") ||
                query.includes("hey") ||
                query.includes("namaste")
              ) {
                reply = `Namaste! 🙏 Welcome to **${CONTACT_INFO.name}**, Nepal's premier food delivery platform & restaurant software suite headquartered in **${CONTACT_INFO.address.city}**.\n\nHow can I help you today?\n• 🛵 **Rider Registration & Earnings** (/register?role=rider)\n• 🍳 **Restaurant Onboarding with 0% Listing Fee** (/register?role=restaurant)\n• 👥 **Team & Founders** (/about)\n• 📱 **Customer Mobile App** (Available on Android & iOS)\n• 📞 **Contact Local Hub**: ${CONTACT_INFO.phone}`;
              } else if (
                query.includes("rider") ||
                query.includes("courier") ||
                query.includes("delivery") ||
                query.includes("driver")
              ) {
                reply = `### Becoming a Toeato Delivery Partner 🛵\n\n• **Earnings**: Base trip allowance + per-km distance pay + **100% of customer tips**.\n• **Payouts**: Weekly deposits directly to your **eSewa, Khalti**, or Bank account.\n• **Gear**: Approved couriers receive an insulated thermal backpack, high-vis vest, and smartphone handlebar mount.\n• **Requirements**: Age 18+, valid Nepali driving license, two-wheeler with updated bluebook, and smartphone.\n\nApply online now at **/register?role=rider**!`;
              } else if (
                query.includes("restaurant") ||
                query.includes("merchant") ||
                query.includes("kitchen") ||
                query.includes("menu")
              ) {
                reply = `### Onboarding Your Restaurant on Toeato 🍳\n\n• **Zero Listing Fee**: Free signup with 0 NPR listing charges.\n• **Menu Setup Help**: Send us photos of your paper menu and our team helps list your dishes.\n• **Easy Order Management**: Accept orders on any standard Android phone, tablet, or browser.\n• **Weekly Bank Deposits**: Clear weekly payouts to Nepali commercial banks.\n\nRegister online at **/register?role=restaurant**!`;
              } else if (
                query.includes("app") ||
                query.includes("download") ||
                query.includes("ios") ||
                query.includes("android")
              ) {
                reply = `### Toeato Mobile Applications 📱\n\n• **Toeato Customer App**: Available on **Android (Google Play Store)**, **iOS (App Store)**, and web (**app.toeato.com**) with Cash on Delivery, eSewa, Khalti, ConnectIPS, and Fonepay.\n• **Restaurant Partner Portal**: Manage menus, availability, and incoming orders from any phone, tablet, or browser.\n• **Rider App**: Flexible delivery shifts and clear weekly earnings for riders.`;
              } else if (
                query.includes("team") ||
                query.includes("founder") ||
                query.includes("who") ||
                query.includes("leadership")
              ) {
                reply = `### ${CONTACT_INFO.name} Leadership & Team 👥\n\nOperated by **${CONTACT_INFO.company}** from our headquarters in **${CONTACT_INFO.address.locality}, ${CONTACT_INFO.address.city}, ${CONTACT_INFO.address.country}**.\n\n• **Founders & Management**: Passionate innovators committed to digitizing Nepal's culinary culture and creating dignified tech and courier livelihoods.\n• **Support Desk**: Dedicated local support available ${CONTACT_INFO.supportHoursFull} at **${CONTACT_INFO.phone}** or **${CONTACT_INFO.email}**.\n\nRead our full journey at **/about**!`;
              } else if (
                query.includes("contact") ||
                query.includes("phone") ||
                query.includes("email") ||
                query.includes("address") ||
                query.includes("location") ||
                query.includes("where")
              ) {
                reply = `### Contact ${CONTACT_INFO.name} Hub 📞\n\n• **Headquarters**: ${CONTACT_INFO.address.full}\n• **Phone Support**: **${CONTACT_INFO.phone}**\n• **Email**: **${CONTACT_INFO.email}**\n• **Promotions**: **${CONTACT_INFO.promotionsEmail}**\n• **Support Hours**: ${CONTACT_INFO.supportHoursFull}\n• **Online**: ${CONTACT_INFO.website}`;
              }

              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ reply, source: "api-response" }));
            } catch {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ error: "Invalid request body" }));
            }
          });
        } else {
          res.statusCode = 405;
          res.end();
        }
      };

      server.middlewares.use("/api/v1/chat", handleChat);
      server.middlewares.use("/api/chat", handleChat);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiDevMiddleware()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    server: {
      host: "0.0.0.0",
      strictPort: false,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== "true",
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === "true" ? null : {},
    },
    build: {
      target: "esnext",
      cssCodeSplit: true,
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: {
            "vendor-react": ["react", "react-dom", "react-router-dom"],
            "vendor-redux": ["@reduxjs/toolkit", "react-redux"],
            "vendor-motion": ["motion"],
            "vendor-icons": ["lucide-react"],
          },
        },
      },
    },
  };
});
