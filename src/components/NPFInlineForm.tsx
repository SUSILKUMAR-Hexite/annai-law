"use client";

import React, { useEffect } from "react";

interface NPFInlineFormProps {
  height?: string;
}

export default function NPFInlineForm({ height = "720px" }: NPFInlineFormProps) {
  useEffect(() => {
    // Force re-injection of emwgts.js script to ensure NPF renders properly on SPA navigation
    const scriptUrl = "https://widgets.in4.nopaperforms.com/emwgts.js";
    const existing = document.querySelector(`script[src="${scriptUrl}"]`);
    if (existing) {
      existing.remove();
    }

    const s = document.createElement("script");
    s.type = "text/javascript";
    s.async = true;
    s.src = scriptUrl;
    document.body.appendChild(s);
  }, []);

  return (
    <div className="w-full bg-white rounded-2xl border border-[#E5E0D8] shadow-sm p-2 sm:p-5">
      <div
        className="npf_wgts w-full min-h-[680px]"
        data-height={height}
        data-w="d42233417c945f8b51ec2c32bdf74b76"
      />
    </div>
  );
}
