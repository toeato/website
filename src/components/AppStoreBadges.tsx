import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";

interface AppStoreBadgesProps {
  className?: string;
  align?: "left" | "center";
  showExternalHint?: boolean;
  idPrefix?: string;
}

const GooglePlayMark: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-6 h-6 shrink-0"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="#32BBFF"
      d="M3.61 1.814L13.793 12 3.61 22.186a1.47 1.47 0 0 1-.48-1.088V2.902c0-.418.18-.8.48-1.088z"
    />
    <path
      fill="#32D74B"
      d="M17.243 8.55L13.793 12 3.61 1.814a1.49 1.49 0 0 1 1.72-.166l11.913 6.902z"
    />
    <path
      fill="#FF453A"
      d="M17.243 15.45L5.33 22.352a1.49 1.49 0 0 1-1.72-.166L13.793 12l3.45 3.45z"
    />
    <path
      fill="#FFD60A"
      d="M20.382 10.674c1.01.585 1.01 2.067 0 2.652l-3.139 1.818L13.793 12l3.45-3.45 3.139 2.124z"
    />
  </svg>
);

const AppleMark: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6 shrink-0 text-white"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.07-1.86.95-2.94-.92.04-2.03.61-2.69 1.39-.59.68-1.1 1.78-.96 2.84 1.03.08 2.06-.52 2.7-1.29z" />
  </svg>
);

export const AppStoreBadges: React.FC<AppStoreBadgesProps> = ({
  className = "",
  align = "left",
  showExternalHint = false,
  idPrefix = "store",
}) => {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        align === "center" ? "justify-center" : "justify-start"
      } ${className}`}
    >
      <a
        href={CONTACT_INFO.apps.userAndroid}
        target="_blank"
        rel="noopener noreferrer"
        id={`${idPrefix}-play-store-link`}
        aria-label="Get Toeato Customer App on Google Play"
        className="inline-flex items-center gap-2.5 px-4 py-2 min-w-[168px] rounded-lg bg-slate-900 hover:bg-slate-800 text-white border border-slate-900 transition-colors"
      >
        <GooglePlayMark />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[10px] uppercase tracking-wider text-slate-300 font-medium">
            Get it on
          </span>
          <span className="text-sm font-semibold font-display tracking-tight">
            Google Play
          </span>
        </span>
        {showExternalHint && (
          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 ml-auto shrink-0" />
        )}
      </a>

      <a
        href={CONTACT_INFO.apps.userIOS}
        target="_blank"
        rel="noopener noreferrer"
        id={`${idPrefix}-app-store-link`}
        aria-label="Download Toeato Customer App on the App Store"
        className="inline-flex items-center gap-2.5 px-4 py-2 min-w-[168px] rounded-lg bg-slate-900 hover:bg-slate-800 text-white border border-slate-900 transition-colors"
      >
        <AppleMark />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-[10px] tracking-wide text-slate-300 font-medium">
            Download on the
          </span>
          <span className="text-sm font-semibold font-display tracking-tight">
            App Store
          </span>
        </span>
        {showExternalHint && (
          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 ml-auto shrink-0" />
        )}
      </a>
    </div>
  );
};
