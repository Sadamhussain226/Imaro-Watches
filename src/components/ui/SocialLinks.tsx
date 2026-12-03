import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { getGeneralEnquiryWhatsAppUrl } from "@/lib/whatsapp";

interface SocialLinksProps {
  theme?: "light" | "dark";
  includeUtilityChannels?: boolean;
  className?: string;
}

function WhatsAppSvgIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function SocialLinks({
  theme = "dark",
  includeUtilityChannels = true,
  className,
}: SocialLinksProps) {
  const linkStyles = cn(
    "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-200",
    theme === "dark"
      ? "border-white/15 text-white/85 hover:border-[#C6A56B] hover:text-[#C6A56B]"
      : "border-[#101820]/15 text-[#101820] hover:border-[#C6A56B] hover:text-[#C6A56B]"
  );

  const placeholderStyles = cn(
    "inline-flex h-10 w-10 items-center justify-center rounded-full border cursor-not-allowed opacity-45",
    theme === "dark"
      ? "border-white/10 text-gray-400"
      : "border-[#101820]/10 text-[#6B7280]"
  );

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {includeUtilityChannels && (
        <a
          href={getGeneralEnquiryWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          title={`Chat on WhatsApp (${siteConfig.customerWhatsAppDisplay})`}
          aria-label={`Chat with ${siteConfig.brandName} on WhatsApp`}
          className={linkStyles}
        >
          <WhatsAppSvgIcon className="h-4 w-4" />
        </a>
      )}

      <a
        href={siteConfig.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        title="Follow IMARO WATCHES on Instagram"
        aria-label={`${siteConfig.brandName} on Instagram`}
        className={linkStyles}
      >
        <InstagramIcon className="h-4 w-4" />
      </a>

      {siteConfig.social.facebook ? (
        <a
          href={siteConfig.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          title="Follow IMARO WATCHES on Facebook"
          aria-label={`${siteConfig.brandName} on Facebook`}
          className={linkStyles}
        >
          <FacebookIcon className="h-4 w-4" />
        </a>
      ) : (
        <span
          title="Facebook — Coming Soon"
          aria-label="Facebook link placeholder (coming soon)"
          className={placeholderStyles}
        >
          <FacebookIcon className="h-4 w-4" />
        </span>
      )}

      {siteConfig.social.tiktok ? (
        <a
          href={siteConfig.social.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          title="Follow IMARO WATCHES on TikTok"
          aria-label={`${siteConfig.brandName} on TikTok`}
          className={linkStyles}
        >
          <TikTokIcon className="h-4 w-4" />
        </a>
      ) : (
        <span
          title="TikTok — Coming Soon"
          aria-label="TikTok link placeholder (coming soon)"
          className={placeholderStyles}
        >
          <TikTokIcon className="h-4 w-4" />
        </span>
      )}

      {includeUtilityChannels && (
        <a
          href={`mailto:${siteConfig.email}`}
          title={`Email ${siteConfig.brandName} (${siteConfig.email})`}
          aria-label={`Email ${siteConfig.brandName}`}
          className={linkStyles}
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
