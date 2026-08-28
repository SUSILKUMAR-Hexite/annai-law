"use client";

import React, { useEffect } from "react";
import Script from "next/script";

interface NPFPopupButtonProps {
  label?: string;
  className?: string;
}

export default function NPFPopupButton({
  label = "Enquire Now!",
  className = "npfWidgetButton npfWidget-d42233417c945f8b51ec2c32bdf74b76 gold-btn px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md inline-flex items-center justify-center gap-2",
}: NPFPopupButtonProps) {
  const initWidget = () => {
    if (typeof window !== "undefined" && (window as any).NpfWidgetsInit) {
      new (window as any).NpfWidgetsInit({
        widgetId: "d42233417c945f8b51ec2c32bdf74b76",
        baseurl: "widgets.in4.nopaperforms.com",
        formTitle: "Enquiry Form",
        titleColor: "#0B132B",
        backgroundColor: "#FAF8F5",
        iframeHeight: "500px",
        buttonbgColor: "#C5A059",
        buttonTextColor: "#FFF",
      });
    }
  };

  useEffect(() => {
    initWidget();
  }, []);

  return (
    <>
      <button
        type="button"
        className={`npfWidgetButton npfWidget-d42233417c945f8b51ec2c32bdf74b76 ${className}`}
      >
        {label}
      </button>

      <Script
        src="https://in4cdn.npfs.co/js/widget/npfwpopup.js"
        strategy="lazyOnload"
        onLoad={initWidget}
      />
    </>
  );
}
