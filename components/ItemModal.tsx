"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import type { Item } from "@/lib/airtable";

const INSTAGRAM_HANDLE =
  process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "hauledvintage";

export function ItemModal({
  item,
  onClose,
}: {
  item: Item;
  onClose: () => void;
}) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  function handleDM() {
    const details = [
      `Hi! I'm interested in this item from HAUL:`,
      item.description ? `"${item.description}"` : "",
      `Size: ${item.size || "N/A"}`,
      `Price: ${item.price % 1 === 0 ? `$${item.price}` : `$${item.price.toFixed(2)}`}`,
    ]
      .filter(Boolean)
      .join("\n");

    navigator.clipboard.writeText(details).catch(() => {});
    window.open(`https://instagram.com/${INSTAGRAM_HANDLE}`, "_blank");
  }

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal-inner">
          <div className={`modal-photo${item.sold ? " modal-photo--sold" : ""}`}>
            {item.photo ? (
              <Image
                src={item.photo}
                alt={item.description || "Item photo"}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain" }}
                className="modal-img"
                priority
              />
            ) : (
              <div className="modal-photo-empty" />
            )}
          </div>

          <div className="modal-details">
            <div className="modal-price-row">
              <span className="modal-price">{item.price % 1 === 0 ? `$${item.price}` : `$${item.price.toFixed(2)}`}</span>
              {item.size && <span className="modal-size">{item.size}</span>}
            </div>

            {item.description && (
              <p className="modal-desc">{item.description}</p>
            )}

            {!item.sold && (
              <button className="dm-btn" onClick={handleDM}>
                <span>DM to buy</span>
                <span className="dm-arrow">→</span>
              </button>
            )}

            {item.sold && (
              <span className="modal-sold-chip">SOLD</span>
            )}

            <p className="dm-hint">
              {!item.sold &&
                "Tapping the button copies item details + opens Instagram."}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(12, 11, 10, 0.88);
          backdrop-filter: blur(8px);
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          animation: fade-in 0.15s ease;
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal {
          position: relative;
          background: var(--surface);
          border: 1px solid var(--border);
          width: 100%;
          max-width: 860px;
          max-height: 92vh;
          overflow-y: auto;
          animation: slide-up 0.2s ease;
        }

        @keyframes slide-up {
          from { transform: translateY(16px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .close-btn {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 2;
          background: var(--bg);
          border: 1px solid var(--border);
          color: var(--muted);
          width: 36px;
          height: 36px;
          cursor: pointer;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.1s;
        }

        .close-btn:hover {
          color: var(--text);
        }

        .modal-inner {
          display: grid;
          grid-template-columns: 1fr;
        }

        @media (min-width: 600px) {
          .modal-inner {
            grid-template-columns: 1fr 1fr;
          }
        }

        .modal-photo {
          position: relative;
          aspect-ratio: 3/4;
          background: var(--bg);
          overflow: hidden;
        }

        .modal-img {
          padding: 24px;
        }

        .modal-photo-empty {
          width: 100%;
          height: 100%;
          background: var(--bg);
        }

        .modal-photo--sold {
          opacity: 0.45;
          filter: grayscale(0.4);
        }

        .modal-sold-chip {
          display: inline-block;
          align-self: flex-start;
          background: var(--red);
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.15em;
          padding: 3px 7px;
          font-family: var(--font-sans);
        }

        .modal-details {
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          justify-content: center;
        }

        .modal-price-row {
          display: flex;
          align-items: baseline;
          gap: 16px;
        }

        .modal-price {
          font-family: var(--font-serif);
          font-size: 42px;
          color: var(--text);
          line-height: 1;
        }

        .modal-size {
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--muted);
          border: 1px solid var(--border);
          padding: 4px 10px;
        }

        .modal-desc {
          font-size: 15px;
          line-height: 1.6;
          color: var(--text);
          margin: 0;
        }

        .dm-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--text);
          color: var(--bg);
          border: none;
          padding: 16px 20px;
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.15s ease;
          margin-top: 4px;
        }

        .dm-btn:hover {
          background: #d9d2c8;
        }

        .dm-arrow {
          font-size: 18px;
          font-weight: 400;
        }

        .sold-notice {
          font-size: 14px;
          color: var(--muted);
          margin: 0;
          font-style: italic;
        }

        .dm-hint {
          font-size: 11px;
          color: var(--muted);
          margin: 0;
          letter-spacing: 0.03em;
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
}
