import React, { useMemo, useState } from "react";
import { AlertCircle, FileText, Loader2, Upload, X } from "lucide-react";
import type { PartnerFormData } from "../../config/types";
import { useGetCategoriesQuery } from "../../store/api/categoryApi";

const MAX_IMAGE_BYTES = 0.5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_MENU_BYTES = 5 * 1024 * 1024;
const ALLOWED_MENU_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
];

interface RestaurantOnboardingFieldsProps {
  formData: PartnerFormData;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  onChange: (field: keyof PartnerFormData, value: any) => void;
  onBlur: (field: keyof PartnerFormData) => void;
  onTouchField: (field: keyof PartnerFormData) => void;
}

export const RestaurantOnboardingFields: React.FC<
  RestaurantOnboardingFieldsProps
> = ({ formData, errors, touched, onChange, onBlur, onTouchField }) => {
  const selectedCuisines = formData.cuisines || [];
  const { data: backendCategories = [], isLoading: isLoadingCategories } =
    useGetCategoriesQuery(formData.city || "all");

  const cuisineOptions = useMemo(() => {
    const seen = new Set<string>();
    const names: string[] = [];
    for (const cat of backendCategories) {
      const name = (cat.name || "").trim();
      if (name && !seen.has(name.toLowerCase())) {
        seen.add(name.toLowerCase());
        names.push(name);
      }
    }
    return names;
  }, [backendCategories]);

  const toggleCuisine = (cuisine: string) => {
    onTouchField("cuisines");
    const next = selectedCuisines.includes(cuisine)
      ? selectedCuisines.filter((item) => item !== cuisine)
      : [...selectedCuisines, cuisine];
    onChange("cuisines", next);
  };

  const fieldClass = (key: string) => {
    const hasError = touched[key] && errors[key];
    return hasError
      ? "border-rose-400 bg-rose-50/20 text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
      : "border-slate-200 bg-white text-slate-900 focus:border-[#fe3c5b] focus:ring-2 focus:ring-[#fe3c5b]/20";
  };

  const [uploadError, setUploadError] = useState<string>("");

  const handleBannerSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setUploadError("Please upload a PNG, JPG, or WebP image.");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setUploadError("Image must be 0.5 MB (512 KB) or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setUploadError("");
      onChange("coverImage", result);
      onChange("coverImageFileName", file.name);
    };
    reader.onerror = () => {
      setUploadError("Could not read that image. Please try another file.");
    };
    reader.readAsDataURL(file);
  };

  const clearBanner = () => {
    setUploadError("");
    onChange("coverImage", "");
    onChange("coverImageFileName", "");
  };

  const [menuUploadError, setMenuUploadError] = useState<string>("");

  const handleMenuSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const isPdfByExt = !file.type && file.name.toLowerCase().endsWith(".pdf");
    const resolvedType = isPdfByExt ? "application/pdf" : file.type;

    if (!ALLOWED_MENU_TYPES.includes(resolvedType)) {
      setMenuUploadError("Please upload a PDF, PNG, JPG, or WebP file.");
      return;
    }

    if (file.size > MAX_MENU_BYTES) {
      setMenuUploadError("Menu file must be 5 MB or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      setMenuUploadError("");
      onChange("menuFile", result);
      onChange("menuFileName", file.name);
      onChange("menuFileType", resolvedType);
    };
    reader.onerror = () => {
      setMenuUploadError("Could not read that file. Please try another file.");
    };
    reader.readAsDataURL(file);
  };

  const clearMenu = () => {
    setMenuUploadError("");
    onChange("menuFile", "");
    onChange("menuFileName", "");
    onChange("menuFileType", "");
  };

  return (
    <div className="sm:col-span-2 pt-4 mt-2 border-t border-slate-200/80 space-y-7">
      {/* 1. Kitchen & Menu Profile */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-display">
            Restaurant Profile
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Share the basics customers will see on your listing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="restaurant-name-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-1.5"
            >
              Restaurant Name *
            </label>
            <input
              id="restaurant-name-input"
              type="text"
              value={formData.restaurantName || ""}
              onChange={(e) => onChange("restaurantName", e.target.value)}
              onBlur={() => onBlur("restaurantName")}
              placeholder="e.g., Himalayan Momo House"
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-hidden transition-all ${fieldClass("restaurantName")}`}
            />
            {touched.restaurantName && errors.restaurantName && (
              <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.restaurantName}</span>
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="restaurant-mobile-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-1.5"
            >
              Restaurant Phone (Optional)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-xs text-slate-400 font-mono">
                +977
              </span>
              <input
                id="restaurant-mobile-input"
                type="tel"
                value={formData.restaurantMobile || ""}
                onChange={(e) => onChange("restaurantMobile", e.target.value)}
                onBlur={() => onBlur("restaurantMobile")}
                placeholder="If different from owner"
                className={`w-full pl-14 pr-3.5 py-2.5 rounded-xl border text-sm font-mono focus:outline-hidden transition-all ${fieldClass("restaurantMobile")}`}
              />
            </div>
            {touched.restaurantMobile && errors.restaurantMobile && (
              <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.restaurantMobile}</span>
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="restaurant-description-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-1.5"
            >
              Short Description (Optional)
            </label>
            <textarea
              id="restaurant-description-input"
              rows={2}
              maxLength={300}
              value={formData.restaurantDescription || ""}
              onChange={(e) =>
                onChange("restaurantDescription", e.target.value)
              }
              placeholder="Tell diners what your kitchen is known for..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:border-[#fe3c5b] focus:ring-2 focus:ring-[#fe3c5b]/20 focus:outline-hidden transition-all resize-none"
            />
          </div>

          {/* Food Type (veg | non_veg | both) */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-2">
              Food Type *
            </label>
            <div
              className="grid grid-cols-3 gap-2.5"
              role="radiogroup"
              aria-label="Restaurant food type"
            >
              {[
                { value: "veg", label: "Pure Veg" },
                { value: "non_veg", label: "Non-Veg" },
                { value: "both", label: "Both Veg & Non-Veg" },
              ].map((option) => {
                const selected = formData.restaurantType === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    id={`restaurant-type-${option.value}`}
                    onClick={() => {
                      onTouchField("restaurantType");
                      onChange("restaurantType", option.value);
                    }}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold transition-colors text-center cursor-pointer ${
                      selected
                        ? "border-[#fe3c5b] bg-rose-50 text-[#fe3c5b]"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
            {touched.restaurantType && errors.restaurantType && (
              <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.restaurantType}</span>
              </p>
            )}
          </div>

          {/* Cuisines */}
          <div className="sm:col-span-2 space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
              Cuisines Served *
            </label>
            {isLoadingCategories ? (
              <div className="flex items-center gap-2 text-xs text-slate-500 py-1.5">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#fe3c5b]" />
                <span>Loading categories...</span>
              </div>
            ) : cuisineOptions.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {cuisineOptions.map((cuisine) => {
                  const active = selectedCuisines.includes(cuisine);
                  return (
                    <button
                      key={cuisine}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleCuisine(cuisine)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-[#fe3c5b] bg-rose-50 text-[#fe3c5b]"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                      }`}
                    >
                      {cuisine}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                No preset categories found for this city. Enter your cuisines
                below.
              </p>
            )}
            <input
              id="restaurant-custom-cuisine-input"
              type="text"
              value={formData.customCuisine || ""}
              onChange={(e) => {
                onTouchField("cuisines");
                onChange("customCuisine", e.target.value);
              }}
              placeholder="Other cuisines (comma-separated, e.g., Newari, South Indian)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm focus:border-[#fe3c5b] focus:ring-2 focus:ring-[#fe3c5b]/20 focus:outline-hidden transition-all"
            />
            {touched.cuisines && errors.cuisines && (
              <p className="text-xs text-rose-600 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.cuisines}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 2. Hours & Order Settings */}
      <div className="pt-5 border-t border-slate-100 space-y-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-display">
            Opening Hours &amp; Order Details
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Set your usual daily schedule and typical pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="restaurant-opening-time-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-1.5"
            >
              Opening Time *
            </label>
            <input
              id="restaurant-opening-time-input"
              type="time"
              value={formData.openingTime || ""}
              onChange={(e) => onChange("openingTime", e.target.value)}
              onBlur={() => onBlur("openingTime")}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono focus:outline-hidden transition-all ${fieldClass("openingTime")}`}
            />
            {touched.openingTime && errors.openingTime && (
              <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.openingTime}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="restaurant-closing-time-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-1.5"
            >
              Closing Time *
            </label>
            <input
              id="restaurant-closing-time-input"
              type="time"
              value={formData.closingTime || ""}
              onChange={(e) => onChange("closingTime", e.target.value)}
              onBlur={() => onBlur("closingTime")}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono focus:outline-hidden transition-all ${fieldClass("closingTime")}`}
            />
            {touched.closingTime && errors.closingTime && (
              <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                <span>{errors.closingTime}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="restaurant-prep-time-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-1.5"
            >
              Avg Prep Time (mins)
            </label>
            <input
              id="restaurant-prep-time-input"
              type="number"
              min={5}
              max={180}
              value={formData.avgPreparationTimeMinutes || ""}
              onChange={(e) =>
                onChange("avgPreparationTimeMinutes", e.target.value)
              }
              placeholder="e.g., 25"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm font-mono focus:border-[#fe3c5b] focus:ring-2 focus:ring-[#fe3c5b]/20 focus:outline-hidden transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="restaurant-min-order-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-1.5"
            >
              Minimum Order (NPR)
            </label>
            <input
              id="restaurant-min-order-input"
              type="number"
              min={0}
              value={formData.minOrderValue || ""}
              onChange={(e) => onChange("minOrderValue", e.target.value)}
              placeholder="e.g., 200"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm font-mono focus:border-[#fe3c5b] focus:ring-2 focus:ring-[#fe3c5b]/20 focus:outline-hidden transition-all"
            />
          </div>
        </div>
      </div>

      {/* 3. Cover Banner (Optional) */}
      <div className="pt-5 border-t border-slate-100 space-y-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-display">
            Cover Banner (Optional)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload a PNG, JPG, or WebP image up to 0.5 MB. You can also send it
            later during onboarding.
          </p>
        </div>

        <div className="space-y-2">
          {formData.coverImage ? (
            <div className="space-y-2 p-2.5 rounded-xl border border-slate-200 bg-white">
              <div className="relative">
                <img
                  src={formData.coverImage}
                  alt="Restaurant banner preview"
                  className="w-full h-36 rounded-lg object-cover border border-slate-100"
                />
                <button
                  type="button"
                  onClick={clearBanner}
                  aria-label="Remove cover banner"
                  className="absolute top-2 right-2 p-1.5 rounded-md bg-white/90 text-slate-700 hover:bg-white shadow-xs transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 px-0.5">
                <p className="text-xs font-semibold text-slate-900 truncate">
                  {formData.coverImageFileName || "banner"}
                </p>
                <label
                  htmlFor="restaurant-cover-input"
                  className="text-xs font-medium text-[#fe3c5b] hover:underline shrink-0 cursor-pointer"
                >
                  Replace image
                </label>
              </div>
            </div>
          ) : (
            <label
              htmlFor="restaurant-cover-input"
              className="flex flex-col items-center justify-center gap-1.5 h-32 px-4 rounded-xl border border-dashed border-slate-300 hover:border-[#fe3c5b] bg-slate-50/50 hover:bg-rose-50/20 text-center transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-semibold text-slate-700">
                Upload Cover Banner
              </span>
              <span className="text-[11px] text-slate-400">
                Wide landscape image · PNG, JPG, or WebP · Max 0.5 MB
              </span>
            </label>
          )}
          <input
            id="restaurant-cover-input"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleBannerSelect}
            className="sr-only"
          />
          {uploadError && (
            <p className="text-xs text-rose-600 flex items-center gap-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
              <span>{uploadError}</span>
            </p>
          )}
        </div>
      </div>

      {/* 4. Menu PDF / Image (Optional) */}
      <div className="pt-5 border-t border-slate-100 space-y-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 font-display">
            Menu Upload (Optional)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Upload your menu as a PDF or image (PNG, JPG, or WebP) up to 5 MB.
            Skip this if you prefer to share it after we contact you.
          </p>
        </div>

        <div className="space-y-2">
          {formData.menuFile ? (
            <div className="space-y-2 p-2.5 rounded-xl border border-slate-200 bg-white">
              {formData.menuFileType?.startsWith("image/") ? (
                <div className="relative">
                  <img
                    src={formData.menuFile}
                    alt="Restaurant menu preview"
                    className="w-full max-h-48 rounded-lg object-contain bg-slate-50 border border-slate-100"
                  />
                  <button
                    type="button"
                    onClick={clearMenu}
                    aria-label="Remove menu file"
                    className="absolute top-2 right-2 p-1.5 rounded-md bg-white/90 text-slate-700 hover:bg-white shadow-xs transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-rose-50 text-[#fe3c5b] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-slate-900 truncate">
                      {formData.menuFileName || "menu.pdf"}
                    </p>
                    <p className="text-[11px] text-slate-500">PDF document</p>
                  </div>
                  <button
                    type="button"
                    onClick={clearMenu}
                    aria-label="Remove menu file"
                    className="p-1.5 rounded-md text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div className="flex items-center justify-between gap-2 px-0.5">
                <p className="text-xs font-semibold text-slate-900 truncate">
                  {formData.menuFileType?.startsWith("image/")
                    ? formData.menuFileName || "menu-image"
                    : "Ready to submit"}
                </p>
                <label
                  htmlFor="restaurant-menu-input"
                  className="text-xs font-medium text-[#fe3c5b] hover:underline shrink-0 cursor-pointer"
                >
                  Replace file
                </label>
              </div>
            </div>
          ) : (
            <label
              htmlFor="restaurant-menu-input"
              className="flex flex-col items-center justify-center gap-1.5 h-28 px-4 rounded-xl border border-dashed border-slate-300 hover:border-[#fe3c5b] bg-slate-50/50 hover:bg-rose-50/20 text-center transition-colors cursor-pointer"
            >
              <Upload className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-semibold text-slate-700">
                Upload Menu (PDF or Image)
              </span>
              <span className="text-[11px] text-slate-400">
                PDF, PNG, JPG, or WebP · Max 5 MB
              </span>
            </label>
          )}
          <input
            id="restaurant-menu-input"
            type="file"
            accept="application/pdf,image/png,image/jpeg,image/webp"
            onChange={handleMenuSelect}
            className="sr-only"
          />
          {menuUploadError && (
            <p className="text-xs text-rose-600 flex items-center gap-1 font-medium">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-500" />
              <span>{menuUploadError}</span>
            </p>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
        Logo, exact map location, menu categories, delivery radius and fees,
        document uploads, and approval are completed with our team after we
        contact you.
      </p>
    </div>
  );
};
