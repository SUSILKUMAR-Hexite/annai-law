"use client";

import React, { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import ImageCropDialog from "./ImageCropDialog";
import { uploadImage } from "@/lib/blog/adminClient";
import { inputCls, useToast } from "./ui";

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export default function ImagePicker({
  value,
  onChange,
  aspect,
  outputWidth,
  label = "Image",
}: {
  value: string;
  onChange: (url: string) => void;
  aspect: number;
  outputWidth: number;
  label?: string;
}) {
  const toast = useToast();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);

  const pick = (f: File | undefined | null) => {
    if (!f) return;
    if (!TYPES.includes(f.type)) return toast("error", "Choose a JPEG, PNG, WebP or GIF image.");
    if (f.size > 10 * 1024 * 1024) return toast("error", "Image must be 10 MB or smaller.");
    if (f.type === "image/gif") {
      // Cropping would drop the animation: upload as-is.
      void upload(f, f.name);
      return;
    }
    setFile(f);
  };

  const upload = async (blob: Blob, name: string) => {
    setBusy(true);
    try {
      onChange(await uploadImage(blob, name));
      setFile(null);
      toast("ok", "Image uploaded");
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const aspectCls = aspect === 16 / 9 ? "aspect-video" : "aspect-[4/3]";

  return (
    <div className="space-y-2">
      {value ? (
        <div className={`relative ${aspectCls} w-full max-w-md rounded-xl overflow-hidden border border-[#E5E0D8] bg-[#F1EEE6]`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute top-2 right-2 bg-white/90 hover:bg-white text-red-600 rounded-lg px-2 py-1 text-xs font-semibold flex items-center gap-1 shadow"
          >
            <Trash2 className="w-3.5 h-3.5" /> Remove
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            pick(e.dataTransfer.files?.[0]);
          }}
          onClick={() => input.current?.click()}
          className={`${aspectCls} w-full max-w-md rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 text-sm cursor-pointer transition ${
            over ? "border-[#C5A059] bg-[#FFF9EC]" : "border-[#E5E0D8] bg-white hover:border-[#C5A059]"
          }`}
        >
          {busy ? <Loader2 className="w-6 h-6 animate-spin text-[#C5A059]" /> : <ImagePlus className="w-8 h-8 text-[#C5A059]" />}
          <span className="font-semibold text-[#1B315B]">{busy ? "Uploading…" : `Drop ${label.toLowerCase()} here or click to choose`}</span>
          <span className="text-xs text-[#64748B]">
            JPEG, PNG, WebP or GIF, up to 10 MB. Cropped to {aspect === 16 / 9 ? "16:9" : "4:3"}.
          </span>
        </div>
      )}
      <input ref={input} type="file" accept={TYPES.join(",")} className="hidden" onChange={(e) => (pick(e.target.files?.[0]), (e.target.value = ""))} />
      <input className={inputCls} placeholder="…or paste an image URL (https://… or /images/…)" value={value} onChange={(e) => onChange(e.target.value.trim())} />
      {file && (
        <ImageCropDialog
          file={file}
          aspect={aspect}
          outputWidth={outputWidth}
          onCancel={() => setFile(null)}
          onDone={(blob) => upload(blob, file.name.replace(/\.[^.]+$/, "") + (blob.type === "image/webp" ? ".webp" : ".jpg"))}
        />
      )}
    </div>
  );
}
