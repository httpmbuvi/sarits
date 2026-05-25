import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { EditableImage } from "@/components/EditableImage";
import { loadJSON, saveJSON } from "@/lib/storage";
import { useAdmin } from "@/lib/admin";
import { Cake, Trophy, Music, Gamepad2, Heart, Plus, Trash2 } from "lucide-react";

export const Route = createFileRoute("/fun")({
  head: () => ({ meta: [{ title: "Fun Zone — Sarit Shop" }, { name: "description", content: "Birthdays, outings, games and good vibes at Sarit Shop." }] }),
  component: FunPage,
});

interface Event {
  id: string;
  title: string;
  date: string;
  category: string;
}

const ICONS: Record<string, any> = {
  Birthday: Cake,
  Award: Trophy,
  Music: Music,
  Game: Gamepad2,
  Outing: Heart,
};

const FALLBACK_BANNER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'><defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='%2300b140'/><stop offset='1' stop-color='%23ffcc00'/></linearGradient></defs><rect width='800' height='400' fill='url(%23g)'/><text x='50%' y='52%' text-anchor='middle' fill='white' font-family='sans-serif' font-size='42' font-weight='bold'>Sarit Shop · Fun Zone</text></svg>`,
  );

const DEFAULT_EVENTS: Event[] = [
  { id: "e1", title: "Grace's Birthday Cake-cutting", date: "2026-05-14", category: "Birthday" },
  { id: "e2", title: "Top Seller of the Month — Faith", date: "2026-05-05", category: "Award" },
  { id: "e3", title: "Team Karaoke Night", date: "2026-05-22", category: "Music" },
  { id: "e4", title: "FIFA Tournament — Staff Room", date: "2026-05-18", category: "Game" },
  { id: "e5", title: "Nairobi National Park Outing", date: "2026-06-07", category: "Outing" },
];

function FunPage() {
  const [events, setEvents] = useState<Event[]>(DEFAULT_EVENTS);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [cat, setCat] = useState("Birthday");
  const { isAdmin } = useAdmin();

  useEffect(() => {
    const s = loadJSON<Event[] | null>("sarit.fun.v1", null);
    if (s) setEvents(s);
  }, []);

  const update = (next: Event[]) => {
    setEvents(next);
    saveJSON("sarit.fun.v1", next);
  };

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    update([{ id: crypto.randomUUID(), title: title.trim(), date, category: cat }, ...events]);
    setTitle("");
    setDate("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground">Fun Zone</h1>
        <p className="mt-2 text-muted-foreground">Because Sarit Shop is more than just a workplace — it's family.</p>

        <div className="mt-8 overflow-hidden rounded-2xl border shadow-sm">
          {isAdmin ? (
            <EditableImage
              storageKey="sarit.fun.banner"
              fallback={FALLBACK_BANNER}
              alt="Sarit Shop fun banner"
              className="aspect-[3/1] w-full"
            />
          ) : (
            <img
              src={loadJSON<string>("sarit.fun.banner", FALLBACK_BANNER)}
              alt="Sarit Shop fun banner"
              className="aspect-[3/1] w-full object-cover"
            />
          )}
        </div>

        {isAdmin && (
          <form onSubmit={add} className="mt-8 grid gap-3 rounded-2xl border bg-card p-5 shadow-sm sm:grid-cols-[1fr_auto_auto_auto]">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Event name (e.g. Pizza Friday)"
              className="rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {Object.keys(ICONS).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
            <button className="inline-flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
              <Plus className="h-4 w-4" /> Add Event
            </button>
          </form>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => {
            const Icon = ICONS[ev.category] ?? Heart;
            return (
              <div key={ev.id} className="rounded-2xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => update(events.filter((e) => e.id !== ev.id))}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <h3 className="mt-4 font-bold text-foreground">{ev.title}</h3>
                <div className="mt-1 text-xs text-muted-foreground">
                  {new Date(ev.date).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "long", year: "numeric" })} · {ev.category}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
