import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Bike,
  Store,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  Upload,
  FileText,
  MapPin,
  Phone,
  Mail,
  Sparkles,
  ChevronDown,
  Copy,
  Check,
} from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { TOEATO_INFO } from "../data/mockData";
import { RestaurantLocationPicker } from "../components/RestaurantLocationPicker";
import { RESTAURANT_FAQS, RIDER_FAQS } from "../data/faqs";

type PartnerRole = "rider" | "restaurant";

interface RiderFormData {
  fullName: string;
  phone: string;
  altPhone: string;
  email: string;
  dob: string;
  gender: string;
  city: string;
  address: string;
  vehicleType: string;
  vehiclePlate: string;
  licenseNumber: string;
  citizenshipNumber: string;
  shiftPreference: string;
  previousExperience: string;
  payoutMethod: string;
  payoutAccountNumber: string;
  accountHolderName: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  licenseDocName?: string;
  bluebookDocName?: string;
  citizenshipDocName?: string;
  agreeTerms: boolean;
  agreeBackgroundCheck: boolean;
}

interface RestaurantFormData {
  restaurantName: string;
  legalEntityName: string;
  contactPerson: string;
  contactRole: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  wardNumber: string;
  latitude?: number | null;
  longitude?: number | null;
  operatingModel: string;
  cuisines: string[];
  estimatedDailyOrders: string;
  outletsCount: string;
  dietaryType: string;
  hasKOTDevice: string;
  panVatNumber: string;
  payoutMethod: string;
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
  menuDocName?: string;
  panDocName?: string;
  exteriorDocName?: string;
  agreeMerchantTerms: boolean;
  agreeHygieneStandards: boolean;
}

const NEPAL_CITIES = [
  "Birgunj (Madhesh Province)",
  "Kalaiya (Bara, Madhesh Province)",
  "Kathmandu Valley (Kathmandu, Lalitpur, Bhaktapur)",
  "Pokhara (Gandaki Province)",
  "Hetauda (Bagmati Province)",
  "Janakpur (Madhesh Province)",
  "Chitwan / Bharatpur",
  "Other City in Nepal",
];

const CUISINE_OPTIONS = [
  "Momo & Fast Food",
  "Newari Specialties",
  "Thakali Khana Sets",
  "Biryani & Mughlai",
  "Continental & Cafe",
  "Pizza, Burgers & Bakery",
  "Pure Vegetarian & Sweets",
  "Chinese & Pan-Asian",
  "Traditional Nepali Khaja",
];

