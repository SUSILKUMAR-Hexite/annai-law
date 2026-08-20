"use client";

import React, { useState, useEffect } from "react";
import SecretAuthModal from "./SecretAuthModal";
import SecretCmsModal from "./SecretCmsModal";
import { Settings, LogOut, ShieldAlert } from "lucide-react";

interface SecretCmsTriggerProps {
  onContentUpdated?: () => void;
}

export default function SecretCmsTrigger({ onContentUpdated }: SecretCmsTriggerProps) {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [cmsModalOpen, setCmsModalOpen] = useState(false);
  const [credentials, setCredentials] = useState<{ key: string; pin: string } | null>(null);

  // Keyboard shortcut listener: Ctrl + Shift + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "K" || e.key === "k")) {
        e.preventDefault();
        if (credentials && cmsModalOpen) {
          // If already open, close and lock for security
          handleLock();
        } else if (credentials) {
          // If authenticated but modal closed, open editor
          setCmsModalOpen(true);
        } else {
          // Require fresh authentication
          setAuthModalOpen(true);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [credentials, cmsModalOpen]);

  const handleAuthSuccess = (creds: { key: string; pin: string }) => {
    setCredentials(creds);
    setCmsModalOpen(true);
  };

  const handleLock = () => {
    setCredentials(null);
    sessionStorage.removeItem("annai_cms_key");
    sessionStorage.removeItem("annai_cms_pin");
    setCmsModalOpen(false);
  };

  const handleCloseCmsModal = () => {
    // Automatically lock session on close for high security
    handleLock();
  };

  return (
    <>
      {/* Floating Admin Toolbar when Authenticated */}
      {credentials && (
        <div className="fixed bottom-4 left-4 z-40 bg-[#0B132B] text-white px-4 py-2.5 rounded-xl border border-[#C5A059] shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-bold text-[#C5A059]">Secret CMS Active</span>
          </div>

          <div className="h-4 w-px bg-slate-700" />

          <button
            onClick={() => setCmsModalOpen(true)}
            className="gold-btn px-3 py-1 rounded text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <Settings className="w-3.5 h-3.5" /> Select Section
          </button>

          <button
            onClick={handleLock}
            className="px-2.5 py-1 rounded bg-rose-950/60 border border-rose-800/60 text-rose-300 hover:bg-rose-900 transition text-xs font-bold inline-flex items-center gap-1"
            title="Lock & Terminate Session"
          >
            <LogOut className="w-3.5 h-3.5" /> Lock
          </button>
        </div>
      )}

      {/* Secret Auth Modal */}
      <SecretAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* Secret CMS Section Selector & Editor Modal */}
      {credentials && (
        <SecretCmsModal
          isOpen={cmsModalOpen}
          onClose={handleCloseCmsModal}
          credentials={credentials}
          onContentUpdated={onContentUpdated || (() => window.location.reload())}
        />
      )}
    </>
  );
}
