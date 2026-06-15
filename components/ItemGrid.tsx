"use client";

import { useState } from "react";
import Image from "next/image";
import type { Item } from "@/lib/airtable";
import { ItemModal } from "./ItemModal";

function formatPrice(price: number) {
  return price % 1 === 0 ? `$${price}` : `$${price.toFixed(2)}`;
}

export function ItemGrid({ items }: { items: Item[] }) {
  const [selected, setSelected] = useState<Item | null>(null);

  if (items.length === 0) {
    return (
      <div className="empty">
        <p>Nothing here yet. Check back soon.</p>
        <style>{`
          .empty {
            text-align: center;
            padding: 120px 24px;
            color: var(--muted);
            font-size: 14px;
            letter-spacing: 0.05em;
          }
        `}</style>
      </div>
    );
  }

  return (
    <>
      <div className="grid">
        {items.map((item) => (
          <button
            key={item.id}
            className={`card ${item.sold ? "card--sold" : ""}`}
            onClick={() => setSelected(item)}
            aria-label={`${item.description || "Item"}, $${item.price}${item.sold ? ", sold" : ""}`}
          >
            <div className="card-photo-wrap">
              <div className="card-photo">
                {item.photo ? (
                  <Image
                    src={item.photo}
                    alt={item.description || "Item photo"}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="photo-img"
                    style={{ objectFit: "contain" }}
                  />
                ) : (
                  <div className="photo-placeholder" />
                )}
              </div>
              {item.sold && <span className="sold-badge">SOLD</span>}
            </div>

            <div className="card-meta">
              <span className="price">{formatPrice(item.price)}</span>
              {item.size && <span className="size">{item.size}</span>}
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <ItemModal item={selected} onClose={() => setSelected(null)} />
      )}

      <style>{`
        .grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2px;
        }

        @media (min-width: 640px) {
          .grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (min-width: 1024px) {
          .grid { grid-template-columns: repeat(4, 1fr); }
        }

        .card {
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 0;
          transition: transform 0.15s ease;
        }

        .card:hover .card-photo {
          background: #1a1917;
        }

        .card:hover {
          transform: scale(1.01);
        }

        .card--sold .card-photo {
          opacity: 0.45;
          filter: grayscale(0.4);
        }

        .card--sold .card-meta {
          opacity: 0.45;
        }

        .card--sold:hover .card-photo {
          opacity: 0.55;
        }

        .sold-badge {
          position: absolute;
          bottom: 10px;
          left: 10px;
          background: var(--red);
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.15em;
          padding: 3px 7px;
          font-family: var(--font-sans);
          z-index: 1;
        }

        .card-photo-wrap {
          position: relative;
        }

        .card-photo {
          aspect-ratio: 3/4;
          background: transparent;
          overflow: hidden;
          transition: background 0.15s ease;
          position: relative;
        }

        .photo-img {
          padding: 12px;
          transition: transform 0.2s ease;
        }

        .card:hover .photo-img {
          transform: scale(1.03);
        }

        .photo-placeholder {
          width: 100%;
          height: 100%;
          background: var(--surface);
        }

        .sold-badge {
          position: absolute;
          bottom: 10px;
          left: 10px;
          background: var(--red);
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.15em;
          padding: 3px 7px;
          font-family: var(--font-sans);
        }

        .card-meta {
          padding: 10px 2px 16px;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 8px;
        }

        .price {
          font-family: var(--font-serif);
          font-size: 18px;
          color: var(--text);
        }

        .size {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
        }
      `}</style>
    </>
  );
}