export const RegistrationPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRoleParam = searchParams.get("role");
  const [activeRole, setActiveRole] = useState<PartnerRole>(
    initialRoleParam === "restaurant" ? "restaurant" : "rider",
  );

  // Sync role with URL query param
  const handleRoleChange = (role: PartnerRole) => {
    setActiveRole(role);
    setSearchParams({ role });
    setStep(1);
    setSubmissionSuccess(false);
    setErrors({});
    setTouched({});
  };

  useEffect(() => {
    if (initialRoleParam === "restaurant") {
      setActiveRole("restaurant");
    } else if (
      initialRoleParam === "rider" ||
      initialRoleParam === "delivery"
    ) {
      setActiveRole("rider");
    }
  }, [initialRoleParam]);

  // Multi-step form state
  const [step, setStep] = useState<number>(1);
  const totalSteps = 3;

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [trackingId, setTrackingId] = useState("");
  const [copiedTracking, setCopiedTracking] = useState(false);

  // Rider Form Data
  const [riderForm, setRiderForm] = useState<RiderFormData>({
    fullName: "",
    phone: "",
    altPhone: "",
    email: "",
    dob: "",
    gender: "male",
    city: "Birgunj (Madhesh Province)",
    address: "",
    vehicleType: "Motorcycle / Motorbike",
    vehiclePlate: "",
    licenseNumber: "",
    citizenshipNumber: "",
    shiftPreference: "Full-Time (Lunch & Dinner)",
    previousExperience: "Yes - Have worked with delivery/courier before",
    payoutMethod: "eSewa / Digital Wallet",
    payoutAccountNumber: "",
    accountHolderName: "",
    emergencyContactName: "",
    emergencyContactPhone: "",
    licenseDocName: "",
    bluebookDocName: "",
    citizenshipDocName: "",
    agreeTerms: false,
    agreeBackgroundCheck: false,
  });

  // Restaurant Form Data
  const [restaurantForm, setRestaurantForm] = useState<RestaurantFormData>({
    restaurantName: "",
    legalEntityName: "",
    contactPerson: "",
    contactRole: "Owner / Proprietor",
    phone: "",
    email: "",
    city: "Birgunj (Madhesh Province)",
    address: "",
    wardNumber: "10",
    latitude: 27.0135,
    longitude: 84.8777,
    operatingModel: "Dine-in + Takeaway Delivery",
    cuisines: ["Momo & Fast Food", "Traditional Nepali Khaja"],
    estimatedDailyOrders: "20 - 50 orders / day",
    outletsCount: "1 Outlet",
    dietaryType: "Standard Multi-Cuisine (Veg & Non-Veg)",
    hasKOTDevice: "Yes, have Android tablet or smartphone",
    panVatNumber: "",
    payoutMethod: "Commercial Bank Account (Direct Transfer)",
    bankName: "",
    accountNumber: "",
    accountHolderName: "",
    menuDocName: "",
    panDocName: "",
    exteriorDocName: "",
    agreeMerchantTerms: false,
    agreeHygieneStandards: false,
  });

  // Form Validation and Touched state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Real-time single field validation for Rider Form
  const validateRiderField = (
    field: keyof RiderFormData,
    value: any,
    currentForm: RiderFormData,
  ): string => {
    switch (field) {
      case "fullName": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Full legal name is required";
        if (val.length < 3) return "Name must be at least 3 characters";
        if (!/^[a-zA-Z\s.'-]+$/.test(val))
          return "Name should only contain letters and spaces";
        return "";
      }
      case "phone": {
        const val = (value ?? "").toString().replace(/[\s-]/g, "");
        if (!val) return "Valid 10-digit mobile number is required";
        if (!/^(\+977)?[9][678]\d{8}$/.test(val)) {
          return "Enter a valid Nepali mobile number (e.g. 98XXXXXXXX or 97XXXXXXXX)";
        }
        return "";
      }
      case "altPhone": {
        const val = (value ?? "").toString().replace(/[\s-]/g, "");
        if (!val) return ""; // Optional
        if (!/^(\+977)?[9][678]\d{8}$/.test(val)) {
          return "Enter a valid Nepali mobile number or leave empty";
        }
        const cleanPrimary = currentForm.phone.replace(/[\s-]/g, "");
        if (cleanPrimary && val === cleanPrimary) {
          return "Alternate number cannot be identical to primary mobile number";
        }
        return "";
      }
      case "email": {
        const val = (value ?? "").toString().trim();
        if (!val) return ""; // Optional
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          return "Please enter a valid email address";
        }
        return "";
      }
      case "dob": {
        if (!value) return "Date of birth is required for courier compliance";
        const birthDate = new Date(value);
        if (isNaN(birthDate.getTime()))
          return "Please enter a valid date of birth";
        const today = new Date();
        if (birthDate > today) return "Date of birth cannot be in the future";
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        if (age < 18)
          return "Courier partners must be at least 18 years of age";
        if (age > 75) return "Please verify the date of birth entered";
        return "";
      }
      case "city": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Please select your operating city / hub";
        return "";
      }
      case "address": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Current residential address is required";
        if (val.length < 5)
          return "Address must include tole/ward details (min 5 characters)";
        return "";
      }
      case "vehicleType": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Please select a vehicle type";
        return "";
      }
      case "vehiclePlate": {
        if (currentForm.vehicleType !== "Bicycle") {
          const val = (value ?? "").toString().trim();
          if (!val) return "Vehicle plate / registration number is required";
          if (val.length < 4)
            return "Enter a valid registration number (e.g., Na 52 Pa 8412)";
        }
        return "";
      }
      case "licenseNumber": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Driving license number is required";
        if (val.length < 5)
          return "Driving license number must be at least 5 characters";
        return "";
      }
      case "citizenshipNumber": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Citizenship or National ID number is required";
        if (val.length < 4) return "Please enter valid citizenship/NID number";
        return "";
      }
      case "payoutAccountNumber": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Payout wallet or bank account number is required";
        const cleanVal = val.replace(/[\s-]/g, "");
        if (
          currentForm.payoutMethod.includes("eSewa") ||
          currentForm.payoutMethod.includes("Khalti")
        ) {
          if (!/^9[678]\d{8}$/.test(cleanVal)) {
            return "Digital wallet ID must be a 10-digit mobile number starting with 98 or 97";
          }
        } else {
          if (cleanVal.length < 8)
            return "Bank account number must be at least 8 digits";
        }
        return "";
      }
      case "emergencyContactName": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Emergency contact name is required";
        if (val.length < 2)
          return "Emergency contact name must be at least 2 characters";
        return "";
      }
      case "emergencyContactPhone": {
        const val = (value ?? "").toString().replace(/[\s-]/g, "");
        if (!val) return "Emergency contact phone number is required";
        if (!/^(\+977)?[9][678]\d{8}$/.test(val)) {
          return "Enter a valid 10-digit Nepali mobile number";
        }
        const cleanRiderPhone = currentForm.phone.replace(/[\s-]/g, "");
        if (cleanRiderPhone && val === cleanRiderPhone) {
          return "Emergency contact number must be different from your own phone";
        }
        return "";
      }
      case "agreeTerms": {
        if (!value)
          return "You must agree to the Toeato courier partner guidelines";
        return "";
      }
      case "agreeBackgroundCheck": {
        if (!value) return "You must acknowledge the verification agreement";
        return "";
      }
      default:
        return "";
    }
  };

  // Real-time single field validation for Restaurant Form
  const validateRestaurantField = (
    field: keyof RestaurantFormData,
    value: any,
    currentForm: RestaurantFormData,
  ): string => {
    switch (field) {
      case "restaurantName": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Restaurant or kitchen display name is required";
        if (val.length < 2)
          return "Restaurant name must be at least 2 characters";
        return "";
      }
      case "contactPerson": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Primary contact person name is required";
        if (val.length < 2)
          return "Contact person name must be at least 2 characters";
        return "";
      }
      case "phone": {
        const val = (value ?? "").toString().replace(/[\s-]/g, "");
        if (!val) return "Official contact mobile number is required";
        if (!/^(\+977)?[9][678]\d{8}$/.test(val)) {
          return "Enter a valid Nepali mobile number (e.g. 98XXXXXXXX or 97XXXXXXXX)";
        }
        return "";
      }
      case "email": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Business email address is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          return "Please enter a valid email address (e.g. contact@kitchen.com)";
        }
        return "";
      }
      case "city": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Operational city / zone is required";
        return "";
      }
      case "wardNumber": {
        const val = (value ?? "").toString().trim();
        if (val) {
          const num = parseInt(val.replace(/\D/g, ""), 10);
          if (isNaN(num) || num < 1 || num > 35) {
            return "Ward number should be between 1 and 35";
          }
        }
        return "";
      }
      case "address": {
        const val = (value ?? "").toString().trim();
        if (!val)
          return "Physical restaurant address and landmark are required";
        if (val.length < 5)
          return "Please specify street, tole, or landmark (min 5 characters)";
        return "";
      }
      case "cuisines": {
        if (!value || !Array.isArray(value) || value.length === 0) {
          return "Select at least one cuisine specialty";
        }
        return "";
      }
      case "panVatNumber": {
        const val = (value ?? "").toString().trim().replace(/\D/g, "");
        if (!val) return "PAN or VAT number is required for IRD tax compliance";
        if (val.length !== 9)
          return "Nepal IRD PAN/VAT registration must be exactly 9 digits";
        return "";
      }
      case "bankName": {
        const val = (value ?? "").toString().trim();
        if (!val) return "Settlement bank name is required for payouts";
        return "";
      }
      case "accountNumber": {
        const val = (value ?? "").toString().trim();
        if (!val)
          return "Bank account number or wallet ID is required for settlement";
        if (val.length < 8)
          return "Account number must be at least 8 characters";
        return "";
      }
      case "agreeMerchantTerms": {
        if (!value)
          return "You must agree to the Toeato merchant platform terms";
        return "";
      }
      case "agreeHygieneStandards": {
        if (!value)
          return "You must confirm adherence to food safety & hygiene standards";
        return "";
      }
      default:
        return "";
    }
  };

  // Real-time Change & Blur Handlers for Rider
  const handleRiderChange = (field: keyof RiderFormData, value: any) => {
    setRiderForm((prev) => {
      const next = { ...prev, [field]: value };
      if (touched[field]) {
        const errorMsg = validateRiderField(field, value, next);
        setErrors((prevErrors) => {
          const updated = { ...prevErrors };
          if (errorMsg) {
            updated[field] = errorMsg;
          } else {
            delete updated[field];
          }
          return updated;
        });
      }
      return next;
    });
  };

  const handleRiderBlur = (field: keyof RiderFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errorMsg = validateRiderField(field, riderForm[field], riderForm);
    setErrors((prevErrors) => {
      const updated = { ...prevErrors };
      if (errorMsg) {
        updated[field] = errorMsg;
      } else {
        delete updated[field];
      }
      return updated;
    });
  };

  // Real-time Change & Blur Handlers for Restaurant
  const handleRestaurantChange = (
    field: keyof RestaurantFormData,
    value: any,
  ) => {
    setRestaurantForm((prev) => {
      const next = { ...prev, [field]: value };
      if (touched[field]) {
        const errorMsg = validateRestaurantField(field, value, next);
        setErrors((prevErrors) => {
          const updated = { ...prevErrors };
          if (errorMsg) {
            updated[field] = errorMsg;
          } else {
            delete updated[field];
          }
          return updated;
        });
      }
      return next;
    });
  };

  const handleRestaurantBlur = (field: keyof RestaurantFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errorMsg = validateRestaurantField(
      field,
      restaurantForm[field],
      restaurantForm,
    );
    setErrors((prevErrors) => {
      const updated = { ...prevErrors };
      if (errorMsg) {
        updated[field] = errorMsg;
      } else {
        delete updated[field];
      }
      return updated;
    });
  };

  // Step Validation on Submit or Next Step
  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    const newlyTouched: Record<string, boolean> = {};

    if (activeRole === "rider") {
      const step1Fields: (keyof RiderFormData)[] = [
        "fullName",
        "phone",
        "altPhone",
        "city",
        "dob",
        "address",
      ];
      const step2Fields: (keyof RiderFormData)[] = [
        "vehicleType",
        "vehiclePlate",
        "licenseNumber",
        "citizenshipNumber",
      ];
      const step3Fields: (keyof RiderFormData)[] = [
        "payoutAccountNumber",
        "emergencyContactName",
        "emergencyContactPhone",
        "agreeTerms",
        "agreeBackgroundCheck",
      ];

      const activeFields =
        currentStep === 1
          ? step1Fields
          : currentStep === 2
            ? step2Fields
            : step3Fields;

      activeFields.forEach((f) => {
        newlyTouched[f] = true;
        const msg = validateRiderField(f, riderForm[f], riderForm);
        if (msg) newErrors[f] = msg;
      });
    } else {
      const step1Fields: (keyof RestaurantFormData)[] = [
        "restaurantName",
        "contactPerson",
        "phone",
        "email",
        "city",
        "wardNumber",
        "address",
      ];
      const step2Fields: (keyof RestaurantFormData)[] = ["cuisines"];
      const step3Fields: (keyof RestaurantFormData)[] = [
        "panVatNumber",
        "bankName",
        "accountNumber",
        "agreeMerchantTerms",
        "agreeHygieneStandards",
      ];

      const activeFields =
        currentStep === 1
          ? step1Fields
          : currentStep === 2
            ? step2Fields
            : step3Fields;

      activeFields.forEach((f) => {
        newlyTouched[f] = true;
        const msg = validateRestaurantField(
          f,
          restaurantForm[f],
          restaurantForm,
        );
        if (msg) newErrors[f] = msg;
      });
    }

    setTouched((prev) => ({ ...prev, ...newlyTouched }));
    setErrors((prev) => ({ ...prev, ...newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  // Helper for field visual states
  const getFieldFeedback = (fieldKey: string, value: any) => {
    const isTouched = !!touched[fieldKey];
    const error = errors[fieldKey];
    const hasValue = Array.isArray(value)
      ? value.length > 0
      : typeof value === "boolean"
        ? value
        : Boolean(value && value.toString().trim());
    const isValid = isTouched && !error && hasValue;
    const isInvalid = isTouched && Boolean(error);

    return {
      isTouched,
      isValid,
      isInvalid,
      error,
      inputClass: isInvalid
        ? "border-rose-400 bg-rose-50/20 text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
        : isValid
          ? "border-emerald-400/80 bg-emerald-50/15 text-slate-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          : "border-slate-200 bg-white text-slate-900 focus:border-[#fe3c5b] focus:ring-2 focus:ring-[#fe3c5b]/20",
    };
  };

  const getStepProgress = () => {
    if (activeRole === "rider") {
      let reqFields: (keyof RiderFormData)[] = [];
      if (step === 1)
        reqFields = ["fullName", "phone", "city", "dob", "address"];
      else if (step === 2)
        reqFields =
          riderForm.vehicleType === "Bicycle"
            ? ["vehicleType", "licenseNumber", "citizenshipNumber"]
            : [
                "vehicleType",
                "vehiclePlate",
                "licenseNumber",
                "citizenshipNumber",
              ];
      else
        reqFields = [
          "payoutAccountNumber",
          "emergencyContactName",
          "emergencyContactPhone",
          "agreeTerms",
          "agreeBackgroundCheck",
        ];

      const completed = reqFields.filter((f) => {
        const val = riderForm[f];
        const hasVal =
          typeof val === "boolean"
            ? val
            : Boolean(val && val.toString().trim());
        const err = validateRiderField(f, val, riderForm);
        return hasVal && !err;
      });

      return {
        completed: completed.length,
        total: reqFields.length,
        isComplete: completed.length === reqFields.length,
      };
    } else {
      let reqFields: (keyof RestaurantFormData)[] = [];
      if (step === 1)
        reqFields = [
          "restaurantName",
          "contactPerson",
          "phone",
          "email",
          "city",
          "address",
        ];
      else if (step === 2) reqFields = ["cuisines"];
      else
        reqFields = [
          "panVatNumber",
          "bankName",
          "accountNumber",
          "agreeMerchantTerms",
          "agreeHygieneStandards",
        ];

      const completed = reqFields.filter((f) => {
        const val = restaurantForm[f];
        const hasVal = Array.isArray(val)
          ? val.length > 0
          : typeof val === "boolean"
            ? val
            : Boolean(val && val.toString().trim());
        const err = validateRestaurantField(f, val, restaurantForm);
        return hasVal && !err;
      });

      return {
        completed: completed.length,
        total: reqFields.length,
        isComplete: completed.length === reqFields.length,
      };
    }
  };

  const handleNextStep = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(prev + 1, totalSteps));
      window.scrollTo({ top: 320, behavior: "smooth" });
    }
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 320, behavior: "smooth" });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(step)) return;

    setIsSubmitting(true);
    let generatedId =
      activeRole === "rider"
        ? `TOEATO-RID-${Math.floor(10000 + Math.random() * 90000)}`
        : `TOEATO-RES-${Math.floor(10000 + Math.random() * 90000)}`;

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(3000),
        body: JSON.stringify({
          role: activeRole,
          data: activeRole === "rider" ? riderForm : restaurantForm,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.trackingId) {
          generatedId = json.trackingId;
        }
      }
    } catch {
      // Graceful fallback in offline/static environments
    }

    setTrackingId(generatedId);
    setIsSubmitting(false);
    setSubmissionSuccess(true);
    window.scrollTo({ top: 200, behavior: "smooth" });
  };

  const copyTrackingToClipboard = () => {
    if (!trackingId) return;
    navigator.clipboard.writeText(trackingId);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2500);
  };

  // Mock File Upload Handlers
  const handleSimulatedFileUpload = (docField: string, fileName: string) => {
    if (activeRole === "rider") {
      setRiderForm((prev) => ({ ...prev, [docField]: fileName }));
    } else {
      setRestaurantForm((prev) => ({ ...prev, [docField]: fileName }));
    }
  };

  const toggleCuisine = (cuisine: string) => {
    const exists = restaurantForm.cuisines.includes(cuisine);
    const updatedCuisines = exists
      ? restaurantForm.cuisines.filter((c) => c !== cuisine)
      : [...restaurantForm.cuisines, cuisine];
    handleRestaurantChange("cuisines", updatedCuisines);
    if (!touched.cuisines) {
      handleRestaurantBlur("cuisines");
    }
  };

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div
      className="pt-24 pb-20 bg-slate-50 min-h-screen text-slate-900"
      id="partner-registration-page"
    >
      {/* Top Banner & Header */}
      <section className="bg-white border-b border-slate-200/80 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" distance={25}>
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider border border-rose-200 mb-4 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-[#fe3c5b]" />
                Official Partner Portal • Nepal
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
                Partner with Nepal's Modern Food Delivery Platform
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether powering orders as an active courier or expanding your
                kitchen's dining reach, join hundreds of verified partners
                growing with Toeato across Birgunj and beyond.
              </p>

              {/* Role Switcher Tabs */}
              <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-slate-100 border border-slate-200/90 shadow-inner max-w-md w-full">
                <button
                  type="button"
                  onClick={() => handleRoleChange("rider")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    activeRole === "rider"
                      ? "bg-white text-slate-900 shadow-md border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-select-rider"
                >
                  <Bike
                    className={`w-4 h-4 ${activeRole === "rider" ? "text-emerald-600" : "text-slate-400"}`}
                  />
                  <span>Delivery Partner</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleChange("restaurant")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    activeRole === "restaurant"
                      ? "bg-white text-slate-900 shadow-md border border-slate-200/80"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  id="tab-select-restaurant"
                >
                  <Store
                    className={`w-4 h-4 ${activeRole === "restaurant" ? "text-amber-600" : "text-slate-400"}`}
                  />
                  <span>Restaurant Partner</span>
                </button>
              </div>

              {/* Quick Platform Proof Strip */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>0 NPR Registration / Onboarding Fee</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>12 - 24 Hour Rapid Verification</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Weekly Direct Bank / eSewa Payouts</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content Area: Form & Interactive Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Form or Success View (8 cols) */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
              {/* Progress Bar & Steps Indicator (when not in success mode) */}
              {!submissionSuccess && (
                <div className="border-b border-slate-100 bg-slate-50/70 p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">
                        {step}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-slate-900">
                        {activeRole === "rider"
                          ? step === 1
                            ? "Step 1: Personal & Contact Information"
                            : step === 2
                              ? "Step 2: Vehicle & License Credentials"
                              : "Step 3: Payout Account & Documents"
                          : step === 1
                            ? "Step 1: Restaurant & Contact Details"
                            : step === 2
                              ? "Step 2: Cuisine, Outlets & Operations"
                              : "Step 3: Tax (PAN/VAT), Payout & Menus"}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">
                      Step {step} of {totalSteps}
                    </span>
                  </div>

                  {/* Horizontal Segmented Progress Indicator */}
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((stepNum) => (
                      <div
                        key={stepNum}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          step >= stepNum ? "bg-[#fe3c5b]" : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Form Body or Success Component */}
              <div className="p-6 sm:p-8">
                {submissionSuccess ? (
                  /* ========================================================
                     SUBMISSION SUCCESS EXPERIENCE
                     ======================================================== */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6 space-y-6"
                    id="registration-success-screen"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        Application Received Successfully
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 font-display">
                        Welcome to the Toeato Partner Network!
                      </h2>
                      <p className="text-sm text-slate-600 max-w-lg mx-auto mt-2 leading-relaxed">
                        Your{" "}
                        {activeRole === "rider"
                          ? "courier delivery partner"
                          : "restaurant merchant"}{" "}
                        registration has been logged in our central operations
                        database in Birgunj.
                      </p>
                    </div>

                    {/* Tracking ID Badge */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-md mx-auto space-y-2">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block font-mono">
                        Your Application Reference ID
                      </span>
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-xl sm:text-2xl font-black font-mono tracking-tight text-slate-900">
                          {trackingId}
                        </span>
                        <button
                          type="button"
                          onClick={copyTrackingToClipboard}
                          className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors"
                          title="Copy tracking ID"
                        >
                          {copiedTracking ? (
                            <Check className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      {copiedTracking && (
                        <span className="text-[11px] text-emerald-600 font-semibold block">
                          Copied to clipboard!
                        </span>
                      )}
                    </div>

                    {/* Verified Location & Coordinates Receipt for Restaurant */}
                    {activeRole === "restaurant" &&
                      restaurantForm.latitude &&
                      restaurantForm.longitude && (
                        <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 max-w-md mx-auto text-left flex items-start gap-3">
                          <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                            <MapPin className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0 text-xs">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
                              Registered Kitchen Dispatch GPS Pin
                            </span>
                            <p className="font-mono font-bold text-slate-950 text-xs mt-0.5">
                              {restaurantForm.latitude.toFixed(6)}° N,{" "}
                              {restaurantForm.longitude.toFixed(6)}° E
                            </p>
                            <p className="text-slate-600 text-[11px] truncate mt-0.5">
                              {restaurantForm.address}
                            </p>
                          </div>
                        </div>
                      )}

                    {/* What Happens Next Timeline */}
                    <div className="max-w-lg mx-auto text-left pt-4 border-t border-slate-100 space-y-4">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-mono">
                        Next Steps in Onboarding
                      </h3>
                      <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-800 font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
                            1
                          </div>
                          <div>
                            <strong className="text-slate-900 block">
                              Verification & Compliance Check (12-24 Hrs)
                            </strong>
                            <span>
                              Our operations team will review your submitted
                              citizenship/business details and contact
                              information.
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-800 font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
                            2
                          </div>
                          <div>
                            <strong className="text-slate-900 block">
                              Telephonic Welcome & Setup Call
                            </strong>
                            <span>
                              {activeRole === "rider"
                                ? "We will confirm your preferred delivery zone and schedule your thermal bag pickup in Birgunj or Kalaiya."
                                : "Our catalog specialists will digitize your menu, configure your kitchen tablet, and run a test KOT order."}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-800 font-bold flex items-center justify-center shrink-0 mt-0.5 text-xs">
                            3
                          </div>
                          <div>
                            <strong className="text-slate-900 block">
                              Go Live & Start Earning
                            </strong>
                            <span>
                              Receive immediate push notifications and sound
                              alerts for incoming food delivery orders.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`tel:${TOEATO_INFO.phone}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition-colors shadow-xs"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call Onboarding Desk ({TOEATO_INFO.phone})</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmissionSuccess(false);
                          setStep(1);
                        }}
                        className="px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
                      >
                        Submit Another Application
                      </button>

                      <Link
                        to="/"
                        className="px-5 py-3 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-semibold transition-colors"
                      >
                        Return to Homepage
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  /* ========================================================
                     ACTIVE FORM EXPERIENCE
                     ======================================================== */
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    id="partner-register-form"
                  >
                    {/* Real-time Step Validation & Readiness Bar */}
                    {(() => {
                      const { completed, total, isComplete } =
                        getStepProgress();
                      const pct = Math.round((completed / total) * 100);
                      return (
                        <div className="mb-6 p-3 rounded-2xl bg-slate-50/80 border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${isComplete ? "bg-emerald-500 shadow-xs shadow-emerald-500/50" : "bg-amber-400 animate-pulse"}`}
                            />
                            <span className="text-xs font-semibold text-slate-700">
                              {isComplete ? (
                                <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                  All step fields verified & valid
                                </span>
                              ) : (
                                <span>
                                  Real-time check:{" "}
                                  <strong className="text-slate-900">
                                    {completed} of {total}
                                  </strong>{" "}
                                  required fields completed
                                </span>
                              )}
                            </span>
                          </div>
                          <div className="w-full sm:w-36 flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all duration-300 ${isComplete ? "bg-emerald-500" : "bg-[#fe3c5b]"}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-mono font-bold text-slate-500 shrink-0">
                              {pct}%
                            </span>
                          </div>
                        </div>
                      );
                    })()}

                    <AnimatePresence mode="wait">
                      {/* ===================================================
                          RIDER REGISTRATION FLOW
                          =================================================== */}
                      {activeRole === "rider" && (
                        <motion.div
                          key={`rider-step-${step}`}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-6"
                        >
                          {/* RIDER STEP 1: Personal & Contact Details */}
                          {step === 1 && (
                            <div className="space-y-5">
                              <div>
                                <h3 className="text-lg font-bold text-slate-900 font-display">
                                  Personal & Contact Information
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Please provide your details as they appear on
                                  your government-issued documents.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="sm:col-span-2">
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Full Legal Name *
                                    </label>
                                    {getFieldFeedback(
                                      "fullName",
                                      riderForm.fullName,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    required
                                    value={riderForm.fullName}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "fullName",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => handleRiderBlur("fullName")}
                                    placeholder="e.g., Rajesh Kumar Shrestha"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "fullName",
                                        riderForm.fullName,
                                      ).inputClass
                                    }`}
                                    id="rider-fullname-input"
                                  />
                                  {getFieldFeedback(
                                    "fullName",
                                    riderForm.fullName,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "fullName",
                                            riderForm.fullName,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Mobile Number (+977) *
                                    </label>
                                    {getFieldFeedback("phone", riderForm.phone)
                                      .isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <div className="relative">
                                    <span className="absolute left-3.5 top-2.5 text-xs text-slate-400 font-mono">
                                      +977
                                    </span>
                                    <input
                                      type="tel"
                                      required
                                      value={riderForm.phone}
                                      onChange={(e) =>
                                        handleRiderChange(
                                          "phone",
                                          e.target.value,
                                        )
                                      }
                                      onBlur={() => handleRiderBlur("phone")}
                                      placeholder="98XXXXXXXX"
                                      className={`w-full pl-14 pr-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                        getFieldFeedback(
                                          "phone",
                                          riderForm.phone,
                                        ).inputClass
                                      }`}
                                      id="rider-phone-input"
                                    />
                                  </div>
                                  {getFieldFeedback("phone", riderForm.phone)
                                    .isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "phone",
                                            riderForm.phone,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      WhatsApp / Alternate Phone
                                    </label>
                                    {getFieldFeedback(
                                      "altPhone",
                                      riderForm.altPhone,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="tel"
                                    value={riderForm.altPhone}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "altPhone",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => handleRiderBlur("altPhone")}
                                    placeholder="Alternative phone number"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      getFieldFeedback(
                                        "altPhone",
                                        riderForm.altPhone,
                                      ).inputClass
                                    }`}
                                    id="rider-altphone-input"
                                  />
                                  {getFieldFeedback(
                                    "altPhone",
                                    riderForm.altPhone,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "altPhone",
                                            riderForm.altPhone,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Operating City / Hub *
                                    </label>
                                    {getFieldFeedback("city", riderForm.city)
                                      .isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Selected
                                      </span>
                                    )}
                                  </div>
                                  <select
                                    value={riderForm.city}
                                    onChange={(e) =>
                                      handleRiderChange("city", e.target.value)
                                    }
                                    onBlur={() => handleRiderBlur("city")}
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback("city", riderForm.city)
                                        .inputClass
                                    }`}
                                    id="rider-city-select"
                                  >
                                    {NEPAL_CITIES.map((c) => (
                                      <option key={c} value={c}>
                                        {c}
                                      </option>
                                    ))}
                                  </select>
                                  {getFieldFeedback("city", riderForm.city)
                                    .isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "city",
                                            riderForm.city,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Date of Birth *
                                    </label>
                                    {getFieldFeedback("dob", riderForm.dob)
                                      .isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="date"
                                    value={riderForm.dob}
                                    onChange={(e) =>
                                      handleRiderChange("dob", e.target.value)
                                    }
                                    onBlur={() => handleRiderBlur("dob")}
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback("dob", riderForm.dob)
                                        .inputClass
                                    }`}
                                    id="rider-dob-input"
                                  />
                                  {getFieldFeedback("dob", riderForm.dob)
                                    .isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback("dob", riderForm.dob)
                                            .error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div className="sm:col-span-2">
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Current Residential Address / Tole / Ward
                                      *
                                    </label>
                                    {getFieldFeedback(
                                      "address",
                                      riderForm.address,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    required
                                    value={riderForm.address}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "address",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => handleRiderBlur("address")}
                                    placeholder="e.g., Ward No. 10, Adarshnagar, Birgunj"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "address",
                                        riderForm.address,
                                      ).inputClass
                                    }`}
                                    id="rider-address-input"
                                  />
                                  {getFieldFeedback(
                                    "address",
                                    riderForm.address,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "address",
                                            riderForm.address,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}

                          {/* RIDER STEP 2: Vehicle & Driving License */}
                          {step === 2 && (
                            <div className="space-y-5">
                              <div>
                                <h3 className="text-lg font-bold text-slate-900 font-display">
                                  Vehicle & License Credentials
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Vehicles must have valid registration
                                  documents for courier safety and compliance.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Vehicle Type *
                                    </label>
                                    {getFieldFeedback(
                                      "vehicleType",
                                      riderForm.vehicleType,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Selected
                                      </span>
                                    )}
                                  </div>
                                  <select
                                    value={riderForm.vehicleType}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "vehicleType",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("vehicleType")
                                    }
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "vehicleType",
                                        riderForm.vehicleType,
                                      ).inputClass
                                    }`}
                                    id="rider-vehicle-type-select"
                                  >
                                    <option value="Motorcycle / Motorbike">
                                      Motorcycle / Motorbike (Petrol)
                                    </option>
                                    <option value="Scooter">
                                      Scooter (Petrol)
                                    </option>
                                    <option value="Electric Scooter / EV Bike">
                                      Electric Scooter / EV Bike
                                    </option>
                                    <option value="Bicycle">
                                      Bicycle (Short Range / Central Area)
                                    </option>
                                  </select>
                                  {getFieldFeedback(
                                    "vehicleType",
                                    riderForm.vehicleType,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "vehicleType",
                                            riderForm.vehicleType,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Vehicle Number Plate{" "}
                                      {riderForm.vehicleType === "Bicycle"
                                        ? "(Optional)"
                                        : "*"}
                                    </label>
                                    {getFieldFeedback(
                                      "vehiclePlate",
                                      riderForm.vehiclePlate,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    value={riderForm.vehiclePlate}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "vehiclePlate",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("vehiclePlate")
                                    }
                                    placeholder={
                                      riderForm.vehicleType === "Bicycle"
                                        ? "Not required for bicycle"
                                        : "e.g., Na 52 Pa 8412"
                                    }
                                    disabled={
                                      riderForm.vehicleType === "Bicycle"
                                    }
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      riderForm.vehicleType === "Bicycle"
                                        ? "bg-slate-100/70 border-slate-200 text-slate-400 cursor-not-allowed"
                                        : getFieldFeedback(
                                            "vehiclePlate",
                                            riderForm.vehiclePlate,
                                          ).inputClass
                                    }`}
                                    id="rider-plate-input"
                                  />
                                  {getFieldFeedback(
                                    "vehiclePlate",
                                    riderForm.vehiclePlate,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "vehiclePlate",
                                            riderForm.vehiclePlate,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Driving License Number *
                                    </label>
                                    {getFieldFeedback(
                                      "licenseNumber",
                                      riderForm.licenseNumber,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    value={riderForm.licenseNumber}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "licenseNumber",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("licenseNumber")
                                    }
                                    placeholder="e.g., 01-06-00389123"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      getFieldFeedback(
                                        "licenseNumber",
                                        riderForm.licenseNumber,
                                      ).inputClass
                                    }`}
                                    id="rider-license-input"
                                  />
                                  {getFieldFeedback(
                                    "licenseNumber",
                                    riderForm.licenseNumber,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "licenseNumber",
                                            riderForm.licenseNumber,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Citizenship / National ID Number *
                                    </label>
                                    {getFieldFeedback(
                                      "citizenshipNumber",
                                      riderForm.citizenshipNumber,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    value={riderForm.citizenshipNumber}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "citizenshipNumber",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("citizenshipNumber")
                                    }
                                    placeholder="e.g., 27-01-74-05128"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      getFieldFeedback(
                                        "citizenshipNumber",
                                        riderForm.citizenshipNumber,
                                      ).inputClass
                                    }`}
                                    id="rider-citizenship-input"
                                  />
                                  {getFieldFeedback(
                                    "citizenshipNumber",
                                    riderForm.citizenshipNumber,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "citizenshipNumber",
                                            riderForm.citizenshipNumber,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Preferred Delivery Shift
                                  </label>
                                  <select
                                    value={riderForm.shiftPreference}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "shiftPreference",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("shiftPreference")
                                    }
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                                  >
                                    <option value="Full-Time (Lunch & Dinner)">
                                      Full-Time (Lunch & Dinner Rushes)
                                    </option>
                                    <option value="Part-Time Lunch (11:00 AM - 3:00 PM)">
                                      Part-Time Lunch (11:00 AM - 3:00 PM)
                                    </option>
                                    <option value="Part-Time Dinner (6:00 PM - 10:00 PM)">
                                      Part-Time Dinner (6:00 PM - 10:00 PM)
                                    </option>
                                    <option value="Weekends Only">
                                      Weekends Only (Saturday / Festivals)
                                    </option>
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Delivery Experience
                                  </label>
                                  <select
                                    value={riderForm.previousExperience}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "previousExperience",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("previousExperience")
                                    }
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                                  >
                                    <option value="Yes - Have worked with delivery/courier before">
                                      Yes, have prior courier experience
                                    </option>
                                    <option value="New to food delivery">
                                      New to food delivery
                                    </option>
                                    <option value="Experienced with ride-sharing (Pathao/inDrive)">
                                      Experienced with ride-sharing
                                    </option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* RIDER STEP 3: Payout Account & Documents */}
                          {step === 3 && (
                            <div className="space-y-5">
                              <div>
                                <h3 className="text-lg font-bold text-slate-900 font-display">
                                  Payout Account & Verification Documents
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Weekly payouts are transferred directly to
                                  your digital wallet or bank.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Payout Channel *
                                    </label>
                                    {getFieldFeedback(
                                      "payoutMethod",
                                      riderForm.payoutMethod,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Selected
                                      </span>
                                    )}
                                  </div>
                                  <select
                                    value={riderForm.payoutMethod}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "payoutMethod",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("payoutMethod")
                                    }
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "payoutMethod",
                                        riderForm.payoutMethod,
                                      ).inputClass
                                    }`}
                                    id="rider-payout-method-select"
                                  >
                                    <option value="eSewa / Digital Wallet">
                                      eSewa ID (Instant Wallet)
                                    </option>
                                    <option value="Khalti / Digital Wallet">
                                      Khalti ID (Instant Wallet)
                                    </option>
                                    <option value="Commercial Bank Account">
                                      Commercial Bank (ConnectIPS / ACH)
                                    </option>
                                  </select>
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Wallet ID or Bank Account No. *
                                    </label>
                                    {getFieldFeedback(
                                      "payoutAccountNumber",
                                      riderForm.payoutAccountNumber,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    value={riderForm.payoutAccountNumber}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "payoutAccountNumber",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("payoutAccountNumber")
                                    }
                                    placeholder="e.g., 98XXXXXXXX (eSewa) or 014001928371"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      getFieldFeedback(
                                        "payoutAccountNumber",
                                        riderForm.payoutAccountNumber,
                                      ).inputClass
                                    }`}
                                    id="rider-payout-acc-input"
                                  />
                                  {getFieldFeedback(
                                    "payoutAccountNumber",
                                    riderForm.payoutAccountNumber,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "payoutAccountNumber",
                                            riderForm.payoutAccountNumber,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Emergency Contact Name *
                                    </label>
                                    {getFieldFeedback(
                                      "emergencyContactName",
                                      riderForm.emergencyContactName,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    value={riderForm.emergencyContactName}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "emergencyContactName",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("emergencyContactName")
                                    }
                                    placeholder="Family member / Guardian name"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "emergencyContactName",
                                        riderForm.emergencyContactName,
                                      ).inputClass
                                    }`}
                                    id="rider-emergency-name-input"
                                  />
                                  {getFieldFeedback(
                                    "emergencyContactName",
                                    riderForm.emergencyContactName,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "emergencyContactName",
                                            riderForm.emergencyContactName,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Emergency Contact Phone *
                                    </label>
                                    {getFieldFeedback(
                                      "emergencyContactPhone",
                                      riderForm.emergencyContactPhone,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="tel"
                                    value={riderForm.emergencyContactPhone}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "emergencyContactPhone",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("emergencyContactPhone")
                                    }
                                    placeholder="98XXXXXXXX"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      getFieldFeedback(
                                        "emergencyContactPhone",
                                        riderForm.emergencyContactPhone,
                                      ).inputClass
                                    }`}
                                    id="rider-emergency-phone-input"
                                  />
                                  {getFieldFeedback(
                                    "emergencyContactPhone",
                                    riderForm.emergencyContactPhone,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "emergencyContactPhone",
                                            riderForm.emergencyContactPhone,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>
                              </div>

                              {/* Document Upload Simulation */}
                              <div className="pt-2">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 font-mono">
                                  Verification Document Uploads (Optional Online
                                  / Bring in Person)
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  {/* Driving License */}
                                  <div className="p-3.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-50 transition-colors text-center">
                                    <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-xs font-bold text-slate-800">
                                      Driving License
                                    </p>
                                    <p className="text-[11px] text-slate-500 mb-2">
                                      Front & Back scan
                                    </p>
                                    {riderForm.licenseDocName ? (
                                      <span className="text-[11px] font-mono text-emerald-600 font-semibold truncate block">
                                        ✓ {riderForm.licenseDocName}
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSimulatedFileUpload(
                                            "licenseDocName",
                                            "license_scan_rajesh.jpg",
                                          )
                                        }
                                        className="text-[11px] text-[#fe3c5b] font-bold hover:underline"
                                      >
                                        + Attach file
                                      </button>
                                    )}
                                  </div>

                                  {/* Bluebook */}
                                  <div className="p-3.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-50 transition-colors text-center">
                                    <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-xs font-bold text-slate-800">
                                      Vehicle Bluebook
                                    </p>
                                    <p className="text-[11px] text-slate-500 mb-2">
                                      Tax stamp page
                                    </p>
                                    {riderForm.bluebookDocName ? (
                                      <span className="text-[11px] font-mono text-emerald-600 font-semibold truncate block">
                                        ✓ {riderForm.bluebookDocName}
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSimulatedFileUpload(
                                            "bluebookDocName",
                                            "bluebook_page2.jpg",
                                          )
                                        }
                                        className="text-[11px] text-[#fe3c5b] font-bold hover:underline"
                                      >
                                        + Attach file
                                      </button>
                                    )}
                                  </div>

                                  {/* Citizenship */}
                                  <div className="p-3.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-50 transition-colors text-center">
                                    <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-xs font-bold text-slate-800">
                                      Citizenship / NID
                                    </p>
                                    <p className="text-[11px] text-slate-500 mb-2">
                                      Official photo ID
                                    </p>
                                    {riderForm.citizenshipDocName ? (
                                      <span className="text-[11px] font-mono text-emerald-600 font-semibold truncate block">
                                        ✓ {riderForm.citizenshipDocName}
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSimulatedFileUpload(
                                            "citizenshipDocName",
                                            "citizenship_front.jpg",
                                          )
                                        }
                                        className="text-[11px] text-[#fe3c5b] font-bold hover:underline"
                                      >
                                        + Attach file
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Declarations */}
                              <div className="pt-3 border-t border-slate-100 space-y-3">
                                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700">
                                  <input
                                    type="checkbox"
                                    checked={riderForm.agreeTerms}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "agreeTerms",
                                        e.target.checked,
                                      )
                                    }
                                    onBlur={() => handleRiderBlur("agreeTerms")}
                                    className="mt-0.5 w-4 h-4 rounded text-[#fe3c5b] focus:ring-[#fe3c5b] border-slate-300"
                                    id="rider-agree-terms"
                                  />
                                  <span>
                                    I agree to the{" "}
                                    <strong className="text-slate-900">
                                      Toeato Courier Partner Terms & Guidelines
                                    </strong>
                                    , including safe riding compliance and
                                    respectful customer delivery handling.
                                  </span>
                                </label>
                                {getFieldFeedback(
                                  "agreeTerms",
                                  riderForm.agreeTerms,
                                ).isInvalid && (
                                  <motion.p
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-xs text-rose-600 flex items-center gap-1 font-medium"
                                  >
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                    <span>
                                      {
                                        getFieldFeedback(
                                          "agreeTerms",
                                          riderForm.agreeTerms,
                                        ).error
                                      }
                                    </span>
                                  </motion.p>
                                )}

                                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700">
                                  <input
                                    type="checkbox"
                                    checked={riderForm.agreeBackgroundCheck}
                                    onChange={(e) =>
                                      handleRiderChange(
                                        "agreeBackgroundCheck",
                                        e.target.checked,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRiderBlur("agreeBackgroundCheck")
                                    }
                                    className="mt-0.5 w-4 h-4 rounded text-[#fe3c5b] focus:ring-[#fe3c5b] border-slate-300"
                                    id="rider-agree-bgcheck"
                                  />
                                  <span>
                                    I confirm that the documents and vehicle
                                    information provided are genuine and grant
                                    permission for verification with Nepali
                                    traffic and civil authorities.
                                  </span>
                                </label>
                                {getFieldFeedback(
                                  "agreeBackgroundCheck",
                                  riderForm.agreeBackgroundCheck,
                                ).isInvalid && (
                                  <motion.p
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-xs text-rose-600 flex items-center gap-1 font-medium"
                                  >
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                    <span>
                                      {
                                        getFieldFeedback(
                                          "agreeBackgroundCheck",
                                          riderForm.agreeBackgroundCheck,
                                        ).error
                                      }
                                    </span>
                                  </motion.p>
                                )}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}

                      {/* ===================================================
                          RESTAURANT REGISTRATION FLOW
                          =================================================== */}
                      {activeRole === "restaurant" && (
                        <motion.div
                          key={`restaurant-step-${step}`}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -12 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-6"
                        >
                          {/* RESTAURANT STEP 1: Restaurant & Contact Details */}
                          {step === 1 && (
                            <div className="space-y-5">
                              <div>
                                <h3 className="text-lg font-bold text-slate-900 font-display">
                                  Restaurant & Primary Contact Details
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  This is how your brand will appear to diners
                                  across the Toeato mobile application and web
                                  portal.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="sm:col-span-2">
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Restaurant / Kitchen Display Name *
                                    </label>
                                    {getFieldFeedback(
                                      "restaurantName",
                                      restaurantForm.restaurantName,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    required
                                    value={restaurantForm.restaurantName}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "restaurantName",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("restaurantName")
                                    }
                                    placeholder="e.g., Royal Sekuwa Corner & Momo Hub"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "restaurantName",
                                        restaurantForm.restaurantName,
                                      ).inputClass
                                    }`}
                                    id="restaurant-name-input"
                                  />
                                  {getFieldFeedback(
                                    "restaurantName",
                                    restaurantForm.restaurantName,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "restaurantName",
                                            restaurantForm.restaurantName,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Primary Contact Person *
                                    </label>
                                    {getFieldFeedback(
                                      "contactPerson",
                                      restaurantForm.contactPerson,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    required
                                    value={restaurantForm.contactPerson}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "contactPerson",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("contactPerson")
                                    }
                                    placeholder="Owner or Manager name"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "contactPerson",
                                        restaurantForm.contactPerson,
                                      ).inputClass
                                    }`}
                                    id="restaurant-contact-input"
                                  />
                                  {getFieldFeedback(
                                    "contactPerson",
                                    restaurantForm.contactPerson,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "contactPerson",
                                            restaurantForm.contactPerson,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Contact Role
                                  </label>
                                  <select
                                    value={restaurantForm.contactRole}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "contactRole",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("contactRole")
                                    }
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                                  >
                                    <option value="Owner / Proprietor">
                                      Owner / Proprietor
                                    </option>
                                    <option value="General Manager">
                                      General Manager
                                    </option>
                                    <option value="Head Chef / Kitchen Operator">
                                      Head Chef / Kitchen Operator
                                    </option>
                                    <option value="Marketing & Operations Partner">
                                      Marketing & Operations Partner
                                    </option>
                                  </select>
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Official Mobile Number (+977) *
                                    </label>
                                    {getFieldFeedback(
                                      "phone",
                                      restaurantForm.phone,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <div className="relative">
                                    <span className="absolute left-3.5 top-2.5 text-xs text-slate-400 font-mono">
                                      +977
                                    </span>
                                    <input
                                      type="tel"
                                      required
                                      value={restaurantForm.phone}
                                      onChange={(e) =>
                                        handleRestaurantChange(
                                          "phone",
                                          e.target.value,
                                        )
                                      }
                                      onBlur={() =>
                                        handleRestaurantBlur("phone")
                                      }
                                      placeholder="98XXXXXXXX"
                                      className={`w-full pl-14 pr-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                        getFieldFeedback(
                                          "phone",
                                          restaurantForm.phone,
                                        ).inputClass
                                      }`}
                                      id="restaurant-phone-input"
                                    />
                                  </div>
                                  {getFieldFeedback(
                                    "phone",
                                    restaurantForm.phone,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "phone",
                                            restaurantForm.phone,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Email Address *
                                    </label>
                                    {getFieldFeedback(
                                      "email",
                                      restaurantForm.email,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="email"
                                    required
                                    value={restaurantForm.email}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "email",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => handleRestaurantBlur("email")}
                                    placeholder="restaurant@example.com"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      getFieldFeedback(
                                        "email",
                                        restaurantForm.email,
                                      ).inputClass
                                    }`}
                                    id="restaurant-email-input"
                                  />
                                  {getFieldFeedback(
                                    "email",
                                    restaurantForm.email,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "email",
                                            restaurantForm.email,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      City / Operational Zone *
                                    </label>
                                    {getFieldFeedback(
                                      "city",
                                      restaurantForm.city,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Selected
                                      </span>
                                    )}
                                  </div>
                                  <select
                                    value={restaurantForm.city}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "city",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() => handleRestaurantBlur("city")}
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "city",
                                        restaurantForm.city,
                                      ).inputClass
                                    }`}
                                    id="restaurant-city-select"
                                  >
                                    {NEPAL_CITIES.map((c) => (
                                      <option key={c} value={c}>
                                        {c}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Ward Number
                                  </label>
                                  <input
                                    type="text"
                                    value={restaurantForm.wardNumber}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "wardNumber",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("wardNumber")
                                    }
                                    placeholder="e.g., Ward 10"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all font-mono"
                                  />
                                </div>

                                <div className="sm:col-span-2">
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Physical Restaurant Address / Street /
                                      Landmark *
                                    </label>
                                    {getFieldFeedback(
                                      "address",
                                      restaurantForm.address,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    required
                                    value={restaurantForm.address}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "address",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("address")
                                    }
                                    placeholder="e.g., Main Road, Opposite Ghantaghar, Adarshnagar, Birgunj"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "address",
                                        restaurantForm.address,
                                      ).inputClass
                                    }`}
                                    id="restaurant-address-input"
                                  />
                                  {getFieldFeedback(
                                    "address",
                                    restaurantForm.address,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "address",
                                            restaurantForm.address,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                {/* Leaflet Map Location Picker for Search & Tap with Coordinates */}
                                <div className="sm:col-span-2 pt-2">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                                    <div>
                                      <div className="flex items-center gap-2">
                                        <span className="text-xs font-bold uppercase tracking-wider text-slate-800 font-mono flex items-center gap-1.5">
                                          <MapPin className="w-3.5 h-3.5 text-[#fe3c5b]" />
                                          Map Location & Dispatch Coordinates
                                          (GPS)
                                        </span>
                                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-50 text-[#fe3c5b] border border-rose-200 font-mono">
                                          Interactive Leaflet
                                        </span>
                                      </div>
                                      <p className="text-[11px] text-slate-500 mt-0.5">
                                        Search your restaurant area or tap
                                        directly on the map to pin exact pickup
                                        coordinates.
                                      </p>
                                    </div>
                                    {restaurantForm.latitude &&
                                      restaurantForm.longitude && (
                                        <div className="flex items-center gap-1.5 self-start sm:self-auto bg-slate-900 text-white font-mono text-[11px] px-2.5 py-1 rounded-xl shadow-xs border border-slate-800">
                                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                          <span>
                                            {restaurantForm.latitude.toFixed(5)}
                                            °,{" "}
                                            {restaurantForm.longitude.toFixed(
                                              5,
                                            )}
                                            °
                                          </span>
                                        </div>
                                      )}
                                  </div>

                                  <RestaurantLocationPicker
                                    initialAddress={restaurantForm.address}
                                    initialCity={restaurantForm.city}
                                    initialLat={restaurantForm.latitude}
                                    initialLng={restaurantForm.longitude}
                                    onLocationSelect={(data) => {
                                      setRestaurantForm((prev) => {
                                        let matchedCity = prev.city;
                                        if (data.city) {
                                          const found = NEPAL_CITIES.find((c) =>
                                            c
                                              .toLowerCase()
                                              .includes(
                                                data.city!.toLowerCase(),
                                              ),
                                          );
                                          if (found) matchedCity = found;
                                        }

                                        return {
                                          ...prev,
                                          address: data.address || prev.address,
                                          latitude: data.lat,
                                          longitude: data.lng,
                                          wardNumber:
                                            data.ward || prev.wardNumber,
                                          city: matchedCity,
                                        };
                                      });

                                      // Auto-clear address error if valid
                                      if (data.address) {
                                        setErrors((prev) => {
                                          const next = { ...prev };
                                          delete next.address;
                                          return next;
                                        });
                                      }
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {/* RESTAURANT STEP 2: Cuisines, Outlets & Operations */}
                          {step === 2 && (
                            <div className="space-y-5">
                              <div>
                                <h3 className="text-lg font-bold text-slate-900 font-display">
                                  Cuisine Specialties & Kitchen Operations
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Help diners discover your menu by selecting
                                  your cuisines and operating format.
                                </p>
                              </div>

                              <div>
                                <div className="flex items-center justify-between mb-2">
                                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                    Select Cuisine Specialties (Select all that
                                    apply) *
                                  </label>
                                  {getFieldFeedback(
                                    "cuisines",
                                    restaurantForm.cuisines,
                                  ).isValid && (
                                    <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                      <Check className="w-3 h-3" />{" "}
                                      {restaurantForm.cuisines.length} Selected
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {CUISINE_OPTIONS.map((cuisine) => {
                                    const isSelected =
                                      restaurantForm.cuisines.includes(cuisine);
                                    return (
                                      <button
                                        key={cuisine}
                                        type="button"
                                        onClick={() => toggleCuisine(cuisine)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                                          isSelected
                                            ? "bg-rose-50 border-rose-300 text-[#fe3c5b] shadow-xs"
                                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                                        }`}
                                      >
                                        {isSelected && "✓ "}
                                        {cuisine}
                                      </button>
                                    );
                                  })}
                                </div>
                                {getFieldFeedback(
                                  "cuisines",
                                  restaurantForm.cuisines,
                                ).isInvalid && (
                                  <motion.p
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                  >
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                    <span>
                                      {
                                        getFieldFeedback(
                                          "cuisines",
                                          restaurantForm.cuisines,
                                        ).error
                                      }
                                    </span>
                                  </motion.p>
                                )}
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Operating Model
                                  </label>
                                  <select
                                    value={restaurantForm.operatingModel}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "operatingModel",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("operatingModel")
                                    }
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                                  >
                                    <option value="Dine-in + Takeaway Delivery">
                                      Dine-in + Takeaway Delivery
                                    </option>
                                    <option value="Cloud Kitchen / Delivery Only">
                                      Cloud Kitchen (Delivery Only)
                                    </option>
                                    <option value="Bakery & Cafe">
                                      Bakery, Cafe & Confectionery
                                    </option>
                                    <option value="Fast Food Quick Service (QSR)">
                                      Fast Food Quick Service (QSR)
                                    </option>
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Number of Outlets
                                  </label>
                                  <select
                                    value={restaurantForm.outletsCount}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "outletsCount",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("outletsCount")
                                    }
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                                  >
                                    <option value="1 Outlet">
                                      1 Single Location
                                    </option>
                                    <option value="2 - 4 Outlets">
                                      2 - 4 Outlets (Multi-Branch)
                                    </option>
                                    <option value="5+ Outlets">
                                      5+ Outlets (Regional Chain)
                                    </option>
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Kitchen Order Hardware Readiness
                                  </label>
                                  <select
                                    value={restaurantForm.hasKOTDevice}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "hasKOTDevice",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("hasKOTDevice")
                                    }
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                                  >
                                    <option value="Yes, have Android tablet or smartphone">
                                      Yes, have an Android tablet/phone ready
                                    </option>
                                    <option value="Will use laptop / desktop web browser">
                                      Will use laptop / PC web browser
                                    </option>
                                    <option value="Need Toeato Hardware Package">
                                      Need Toeato recommended tablet package
                                    </option>
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Dietary Classification
                                  </label>
                                  <select
                                    value={restaurantForm.dietaryType}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "dietaryType",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("dietaryType")
                                    }
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                                  >
                                    <option value="Standard Multi-Cuisine (Veg & Non-Veg)">
                                      Standard Multi-Cuisine (Veg & Non-Veg)
                                    </option>
                                    <option value="100% Pure Vegetarian">
                                      100% Pure Vegetarian (Shuddha Shakahari)
                                    </option>
                                    <option value="Halal Certified Meat">
                                      Halal Certified Options
                                    </option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* RESTAURANT STEP 3: Tax, Payouts & Documents */}
                          {step === 3 && (
                            <div className="space-y-5">
                              <div>
                                <h3 className="text-lg font-bold text-slate-900 font-display">
                                  Tax Registration, Bank Settlements & Menus
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Provide your registered business details for
                                  compliance and timely weekly bank deposits.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      PAN or VAT Registration Number *
                                    </label>
                                    {getFieldFeedback(
                                      "panVatNumber",
                                      restaurantForm.panVatNumber,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    required
                                    value={restaurantForm.panVatNumber}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "panVatNumber",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("panVatNumber")
                                    }
                                    placeholder="9-digit PAN / VAT number"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      getFieldFeedback(
                                        "panVatNumber",
                                        restaurantForm.panVatNumber,
                                      ).inputClass
                                    }`}
                                    id="restaurant-pan-input"
                                  />
                                  {getFieldFeedback(
                                    "panVatNumber",
                                    restaurantForm.panVatNumber,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "panVatNumber",
                                            restaurantForm.panVatNumber,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5 font-mono">
                                    Registered Business Legal Entity Name
                                  </label>
                                  <input
                                    type="text"
                                    value={restaurantForm.legalEntityName}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "legalEntityName",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("legalEntityName")
                                    }
                                    placeholder="As per PAN certificate"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-[#fe3c5b]/20 focus:border-[#fe3c5b] transition-all"
                                  />
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Bank Name for Settlements *
                                    </label>
                                    {getFieldFeedback(
                                      "bankName",
                                      restaurantForm.bankName,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    value={restaurantForm.bankName}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "bankName",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("bankName")
                                    }
                                    placeholder="e.g., Nabil Bank, Global IME, NIC Asia"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all focus:outline-hidden ${
                                      getFieldFeedback(
                                        "bankName",
                                        restaurantForm.bankName,
                                      ).inputClass
                                    }`}
                                  />
                                  {getFieldFeedback(
                                    "bankName",
                                    restaurantForm.bankName,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "bankName",
                                            restaurantForm.bankName,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>

                                <div>
                                  <div className="flex items-center justify-between mb-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                                      Bank Account Number / IBAN *
                                    </label>
                                    {getFieldFeedback(
                                      "accountNumber",
                                      restaurantForm.accountNumber,
                                    ).isValid && (
                                      <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1">
                                        <Check className="w-3 h-3" /> Valid
                                      </span>
                                    )}
                                  </div>
                                  <input
                                    type="text"
                                    required
                                    value={restaurantForm.accountNumber}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "accountNumber",
                                        e.target.value,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("accountNumber")
                                    }
                                    placeholder="Commercial bank account number"
                                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm transition-all font-mono focus:outline-hidden ${
                                      getFieldFeedback(
                                        "accountNumber",
                                        restaurantForm.accountNumber,
                                      ).inputClass
                                    }`}
                                    id="restaurant-account-input"
                                  />
                                  {getFieldFeedback(
                                    "accountNumber",
                                    restaurantForm.accountNumber,
                                  ).isInvalid && (
                                    <motion.p
                                      initial={{ opacity: 0, y: -4 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                      <span>
                                        {
                                          getFieldFeedback(
                                            "accountNumber",
                                            restaurantForm.accountNumber,
                                          ).error
                                        }
                                      </span>
                                    </motion.p>
                                  )}
                                </div>
                              </div>

                              {/* Document Uploads for Restaurants */}
                              <div className="pt-2">
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 font-mono">
                                  Menu & Business Documents (Free Digitization
                                  Provided)
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                  {/* Menu PDF/Photo */}
                                  <div className="p-3.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-50 transition-colors text-center">
                                    <FileText className="w-5 h-5 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-xs font-bold text-slate-800">
                                      Food Menu Card
                                    </p>
                                    <p className="text-[11px] text-slate-500 mb-2">
                                      Photo or PDF price list
                                    </p>
                                    {restaurantForm.menuDocName ? (
                                      <span className="text-[11px] font-mono text-emerald-600 font-semibold truncate block">
                                        ✓ {restaurantForm.menuDocName}
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSimulatedFileUpload(
                                            "menuDocName",
                                            "restaurant_menu_2026.pdf",
                                          )
                                        }
                                        className="text-[11px] text-[#fe3c5b] font-bold hover:underline"
                                      >
                                        + Attach file
                                      </button>
                                    )}
                                  </div>

                                  {/* PAN Certificate */}
                                  <div className="p-3.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-50 transition-colors text-center">
                                    <Upload className="w-5 h-5 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-xs font-bold text-slate-800">
                                      PAN / VAT Certificate
                                    </p>
                                    <p className="text-[11px] text-slate-500 mb-2">
                                      Registration proof
                                    </p>
                                    {restaurantForm.panDocName ? (
                                      <span className="text-[11px] font-mono text-emerald-600 font-semibold truncate block">
                                        ✓ {restaurantForm.panDocName}
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSimulatedFileUpload(
                                            "panDocName",
                                            "pan_certificate.jpg",
                                          )
                                        }
                                        className="text-[11px] text-[#fe3c5b] font-bold hover:underline"
                                      >
                                        + Attach file
                                      </button>
                                    )}
                                  </div>

                                  {/* Storefront Photo */}
                                  <div className="p-3.5 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-50 transition-colors text-center">
                                    <Store className="w-5 h-5 text-slate-400 mx-auto mb-1.5" />
                                    <p className="text-xs font-bold text-slate-800">
                                      Storefront Photo
                                    </p>
                                    <p className="text-[11px] text-slate-500 mb-2">
                                      Outlet entrance/board
                                    </p>
                                    {restaurantForm.exteriorDocName ? (
                                      <span className="text-[11px] font-mono text-emerald-600 font-semibold truncate block">
                                        ✓ {restaurantForm.exteriorDocName}
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleSimulatedFileUpload(
                                            "exteriorDocName",
                                            "storefront_board.jpg",
                                          )
                                        }
                                        className="text-[11px] text-[#fe3c5b] font-bold hover:underline"
                                      >
                                        + Attach file
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Restaurant Dispatch Coordinates & Location Summary Card */}
                              {restaurantForm.latitude &&
                                restaurantForm.longitude && (
                                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <div className="w-8 h-8 rounded-xl bg-rose-100 text-[#fe3c5b] flex items-center justify-center shrink-0">
                                        <MapPin className="w-4 h-4" />
                                      </div>
                                      <div className="min-w-0">
                                        <p className="font-bold text-slate-800 flex items-center gap-1.5">
                                          <span>Pinned Kitchen Location</span>
                                          <span className="text-[10px] px-1.5 py-0.2 bg-emerald-100 text-emerald-700 rounded font-semibold">
                                            GPS Verified
                                          </span>
                                        </p>
                                        <p className="text-slate-500 truncate text-[11px]">
                                          {restaurantForm.address ||
                                            "Address selected via Leaflet map"}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 font-mono text-[11px] bg-white px-2.5 py-1 rounded-xl border border-slate-200 text-slate-700 shrink-0 self-start sm:self-auto shadow-2xs">
                                      <span className="text-rose-500 font-bold">
                                        LAT:
                                      </span>{" "}
                                      {restaurantForm.latitude.toFixed(5)}°
                                      <span className="text-slate-300">|</span>
                                      <span className="text-rose-500 font-bold">
                                        LNG:
                                      </span>{" "}
                                      {restaurantForm.longitude.toFixed(5)}°
                                    </div>
                                  </div>
                                )}

                              {/* Declarations */}
                              <div className="pt-3 border-t border-slate-100 space-y-3">
                                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700">
                                  <input
                                    type="checkbox"
                                    checked={restaurantForm.agreeMerchantTerms}
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "agreeMerchantTerms",
                                        e.target.checked,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur("agreeMerchantTerms")
                                    }
                                    className="mt-0.5 w-4 h-4 rounded text-[#fe3c5b] focus:ring-[#fe3c5b] border-slate-300"
                                    id="restaurant-agree-terms"
                                  />
                                  <span>
                                    I agree to the{" "}
                                    <strong className="text-slate-900">
                                      Toeato Merchant Partner Terms
                                    </strong>
                                    , including timely order acceptance via KOT
                                    and maintaining menu item price parity with
                                    in-house dining menus.
                                  </span>
                                </label>
                                {getFieldFeedback(
                                  "agreeMerchantTerms",
                                  restaurantForm.agreeMerchantTerms,
                                ).isInvalid && (
                                  <motion.p
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-xs text-rose-600 flex items-center gap-1 font-medium"
                                  >
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                    <span>
                                      {
                                        getFieldFeedback(
                                          "agreeMerchantTerms",
                                          restaurantForm.agreeMerchantTerms,
                                        ).error
                                      }
                                    </span>
                                  </motion.p>
                                )}

                                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700">
                                  <input
                                    type="checkbox"
                                    checked={
                                      restaurantForm.agreeHygieneStandards
                                    }
                                    onChange={(e) =>
                                      handleRestaurantChange(
                                        "agreeHygieneStandards",
                                        e.target.checked,
                                      )
                                    }
                                    onBlur={() =>
                                      handleRestaurantBlur(
                                        "agreeHygieneStandards",
                                      )
                                    }
                                    className="mt-0.5 w-4 h-4 rounded text-[#fe3c5b] focus:ring-[#fe3c5b] border-slate-300"
                                    id="restaurant-agree-hygiene"
                                  />
                                  <span>
                                    I confirm that our kitchen complies with
                                    national Department of Food Technology and
                                    Quality Control (DFTQC) hygiene, packaging,
                                    and food safety norms.
                                  </span>
                                </label>
                                {getFieldFeedback(
                                  "agreeHygieneStandards",
                                  restaurantForm.agreeHygieneStandards,
                                ).isInvalid && (
                                  <motion.p
                                    initial={{ opacity: 0, y: -4 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-xs text-rose-600 flex items-center gap-1 font-medium"
                                  >
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                                    <span>
                                      {
                                        getFieldFeedback(
                                          "agreeHygieneStandards",
                                          restaurantForm.agreeHygieneStandards,
                                        ).error
                                      }
                                    </span>
                                  </motion.p>
                                )}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Step Navigation Controls */}
                    <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={handlePrevStep}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-colors"
                          id="form-prev-step-btn"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Previous Step</span>
                        </button>
                      ) : (
                        <div />
                      )}

                      {step < totalSteps ? (
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white text-xs font-bold shadow-md shadow-rose-600/20 transition-all hover:scale-102"
                          id="form-next-step-btn"
                        >
                          <span>Continue to Step {step + 1}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white text-xs font-bold shadow-lg shadow-rose-600/25 transition-all hover:scale-102 disabled:opacity-70"
                          id="form-submit-registration-btn"
                        >
                          {isSubmitting ? (
                            <>
                              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              <span>Submitting Application...</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4" />
                              <span>Submit Partner Application</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Partner Perks & Support Desk Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Why Partner with Toeato? Perks Checklist */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 font-mono">
                {activeRole === "rider"
                  ? "Why Ride with Toeato?"
                  : "Why Partner Your Restaurant?"}
              </h3>

              <div className="space-y-3 text-xs text-slate-600">
                {activeRole === "rider" ? (
                  <>
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Transparent Payouts
                        </strong>
                        <span>
                          Know exactly what you earn before swiping to accept
                          any delivery.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          COD Reconciliation Guarantee
                        </strong>
                        <span>
                          Every single Cash on Delivery rupee is audited in your
                          driver ledger.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Phone Number Masking
                        </strong>
                        <span>
                          Your personal mobile number is never exposed to
                          customers.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Thermal Bag & Vest Provided
                        </strong>
                        <span>
                          Receive high-grade insulated delivery bag to keep food
                          piping hot.
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          0% Onboarding / Signup Fee
                        </strong>
                        <span>
                          List your restaurant and digitize your physical menu
                          at zero cost.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Loud Acoustic KOT Chimes
                        </strong>
                        <span>
                          Never miss an order during peak rushes with
                          high-volume alarms.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Reliable Dispatch Fleets
                        </strong>
                        <span>
                          Our algorithmic rider dispatch ensures quick pick-up
                          within 15 mins.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-md bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <strong className="text-slate-900 block">
                          Weekly Bank Settlements
                        </strong>
                        <span>
                          Direct bank transfers with automated statements sent
                          to your email.
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Direct Assistance Card */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-mono font-bold uppercase tracking-wider">
                <HeadphonesIcon className="w-3.5 h-3.5" />
                <span>Partner Support Desk</span>
              </div>
              <h4 className="text-base font-bold font-display">
                Need assistance with your registration?
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our local partner onboarding team in Birgunj is ready to assist
                you via phone or WhatsApp.
              </p>
              <div className="pt-2 flex flex-col gap-2 text-xs">
                <a
                  href={`tel:${TOEATO_INFO.phone}`}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 transition-colors font-mono"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Call: {TOEATO_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${TOEATO_INFO.email}?subject=Partner Registration Inquiry`}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-slate-200 transition-colors font-mono"
                >
                  <Mail className="w-3.5 h-3.5 text-rose-400" />
                  <span>Email: {TOEATO_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated FAQ Accordion Section */}
        <section
          className="mt-16 pt-12 border-t border-slate-200/90"
          id="partner-faq-section"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <span className="text-xs font-mono uppercase tracking-wider text-[#fe3c5b] font-bold">
                Clear Answers
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 font-display">
                Frequently Asked Questions for{" "}
                {activeRole === "rider" ? "Couriers" : "Restaurants"}
              </h2>
            </div>

            <div className="space-y-3">
              {(activeRole === "rider" ? RIDER_FAQS : RESTAURANT_FAQS).map(
                (faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors"
                      >
                        <span className="pr-4">{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[#fe3c5b]" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                },
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

// Fallback icon for support desk
function HeadphonesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
    </svg>
  );
}
