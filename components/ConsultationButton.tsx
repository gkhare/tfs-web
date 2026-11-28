"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

const bookingUrl = "https://calendly.com/thefinancesuiteadmin/30min";

interface ConsultationButtonProps {
  children: ReactNode;
  className?: string;
}

export default function ConsultationButton({
  children,
  className,
}: ConsultationButtonProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          setLoading(true);
          setOpen(true);
        }}
      >
        {children}
      </button>
      {open &&
        createPortal(
          <dialog
            ref={dialog}
            aria-labelledby={titleId}
            onClose={() => setOpen(false)}
            className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[calc(100dvh-2rem)] overflow-auto rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-black/60"
          >
            <div className="flex items-center justify-between gap-4 border-b border-gray-100 px-4 py-3">
              <h2 id={titleId} className="text-base font-bold text-[#0b1f44]">
                Book a Free Consultation
              </h2>
              <button
                type="button"
                aria-label="Close booking"
                onClick={() => dialog.current?.close()}
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative">
              {loading && (
                <p role="status" className="absolute inset-x-0 top-4 text-center text-sm text-gray-600">
                  Loading available appointments...
                </p>
              )}
              <iframe
                title="Select a Date & Time - Calendly"
                src={`${bookingUrl}?embed_type=Inline&primary_color=c9a24a`}
                className="h-[min(700px,70dvh)] w-full border-0"
                onLoad={() => setLoading(false)}
                onError={() => setLoading(false)}
              />
            </div>
            <p className="border-t border-gray-100 px-4 py-3 text-center text-xs text-gray-600">
              Having trouble loading?{" "}
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2d487d] underline">
                Open Calendly directly
              </a>
            </p>
          </dialog>,
          document.body
        )}
    </>
  );
}
