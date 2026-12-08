import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from "react";
import { createPortal } from "react-dom";

export type GalleryPhoto = { src: string; alt: string; caption?: string };

type GalleryLightboxProps = {
  photos: readonly GalleryPhoto[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export function GalleryLightbox({ photos, index, onIndexChange, onClose }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const backdropPress = useRef(false);
  const photo = photos[index];

  // A native modal traps focus and makes the page behind it inert.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.documentElement;
    const body = document.body;
    const previousOverflow = root.style.overflow;
    const previousGutter = root.style.scrollbarGutter;
    const previousBodyOverflow = body.style.overflow;

    root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      if (dialog.open) dialog.close();
      root.style.overflow = previousOverflow;
      root.style.scrollbarGutter = previousGutter;
      body.style.overflow = previousBodyOverflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const rail = thumbnailsRef.current;
    const selected = rail?.querySelector<HTMLButtonElement>('[aria-current="true"]');
    if (!rail || !selected) return;

    rail.scrollTo({
      left: selected.offsetLeft - (rail.clientWidth - selected.clientWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [index]);

  const navigate = (direction: number) => onIndexChange((index + direction + photos.length) % photos.length);

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    switch (event.key) {
      case "Tab": {
        const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === event.currentTarget)) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
        break;
      }
      case "ArrowLeft":
        event.preventDefault();
        navigate(-1);
        break;
      case "ArrowRight":
        event.preventDefault();
        navigate(1);
        break;
      case "Home":
        event.preventDefault();
        onIndexChange(0);
        break;
      case "End":
        event.preventDefault();
        onIndexChange(photos.length - 1);
        break;
    }
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;

    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) navigate(dx < 0 ? 1 : -1);
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      className="gallery-lightbox"
      aria-label="Changes Wellness Center photo gallery"
      aria-modal="true"
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onPointerDown={(event) => {
        backdropPress.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && backdropPress.current) onClose();
      }}
    >
      <button type="button" className="gallery-lightbox-control gallery-lightbox-close" aria-label="Close gallery" onClick={onClose}>
        <X aria-hidden="true" size={26} strokeWidth={1.25} />
      </button>

      <div className="gallery-lightbox-layout">
        <button
          type="button"
          className="gallery-lightbox-control gallery-lightbox-previous"
          aria-label="Previous photo"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft aria-hidden="true" size={32} strokeWidth={1.25} />
        </button>

        <figure
          className="gallery-lightbox-stage"
          onTouchStart={(event) => {
            touchStart.current = event.touches.length === 1
              ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
              : null;
          }}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStart.current = null; }}
        >
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            aria-describedby={photo.caption ? "gallery-photo-caption" : undefined}
            className="gallery-lightbox-image"
            draggable={false}
          />
          {photo.caption && (
            <figcaption key={`caption-${photo.src}`} id="gallery-photo-caption" className="gallery-lightbox-caption">
              {photo.caption}
            </figcaption>
          )}
        </figure>

        <button
          type="button"
          className="gallery-lightbox-control gallery-lightbox-next"
          aria-label="Next photo"
          onClick={() => navigate(1)}
        >
          <ChevronRight aria-hidden="true" size={32} strokeWidth={1.25} />
        </button>

        <div ref={thumbnailsRef} role="group" aria-label="All gallery photos" className="gallery-lightbox-thumbnails no-scrollbar">
          {photos.map((item, photoIndex) => (
            <button
              key={item.src}
              type="button"
              className="gallery-lightbox-thumbnail"
              aria-label={`View photo ${photoIndex + 1}: ${item.caption ?? item.alt}`}
              aria-current={index === photoIndex ? "true" : undefined}
              onClick={() => onIndexChange(photoIndex)}
            >
              <img src={item.src} alt="" draggable={false} />
            </button>
          ))}
        </div>
      </div>

      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        Photo {index + 1} of {photos.length}: {photo.caption ?? photo.alt}
      </p>
    </dialog>,
    document.body,
  );
}