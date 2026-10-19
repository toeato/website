import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ChatbotWidget } from "./components/ChatbotWidget";
import { SEO } from "./components/SEO";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { RegistrationPage } from "./pages/RegistrationPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { DeleteAccountPage } from "./pages/DeleteAccountPage";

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
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global Footer */}
      <Footer />

      {/* Persistent AI Assistant Chatbot Widget */}
      <ChatbotWidget />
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
