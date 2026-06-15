import { getItems } from "@/lib/airtable";
import { ItemGrid } from "@/components/ItemGrid";

export const revalidate = 60;

export default async function Home() {
  const items = await getItems();

  return (
    <main>
      <header className="header">
        <div className="header-inner">
          <h1 className="wordmark">HAUL</h1>
          <p className="tagline">vintage finds · dm to buy</p>
        </div>
      </header>

      <section className="grid-section">
        <ItemGrid items={items} />
      </section>

      <footer className="footer">
        <p>© HAUL — stock moves fast</p>
      </footer>

      <style>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 10;
          border-bottom: 1px solid var(--border);
          backdrop-filter: blur(12px);
          background: rgba(12, 11, 10, 0.85);
        }
        .header-inner {
          max-width: 1400px;
          margin: 0 auto;
          padding: 20px 24px;
          display: flex;
          align-items: baseline;
          gap: 16px;
        }
        .wordmark {
          font-family: var(--font-serif);
          font-size: clamp(28px, 4vw, 40px);
          letter-spacing: 0.08em;
          margin: 0;
          color: var(--text);
        }
        .tagline {
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
          margin: 0;
        }
        .grid-section {
          max-width: 1400px;
          margin: 0 auto;
          padding: 40px 24px 80px;
        }
        .footer {
          border-top: 1px solid var(--border);
          text-align: center;
          padding: 24px;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
        }
      `}</style>
    </main>
  );
}
