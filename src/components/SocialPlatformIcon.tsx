"use client";

import React from "react";
import {
  Github,
  Linkedin,
  Send,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  Globe,
  Mail,
  Share2,
} from "lucide-react";

export function SocialPlatformIcon({
  platform,
  iconUrl,
  alt,
  className = "h-4 w-4",
}: {
  platform: string;
  iconUrl?: string;
  alt?: string;
  className?: string;
}) {
  const [imgError, setImgError] = React.useState(false);

  React.useEffect(() => {
    setImgError(false);
  }, [iconUrl]);

  const trimmedIcon = iconUrl?.trim();
  if (trimmedIcon && !imgError) {
    return (
      <img
        src={trimmedIcon}
        alt={alt || platform}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} object-contain rounded-sm`}
      />
    );
  }

  const key = platform.toLowerCase();

  switch (key) {
    case "github":
      return <Github className={className} />;
    case "linkedin":
      return <Linkedin className={className} />;
    case "whatsapp":
      return <MessageCircle className={className} />;
    case "telegram":
      return <Send className={className} />;
    case "instagram":
      return <Instagram className={className} />;
    case "facebook":
      return <Facebook className={className} />;
    case "youtube":
      return <Youtube className={className} />;
    case "email":
      return <Mail className={className} />;
    case "x":
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case "snapchat":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 3c-3.2 0-5.5 2.4-5.5 5.6 0 .8.1 1.6.2 2.4-.5.2-1.1.3-1.6.2-.5-.1-.9.3-.8.8.1.6.7 1.1 1.6 1.4-.4 1.3-1.4 2.4-2.9 3 .2.7 1.1 1.2 2.3 1.4.2.5.4 1.1.8 1.2.6.2 1.4-.1 2.4-.1 1 0 1.8.8 3.5.8s2.5-.8 3.5-.8c1 0 1.8.3 2.4.1.4-.1.6-.7.8-1.2 1.2-.2 2.1-.7 2.3-1.4-1.5-.6-2.5-1.7-2.9-3 .9-.3 1.5-.8 1.6-1.4.1-.5-.3-.9-.8-.8-.5.1-1.1 0-1.6-.2.1-.8.2-1.6.2-2.4C17.5 5.4 15.2 3 12 3z" />
        </svg>
      );
    case "website":
      return <Globe className={className} />;
    default:
      return <Share2 className={className} />;
  }
}
