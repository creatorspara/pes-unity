"use client";

import { ChevronLeft, ChevronRight, Expand, Images, MessageSquare, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { formatPostDate } from "@/lib/format";
import type { MigratedComment, MigratedImage } from "@/types/content";

interface PostContentProps {
  title: string;
  cleanHtml: string;
  images: MigratedImage[];
  credits: string[];
  comments: MigratedComment[];
}

export function PostContent({
  title,
  cleanHtml,
  images,
  credits,
  comments,
}: PostContentProps) {
  const galleryImages = images.filter(
    (img) =>
      img.status === "local" &&
      img.localPath &&
      !img.originalUrl.toLowerCase().includes("creativecommons") &&
      !img.originalUrl.toLowerCase().includes("green_button") &&
      !img.originalUrl.toLowerCase().includes("click-here-to-download") &&
      !img.originalUrl.toLowerCase().includes("google-drive-logo") &&
      !img.originalUrl.toLowerCase().includes("638680956")
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, galleryImages.length]);

  const activeLightbox =
    lightboxIndex !== null ? galleryImages[lightboxIndex] : null;

  return (
    <div className="space-y-8">
      {/* Screenshot Gallery strip when multiple screenshots exist */}
      {galleryImages.length > 1 && (
        <section
          aria-labelledby="gallery-heading"
          className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2
              id="gallery-heading"
              className="flex items-center gap-2 font-display text-lg font-bold text-[#F8FAFC]"
            >
              <Images className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
              <span>Preview Gallery ({galleryImages.length})</span>
            </h2>
            <span className="text-xs text-[#8E95B0]">Click any preview to enlarge</span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {galleryImages.map((img, idx) => (
              <button
                key={`${img.localPath}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0D14] transition-all hover:border-[#7957FF]/60"
                aria-label={`Open screenshot ${idx + 1} for ${title}`}
              >
                <Image
                  src={img.localPath!}
                  alt={img.alt || `${title} screenshot ${idx + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B0D14]/85 text-[#F8FAFC] opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Preserved Article Body */}
      <section
        aria-label="Article content"
        className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-8"
      >
        <div
          className="article-prose"
          dangerouslySetInnerHTML={{ __html: cleanHtml }}
        />
      </section>

      {/* Extracted Credits */}
      {credits.length > 0 && (
        <section
          aria-label="Mod credits"
          className="rounded-[16px] border border-white/[0.08] bg-[#141824]/90 p-5 sm:p-6"
        >
          <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
            Credits &amp; Authors
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2 text-xs text-[#CBD5E1]">
            {credits.map((credit, idx) => (
              <li
                key={`${credit}-${idx}`}
                className="rounded-lg border border-white/[0.08] bg-[#1B2030] px-3 py-1.5"
              >
                {credit}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Preserved Blogger Community Comments */}
      {comments.length > 0 && (
        <section
          aria-labelledby="comments-heading"
          className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-7"
        >
          <h2
            id="comments-heading"
            className="flex items-center gap-2 font-display text-xl font-bold text-[#F8FAFC]"
          >
            <MessageSquare className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
            <span>Archived Community Comments ({comments.length})</span>
          </h2>
          <p className="mt-1 text-xs text-[#8E95B0]">
            Preserved from the original PES Unity Blogger thread.
          </p>
          <ul className="mt-4 space-y-3">
            {comments.map((comment) => (
              <li
                key={comment.id}
                className="rounded-xl border border-white/[0.08] bg-[#1B2030]/85 p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#F8FAFC]">{comment.author}</span>
                  <time dateTime={comment.publishedAt} className="text-[#8E95B0]">
                    {formatPostDate(comment.publishedAt)}
                  </time>
                </div>
                <p className="mt-2 text-sm text-[#CBD5E1]">{comment.bodyText}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Gallery Lightbox Dialog */}
      {activeLightbox && activeLightbox.localPath && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D14]/95 p-4 backdrop-blur-xl"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-white/[0.12] bg-[#141824] p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#8E95B0]">
                Screenshot {(lightboxIndex ?? 0) + 1} of {galleryImages.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/[0.12] bg-[#1B2030] text-[#F8FAFC] hover:border-[#7957FF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#0B0D14]">
              <Image
                src={activeLightbox.localPath}
                alt={activeLightbox.alt || title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((i) =>
                      i === null
                        ? null
                        : (i - 1 + galleryImages.length) % galleryImages.length
                    )
                  }
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-xl border border-white/[0.1] bg-[#1B2030] px-3 text-xs font-semibold text-[#F8FAFC] hover:border-[#7957FF]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((i) =>
                      i === null ? null : (i + 1) % galleryImages.length
                    )
                  }
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-xl border border-white/[0.1] bg-[#1B2030] px-3 text-xs font-semibold text-[#F8FAFC] hover:border-[#7957FF]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
