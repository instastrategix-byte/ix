import type { ComponentType } from "react";
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { siteConfig } from "@/constants/site";

type IconProps = { className?: string };

function XLogo({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.34l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.1 14.47Z" />
    </svg>
  );
}

/** Lettermark for platforms without an icon in lucide (Pinterest, Quora). */
function Lettermark({ letter, className }: IconProps & { letter: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="12" y="16.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor" fontFamily="system-ui, sans-serif">
        {letter}
      </text>
    </svg>
  );
}

const PinterestIcon = ({ className }: IconProps) => <Lettermark letter="P" className={className} />;
const QuoraIcon = ({ className }: IconProps) => <Lettermark letter="Q" className={className} />;

/** Every official profile, in display order. */
export const socialLinks: { label: string; href: string; icon: ComponentType<IconProps> }[] = [
  { label: "Facebook", href: siteConfig.socials.facebook, icon: Facebook },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: Instagram },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: Linkedin },
  { label: "X", href: siteConfig.socials.x, icon: XLogo },
  { label: "YouTube", href: siteConfig.socials.youtube, icon: Youtube },
  { label: "Pinterest", href: siteConfig.socials.pinterest, icon: PinterestIcon },
  { label: "Quora", href: siteConfig.socials.quora, icon: QuoraIcon },
];
