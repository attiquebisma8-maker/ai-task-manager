"use client";

import Image from "next/image";
import { useRef, useState, type MouseEvent } from "react";
import type { ResolvedImage } from "@/lib/images";
import { ProductCover } from "./ProductCover";

export function Gallery({ images, title }: { images: ResolvedImage[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [switched, setSwitched] = useState(false); // fade only after the first change, so the first paint is instant
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const dialog = useRef<HTMLDialogElement>(null);

  if (images.length === 0) {
    return <ProductCover image={null} title={title} sizes="100vw" />;
  }

  const current = images[index];
  const count = images.length;
  const go = (step: number) => {
    setZoomed(false);
    setSwitched(true);
    setIndex((i) => (i + step + count) % count);
  };

  const moveOrigin = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="block w-full cursor-zoom-in rounded-2xl"
        aria-label={`Enlarge image: ${current.alt}`}
      >
        <ProductCover key={current.src} image={current} title={title} sizes="(min-width: 768px) 50vw, 100vw" preload={index === 0} className={switched ? "fade-in" : ""} />
      </button>

      {count > 1 && (
        <ul className="mt-3 grid grid-cols-6 gap-2" aria-label="Product images">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => {
                  setSwitched(true);
                  setIndex(i);
                }}
                aria-label={`Show image ${i + 1} of ${count}: ${img.alt}`}
                aria-current={i === index}
                className={`relative block aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface ring-offset-2 ring-offset-bg transition ${
                  i === index ? "ring-2 ring-accent" : "opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={img.src} alt="" fill sizes="80px" className="object-contain p-1" placeholder="blur" blurDataURL={img.blurDataURL} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        aria-label={`${title} images`}
        onClose={() => setZoomed(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-[#140a0c] p-0 text-cream"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <p aria-live="polite">
              {index + 1} / {count}
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed} className="rounded-full border border-white/30 px-4 py-2 hover:bg-white/10">
                {zoomed ? "Zoom out" : "Zoom in"}
              </button>
              <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-white/30 px-4 py-2 hover:bg-white/10" autoFocus>
                Close
              </button>
            </div>
          </div>

          <div
            className={`relative flex-1 overflow-hidden ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
            onClick={(e) => {
              moveOrigin(e);
              setZoomed((z) => !z);
            }}
            onPointerMove={(e) => zoomed && moveOrigin(e)}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              quality={90}
              className="zoomable fade-in object-contain p-4"
              style={{ transform: zoomed ? "scale(2.2)" : "none", transformOrigin: origin }}
            />
          </div>

          {count > 1 && (
            <div className="flex justify-center gap-3 px-4 py-4">
              <button type="button" onClick={() => go(-1)} className="rounded-full border border-white/30 px-5 py-2 hover:bg-white/10">
                <span aria-hidden>←</span> Previous
              </button>
              <button type="button" onClick={() => go(1)} className="rounded-full border border-white/30 px-5 py-2 hover:bg-white/10">
                Next <span aria-hidden>→</span>
              </button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
