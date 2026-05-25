import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { loadJSON, saveJSON } from "@/lib/storage";
import { useAdmin } from "@/lib/admin";
import { Plus, Trash2, CheckCircle2, Circle, Clock, Target, Users, ShieldCheck, UtensilsCrossed } from "lucide-react";

export const Route = createFileRoute("/activities")({
  head: () => ({ meta: [{ title: "Activities — Sarit Shop" }, { name: "description", content: "Daily activities, briefings and shift tasks at Sarit Shop." }] }),
  component: ActivitiesPage,
});

interface Task {
  id: string;
  text: string;
  done: boolean;
}

interface Board {
  key: string;
  title: string;
  icon: any;
  color: string;
  tasks: Task[];
}

const DEFAULT_BOARDS: Board[] = [
  {
    key: "sales",
    title: "Sales & Activations",
    icon: Target,
    color: "bg-primary",
    tasks: [
      { id: "t1", text: "Morning briefing 8:30am", done: true },
      { id: "t2", text: "Hit daily M-PESA registrations target", done: false },
      { id: "t3", text: "Showcase new device offers at entrance", done: false },
    ],
  },
  {
    key: "customer",
    title: "Customer Service",
    icon: Users,
    color: "bg-emerald-600",
    tasks: [
      { id: "t4", text: "Resolve all pending SIM swap tickets", done: false },
      { id: "t5", text: "Restock customer waiting area", done: true },
    ],
  },
  {
    key: "security",
    title: "Security Checks",
    icon: ShieldCheck,
    color: "bg-slate-700",
    tasks: [
      { id: "t6", text: "Open shop & inspect alarms", done: true },
      { id: "t7", text: "CCTV log review", done: false },
    ],
  },
  {
    key: "kitchen",
    title: "Kitchen & Welfare",
    icon: UtensilsCrossed,
    color: "bg-orange-500",
    tasks: [
      { id: "t8", text: "10am tea ready", done: true },
      { id: "t9", text: "Lunch: pilau & kachumbari", done: false },
    ],
  },
];

function ActivitiesPage() {
  const [boards, setBoards] = useState<Board[]>(DEFAULT_BOARDS);
  const { isAdmin } = useAdmin();

  useEffect(() => {
    const s = loadJSON<Board[] | null>("sarit.activities.v1", null);
    if (s) setBoards(s);
  }, []);

  const update = (next: Board[]) => {
    setBoards(next);
    saveJSON("sarit.activities.v1", next);
  };

  const addTask = (bi: number, text: string) => {
    if (!text.trim()) return;
    const copy = structuredClone(boards);
    copy[bi].tasks.push({ id: crypto.randomUUID(), text: text.trim(), done: false });
    update(copy);
  };

  const toggle = (bi: number, ti: number) => {
    const copy = structuredClone(boards);
    copy[bi].tasks[ti].done = !copy[bi].tasks[ti].done;
    update(copy);
  };

  const remove = (bi: number, ti: number) => {
    const copy = structuredClone(boards);
    copy[bi].tasks.splice(ti, 1);
    update(copy);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Daily Activities</h1>
            <p className="mt-2 text-muted-foreground">Track today's shop operations across every team.</p>
          </div>
          <div className="hidden items-center gap-2 rounded-lg border bg-card px-4 py-2 text-sm shadow-sm md:flex">
            <Clock className="h-4 w-4 text-primary" />
            <span>{new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {boards.map((b, bi) => (
            <BoardCard
              key={b.key}
              board={b}
              isAdmin={isAdmin}
              onToggle={(ti) => toggle(bi, ti)}
              onRemove={(ti) => remove(bi, ti)}
              onAdd={(text) => addTask(bi, text)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function BoardCard({
  board,
  isAdmin,
  onToggle,
  onRemove,
  onAdd,
}: {
  board: Board;
  isAdmin: boolean;
  onToggle: (ti: number) => void;
  onRemove: (ti: number) => void;
  onAdd: (text: string) => void;
}) {
  const [text, setText] = useState("");
  const done = board.tasks.filter((t) => t.done).length;
  const pct = board.tasks.length ? Math.round((done / board.tasks.length) * 100) : 0;

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${board.color} text-white`}>
          <board.icon className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-foreground">{board.title}</h3>
          <div className="text-xs text-muted-foreground">{done}/{board.tasks.length} done · {pct}%</div>
        </div>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
      </div>

      <ul className="mt-4 space-y-2">
        {board.tasks.map((t, ti) => (
          <li key={t.id} className="flex items-center gap-2 rounded-lg border bg-background p-2">
            <button onClick={() => onToggle(ti)} className="text-primary">
              {t.done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
            </button>
            <span className={`flex-1 text-sm ${t.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{t.text}</span>
            {isAdmin && (
              <button onClick={() => onRemove(ti)} className="text-muted-foreground hover:text-destructive">
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </li>
        ))}
      </ul>

      {isAdmin ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onAdd(text);
            setText("");
          }}
          className="mt-3 flex gap-2"
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a task…"
            className="flex-1 rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <Plus className="h-4 w-4" /> Add
          </button>
        </form>
      ) : (
        <div className="mt-3 rounded-md border border-dashed bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
          Sign in as Admin to add tasks
        </div>
      )}
    </div>
  );
}
