import React, { useEffect, lazy, Suspense, ComponentType } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { SEO } from "./components/SEO";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";

const CHUNK_RELOAD_KEY = "toeato-chunk-reload-attempted";

function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>,
) {
  return lazy(async () => {
    try {
      const mod = await factory();
      try {
        window.sessionStorage.removeItem(CHUNK_RELOAD_KEY);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      return mod;
    } catch (error) {
      const isFetchError =
        error instanceof TypeError &&
        /dynamically imported module|importing a module script|loading chunk/i.test(
          error.message,
        );
      if (isFetchError) {
        try {
          const alreadyReloaded =
            window.sessionStorage.getItem(CHUNK_RELOAD_KEY) === "1";
          if (!alreadyReloaded) {
            window.sessionStorage.setItem(CHUNK_RELOAD_KEY, "1");
            window.location.reload();
            return await new Promise<{ default: T }>(() => {});
          }
        } catch {
          // Fall through to error boundary if sessionStorage is unavailable
        }
      }
      throw error;
    }
  });
}

class RouteErrorBoundary extends React.Component<
  { children: React.ReactNode; resetKey: string },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: { resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="text-xl font-bold text-slate-900 font-display">
            Unable to load this page
          </h1>
          <p className="mt-2 text-sm text-slate-600 max-w-md">
            The page could not be fetched. Please reload to continue.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 px-4 py-2 rounded-lg bg-[#fe3c5b] hover:bg-[#e02847] text-white text-sm font-semibold transition-colors"
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Lazy-loaded heavier routes and non-critical interactive widgets
const ChatbotWidget = lazyWithRetry(() =>
  import("./components/ChatbotWidget").then((m) => ({
    default: m.ChatbotWidget,
  })),
);
const RegistrationPage = lazyWithRetry(() =>
  import("./pages/RegistrationPage").then((m) => ({
    default: m.RegistrationPage,
  })),
);
const PrivacyPolicyPage = lazyWithRetry(() =>
  import("./pages/PrivacyPolicyPage").then((m) => ({
    default: m.PrivacyPolicyPage,
  })),
);
const DeleteAccountPage = lazyWithRetry(() =>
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
            <RouteErrorBoundary resetKey={location.pathname}>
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
                  <Route path="/product" element={<Navigate to="/register" replace />} />
                  <Route path="/products" element={<Navigate to="/register" replace />} />
                  <Route path="/solutions" element={<Navigate to="/" replace />} />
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
            </RouteErrorBoundary>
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
