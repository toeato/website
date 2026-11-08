import { useEffect, lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { SEO } from "./components/SEO";

// Lazy-loaded routes and non-critical interactive widgets for optimal initial page-load performance & TBT
const HomePage = lazy(() =>
  import("./pages/HomePage").then((m) => ({ default: m.HomePage })),
);
const ChatbotWidget = lazy(() =>
  import("./components/ChatbotWidget").then((m) => ({
    default: m.ChatbotWidget,
  })),
);
const ProductPage = lazy(() =>
  import("./pages/ProductPage").then((m) => ({ default: m.ProductPage })),
);
const SolutionsPage = lazy(() =>
  import("./pages/SolutionsPage").then((m) => ({ default: m.SolutionsPage })),
);
const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage })),
);
const RegistrationPage = lazy(() =>
  import("./pages/RegistrationPage").then((m) => ({
    default: m.RegistrationPage,
  })),
);
const PrivacyPolicyPage = lazy(() =>
  import("./pages/PrivacyPolicyPage").then((m) => ({
    default: m.PrivacyPolicyPage,
  })),
);
const DeleteAccountPage = lazy(() =>
  import("./pages/DeleteAccountPage").then((m) => ({
    default: m.DeleteAccountPage,
  })),
);

// Scroll to top helper on route transition
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function MainAppLayout() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen font-sans text-slate-900 bg-white selection:bg-[#fe3c5b]/20 selection:text-[#fe3c5b]">
      {/* Route-Specific SEO Metadata & Structured Data (Schema.org JSON-LD) */}
      <SEO />

      {/* Persistent Navigation Bar */}
      <Navbar />

      {/* Animated Page Content Transitions */}
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{
              duration: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex-1 flex flex-col"
          >
            <Suspense
              fallback={
                <div
                  className="min-h-[50vh] flex items-center justify-center"
                  role="status"
                  aria-label="Loading page"
                >
                  <div className="w-8 h-8 border-3 border-[#fe3c5b] border-t-transparent rounded-full animate-spin" />
                </div>
              }
            >
              <Routes location={location}>
                <Route path="/" element={<HomePage />} />
                <Route path="/product" element={<ProductPage />} />
                <Route path="/solutions" element={<SolutionsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/register" element={<RegistrationPage />} />
                <Route
                  path="/partner-registration"
                  element={<RegistrationPage />}
                />
                <Route
                  path="/privacy-policy"
                  element={<PrivacyPolicyPage />}
                />
                <Route
                  path="/privacy"
                  element={<PrivacyPolicyPage />}
                />
                <Route
                  path="/delete_account"
                  element={<DeleteAccountPage />}
                />
                <Route
                  path="/delete-account"
                  element={<DeleteAccountPage />}
                />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global Footer */}
      <Footer />

      {/* Persistent AI Assistant Chatbot Widget (Lazy-loaded with non-blocking fallback) */}
      <Suspense fallback={null}>
        <ChatbotWidget />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <MainAppLayout />
    </Router>
  );
}
