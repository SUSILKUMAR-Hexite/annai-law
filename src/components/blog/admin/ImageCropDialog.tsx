"use client";

import React, { useEffect, useRef, useState } from "react";
import { Crop, Loader2, ZoomIn } from "lucide-react";
import { Button, Modal } from "./ui";

/**
 * Crop an image to a fixed aspect ratio (drag to move, slider to zoom).
 * Calls onDone with a WebP (or JPEG fallback) blob.
 */
export default function ImageCropDialog({
  file,
  aspect,
  outputWidth,
  onCancel,
  onDone,
}: {
  file: File;
  aspect: number;
  outputWidth: number;
  onCancel: () => void;
  onDone: (blob: Blob) => void | Promise<void>;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState("");
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [W, setW] = useState(560);
  const [zoom, setZoom] = useState(1);
  const [raw, setRaw] = useState<{ x: number; y: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    const i = new Image();
    i.onload = () => {
      setSrc(url);
      setImg(i);
    };
    i.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  useEffect(() => {
    const measure = () => boxRef.current && setW(boxRef.current.clientWidth);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const H = W / aspect;
  const base = img ? Math.max(W / img.naturalWidth, H / img.naturalHeight) : 1;
  const scale = base * zoom;
  const iw = img ? img.naturalWidth * scale : 0;
  const ih = img ? img.naturalHeight * scale : 0;
  const clamp = (p: { x: number; y: number }) => ({
    x: Math.min(0, Math.max(W - iw, p.x)),
    y: Math.min(0, Math.max(H - ih, p.y)),
  });

  // Centred until the user drags; always kept inside the frame.
  const pos = img ? clamp(raw ?? { x: (W - iw) / 2, y: (H - ih) / 2 }) : { x: 0, y: 0 };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    setRaw(clamp({ x: drag.current.px + e.clientX - drag.current.x, y: drag.current.py + e.clientY - drag.current.y }));
  };
  const onPointerUp = () => (drag.current = null);

  const apply = async () => {
    if (!img) return;
    setBusy(true);
    try {
      const outW = Math.min(outputWidth, Math.round(W / scale)) || outputWidth;
      const outH = Math.round(outW / aspect);
      const c = document.createElement("canvas");
      c.width = outW;
      c.height = outH;
      const ctx = c.getContext("2d")!;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, -pos.x / scale, -pos.y / scale, W / scale, H / scale, 0, 0, outW, outH);
      const blob = await new Promise<Blob | null>((res) => c.toBlob(res, "image/webp", 0.85));
      const finalBlob =
        blob && blob.type === "image/webp" ? blob : await new Promise<Blob | null>((res) => c.toBlob(res, "image/jpeg", 0.88));
      if (!finalBlob) throw new Error("Could not create the image");
      await onDone(finalBlob);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal title={`Crop image (${aspect === 16 / 9 ? "16:9" : aspect === 4 / 3 ? "4:3" : aspect.toFixed(2)})`} onClose={onCancel} wide>
      <div className="space-y-4">
        <div ref={boxRef} className="w-full">
          <div
            className="relative overflow-hidden rounded-xl bg-slate-900 touch-none cursor-grab active:cursor-grabbing select-none"
            style={{ width: W, height: H }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            {img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt=""
                draggable={false}
                className="absolute max-w-none pointer-events-none"
                style={{ left: pos.x, top: pos.y, width: iw, height: ih }}
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            )}
            <div className="absolute inset-0 ring-2 ring-inset ring-[#C5A059] pointer-events-none rounded-xl" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ZoomIn className="w-4 h-4 text-[#64748B]" />
          <input type="range" min={1} max={4} step={0.01} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="flex-1 accent-[#C5A059]" />
        </div>
        <p className="text-xs text-[#64748B]">Drag the picture to choose what stays in the frame.</p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="gold" onClick={apply} disabled={!img || busy}>
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Crop className="w-4 h-4" />} Crop & upload
          </Button>
        </div>
      </div>
    </Modal>
  );
}
