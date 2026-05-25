import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { EditableImage } from "@/components/EditableImage";
import { loadJSON, saveJSON } from "@/lib/storage";
import { useAdmin } from "@/lib/admin";
import { Crown, Star, Megaphone, Shield, UtensilsCrossed, Pencil, Check, Plus, Trash2, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [{ title: "Team — Sarit Shop" }, { name: "description", content: "The Sarit Shop family — Manager, Team Leaders, Brand Ambassadors, Security and Kitchen staff." }] }),
  component: TeamPage,
});

interface Member {
  id: string;
  name: string;
  role: string;
}

interface Category {
  key: string;
  title: string;
  subtitle: string;
  icon: any;
  accent: string;
  members: Member[];
}

const DEFAULT_CATEGORIES: Category[] = [
  {
    key: "manager",
    title: "Manager",
    subtitle: "Shop leadership",
    icon: Crown,
    accent: "from-yellow-400 to-amber-500",
    members: [{ id: "m1", name: "James Mwangi", role: "Shop Manager" }],
  },
  {
    key: "leaders",
    title: "Team Leaders",
    subtitle: "Supervisors on the floor",
    icon: Star,
    accent: "from-emerald-500 to-green-600",
    members: [
      { id: "l1", name: "Grace Wanjiku", role: "Sales Team Leader" },
      { id: "l2", name: "Brian Otieno", role: "Service Team Leader" },
    ],
  },
  {
    key: "ambassadors",
    title: "Brand Ambassadors",
    subtitle: "Customer-facing experts",
    icon: Megaphone,
    accent: "from-green-500 to-teal-500",
    members: [
      { id: "a1", name: "Faith Akinyi", role: "Brand Ambassador" },
      { id: "a2", name: "Kevin Kiprono", role: "Brand Ambassador" },
      { id: "a3", name: "Sharon Njeri", role: "Brand Ambassador" },
      { id: "a4", name: "Daniel Mutua", role: "Brand Ambassador" },
    ],
  },
  {
    key: "security",
    title: "Security Staff",
    subtitle: "Keeping us safe",
    icon: Shield,
    accent: "from-slate-600 to-slate-800",
    members: [
      { id: "s1", name: "Peter Kamau", role: "Senior Guard" },
      { id: "s2", name: "Mercy Atieno", role: "Guard" },
    ],
  },
  {
    key: "kitchen",
    title: "Kitchen Staff",
    subtitle: "Fueling the team",
    icon: UtensilsCrossed,
    accent: "from-orange-500 to-red-500",
    members: [
      { id: "k1", name: "Esther Wambui", role: "Head Cook" },
      { id: "k2", name: "Joseph Mbugua", role: "Kitchen Assistant" },
    ],
  },
];

const FALLBACK_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'><rect width='200' height='200' fill='%23e6f4ea'/><circle cx='100' cy='80' r='38' fill='%2300b140'/><path d='M30 200c0-40 30-70 70-70s70 30 70 70' fill='%2300b140'/></svg>`,
  );

function TeamPage() {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const { isAdmin } = useAdmin();

  useEffect(() => {
    const saved = loadJSON<Category[] | null>("sarit.team.v1", null);
    if (saved) setCategories(saved);
  }, []);

  const update = (next: Category[]) => {
    setCategories(next);
    saveJSON("sarit.team.v1", next);
  };

  const addMember = (ci: number) => {
    const copy = structuredClone(categories);
    copy[ci].members.push({ id: crypto.randomUUID(), name: "New member", role: copy[ci].title });
    update(copy);
  };

  const removeMember = (ci: number, mi: number) => {
    const copy = structuredClone(categories);
    copy[ci].members.splice(mi, 1);
    update(copy);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-4xl font-bold text-foreground">Our Team</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          The people behind Sarit Shop.{" "}
          {isAdmin ? (
            <span className="inline-flex items-center gap-1 text-primary"><ShieldCheck className="h-4 w-4" /> Admin mode: hover photos to upload, click names to edit.</span>
          ) : (
            "Sign in as Admin to add or edit members."
          )}
        </p>

        <div className="mt-10 space-y-12">
          {categories.map((cat, ci) => (
            <section key={cat.key}>
              <div className="flex items-center gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br ${cat.accent} text-white shadow`}>
                  <cat.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-foreground">{cat.title}</h2>
                  <p className="text-sm text-muted-foreground">{cat.subtitle}</p>
                </div>
                {isAdmin && (
                  <button
                    onClick={() => addMember(ci)}
                    className="inline-flex items-center gap-1 rounded-md border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add member
                  </button>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {cat.members.map((m, mi) => (
                  <MemberCard
                    key={m.id}
                    member={m}
                    isAdmin={isAdmin}
                    onRemove={() => removeMember(ci, mi)}
                    onChange={(nm) => {
                      const copy = structuredClone(categories);
                      copy[ci].members[mi] = nm;
                      update(copy);
                    }}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function MemberCard({ member, isAdmin, onChange, onRemove }: { member: Member; isAdmin: boolean; onChange: (m: Member) => void; onRemove: () => void }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(member.name);
  const [role, setRole] = useState(member.role);

  const save = () => {
    onChange({ ...member, name: name.trim() || member.name, role: role.trim() || member.role });
    setEditing(false);
  };

  return (
    <div className="group/card relative overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-md">
      {isAdmin && (
        <button
          onClick={onRemove}
          className="absolute right-2 top-2 z-10 rounded-full bg-background/90 p-1.5 text-muted-foreground opacity-0 shadow transition hover:text-destructive group-hover/card:opacity-100"
          aria-label="Remove member"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      )}
      <div className="aspect-square bg-muted">
        {isAdmin ? (
          <EditableImage
            storageKey={`sarit.photo.${member.id}`}
            fallback={FALLBACK_AVATAR}
            alt={member.name}
            className="h-full w-full"
          />
        ) : (
          <ReadOnlyPhoto storageKey={`sarit.photo.${member.id}`} fallback={FALLBACK_AVATAR} alt={member.name} />
        )}
      </div>
      <div className="p-4">
        {editing && isAdmin ? (
          <div className="space-y-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border bg-background px-2 py-1 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-md border bg-background px-2 py-1 text-xs text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={save}
              className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground"
            >
              <Check className="h-3 w-3" /> Save
            </button>
          </div>
        ) : (
          <button onClick={() => isAdmin && setEditing(true)} disabled={!isAdmin} className="group block w-full text-left disabled:cursor-default">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-semibold text-foreground">{member.name}</div>
                <div className="text-xs text-muted-foreground">{member.role}</div>
              </div>
              {isAdmin && <Pencil className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />}
            </div>
          </button>
        )}
      </div>
    </div>
  );
}

function ReadOnlyPhoto({ storageKey, fallback, alt }: { storageKey: string; fallback: string; alt: string }) {
  const [src, setSrc] = useState(fallback);
  useEffect(() => {
    setSrc(loadJSON<string>(storageKey, fallback));
  }, [storageKey, fallback]);
  return <img src={src} alt={alt} className="h-full w-full object-cover" />;
}
