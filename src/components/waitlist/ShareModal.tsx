"use client";

import { useState } from "react";
import { Copy, Check, Share2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ShareModal() {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== "undefined" ? window.location.href : siteConfig.url;
  const shareText = "I just joined the SparLink waitlist to find compatible sparring partners beyond my gym. Check it out:";

  const handleCopy = () => {
    navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;

  return (
    <div className="mt-4 pt-4 border-t border-foreground/10 flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-foreground/60 tracking-widest uppercase flex items-center gap-1.5">
          <Share2 className="w-3 h-3 text-accent" />
          INVITE YOUR SPARRING PARTNERS
        </span>
      </div>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[100px] font-mono text-[10px] text-center uppercase tracking-widest px-3 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-foreground/15 text-foreground transition-colors cursor-pointer"
        >
          POST ON X
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[100px] font-mono text-[10px] text-center uppercase tracking-widest px-3 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-foreground/15 text-foreground transition-colors cursor-pointer"
        >
          WHATSAPP
        </a>
        <button
          onClick={handleCopy}
          className="flex-1 min-w-[100px] font-mono text-[10px] uppercase tracking-widest px-3 py-2 rounded-full bg-foreground text-[#080909] font-semibold hover:bg-foreground/90 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 stroke-[3]" />
              <span>COPIED</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>COPY LINK</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
