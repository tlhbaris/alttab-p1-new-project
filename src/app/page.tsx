// Ana sayfa: tarihe göre sıralı etkinlik listesi.
import Link from "next/link";
import { connection } from "next/server";
import { listEvents } from "@/lib/services";

export default async function HomePage() {
  await connection(); // sayfa derlemede değil, her istekte güncel veriyle üretilsin
  const events = listEvents();

  return (
    <>
      <h1>
        Etkinlikler <span className="count">{events.length}</span>
      </h1>
      {events.length === 0 ? (
        <div className="empty">
          <p>Henüz etkinlik yok.</p>
          <Link href="/events/new">İlk etkinliği oluştur</Link>
        </div>
      ) : (
        <ul className="agenda">
          {events.map(
            ({ id, title, date, location, registeredCount, capacity }) => (
              <li key={id}>
                <Link className="event" href={`/events/${id}`}>
                  <time dateTime={date}>
                    <strong>{Number(date.slice(-2))}</strong>
                    {new Date(date).toLocaleDateString("tr-TR", {
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </time>
                  <span>
                    <strong className="event-title">{title}</strong>
                    <span className="location">
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {location}
                    </span>
                  </span>
                  <span className="capacity">
                    <span>
                      {registeredCount} / {capacity}
                    </span>
                    {registeredCount >= capacity ? "Dolu" : "Kayıtlı"}
                    <progress
                      aria-hidden="true"
                      value={registeredCount}
                      max={capacity}
                    />
                  </span>
                  <span className="arrow" aria-hidden="true">
                    ›
                  </span>
                </Link>
              </li>
            ),
          )}
        </ul>
      )}
    </>
  );
}
