import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, Plugin } from "vite";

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
            let role = "rider";
            try {
              const parsed = JSON.parse(body || "{}");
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
                  status: "pending",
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
              let reply = `Toeato is Nepal’s premier unified food delivery platform and restaurant management software suite headquartered in **Birgunj-10, Nepal**.\n\nWe connect diners with 250+ top restaurants with a 21.4-min average delivery time!\n\nVisit **/register** to join as a rider or restaurant partner, or check out **/about** for our full story!`;

              if (
                query.includes("hi") ||
                query.includes("hello") ||
                query.includes("hey") ||
                query.includes("namaste")
              ) {
                reply = `Namaste! 🙏 Welcome to **Toeato**, Nepal's premier food delivery platform & restaurant software suite headquartered in **Birgunj**.\n\nHow can I help you today?\n• 🛵 **Rider Registration & Earnings** (/register?role=rider)\n• 🍳 **Restaurant Onboarding with 0% Listing Fee** (/register?role=restaurant)\n• 👥 **Team & Founders** (/about)\n• 📱 **Customer Mobile App** (Available on Android & iOS)\n• 📞 **Contact Local Hub**: +977 9814245916`;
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
                query.includes("kot") ||
                query.includes("menu")
              ) {
                reply = `### Onboarding Your Restaurant on Toeato 🍳\n\n• **Zero Listing Fee**: 100% free signup with 0 NPR listing charges.\n• **Complimentary Menu Digitization**: Send us photos of your paper menu and we digitize every dish.\n• **Kitchen Order Ticketing (KOT)**: High-decibel audio chimes alert chefs, and prep dials (15m, 20m, 35m) sync with rider arrival.\n• **Weekly Bank Deposits**: Automated settlement to any commercial bank in Nepal (Nabil, Global IME, NIC Asia, etc.).\n\nRegister in under 3 minutes at **/register?role=restaurant**!`;
              } else if (
                query.includes("app") ||
                query.includes("download") ||
                query.includes("ios") ||
                query.includes("android")
              ) {
                reply = `### Toeato Mobile Applications 📱\n\n• **Toeato Food Discovery App**: Available for **Android (Google Play Store)** and **iOS (App Store)** with real-time GPS courier tracking and multi-gateway payments (COD, eSewa, Khalti, Fonepay).\n• **KOT Tablet OS**: Industrial-grade restaurant tablet suite for rapid order acceptance and instant 86/sold-out menu toggling.\n• **Courier App**: Turn-by-turn geospatial dispatch and instant earnings ledger for riders.`;
              } else if (
                query.includes("team") ||
                query.includes("founder") ||
                query.includes("who") ||
                query.includes("leadership")
              ) {
                reply = `### Toeato Leadership & Team 👥\n\nOperated by **Toeato Pvt. Ltd.** from our headquarters in **Adarshnagar, Birgunj, Nepal**.\n\n• **Founders & Management**: Passionate innovators committed to digitizing Nepal's culinary culture and creating dignified tech and courier livelihoods.\n• **Support Desk**: Dedicated local support available Monday to Sunday, 8:00 AM – 10:00 PM NPT at **+977 9814245916** or **toeato1@gmail.com**.\n\nRead our full journey at **/about**!`;
              } else if (
                query.includes("contact") ||
                query.includes("phone") ||
                query.includes("email") ||
                query.includes("address") ||
                query.includes("location") ||
                query.includes("where")
              ) {
                reply = `### Contact Toeato Hub 📞\n\n• **Headquarters**: Main Road, Adarshnagar, Birgunj-10, Parsa, Nepal (Postal Code: 44300)\n• **Phone Support**: **+977 9814245916**\n• **Email**: **toeato1@gmail.com**\n• **Support Hours**: Mon – Sun, 8:00 AM – 10:00 PM NPT\n• **Cities Served**: Birgunj, Pokhara, Kathmandu\n• **Online**: https://toeato.com`;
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
      port: 3000,
      strictPort: true,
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
