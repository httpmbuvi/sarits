import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { useAdmin } from "@/lib/admin";
import { loadJSON, saveJSON, fileToDataUrl } from "@/lib/storage";
import { DEFAULT_PRODUCTS, PHONE_FALLBACK, type Product } from "@/lib/products";
import { Plus, Trash2, Upload, ShieldCheck, Lock } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Sarit Shop" }] }),
  component: AdminPage,
});

function AdminPage() {
  const { isAdmin } = useAdmin();

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="mx-auto max-w-md px-4 py-24 text-center">
          <Lock className="mx-auto h-12 w-12 text-muted-foreground" />
          <h1 className="mt-4 text-2xl font-bold text-foreground">Admin only</h1>
          <p className="mt-2 text-muted-foreground">
            Click the <strong>Admin</strong> button in the top right to sign in. Default password is{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">sarit2026</code>.
          </p>
          <Link to="/" className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">← Back to home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center gap-2 text-primary">
          <ShieldCheck className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Admin Dashboard</span>
        </div>
        <h1 className="mt-2 text-4xl font-bold text-foreground">Manage Sarit Shop</h1>
        <p className="mt-2 text-muted-foreground">
          Add, edit and remove products, team members and events. Changes appear instantly across the site.
        </p>

        <div className="mt-10 space-y-10">
          <ProductsAdmin />
          <HomepagePhotosAdmin />
          <QuickLinks />
        </div>
      </div>
    </div>
  );
}

function ProductsAdmin() {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [tag, setTag] = useState("New");
  const [image, setImage] = useState<string>(PHONE_FALLBACK);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const s = loadJSON<Product[] | null>("sarit.products.v1", null);
    if (s) setProducts(s);
  }, []);

  const update = (next: Product[]) => {
    setProducts(next);
    saveJSON("sarit.products.v1", next);
  };

  const onPickImg = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setImage(await fileToDataUrl(f));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;
    update([
      { id: crypto.randomUUID(), name: name.trim(), price: price.trim(), tag, image, addedAt: Date.now() },
      ...products,
    ]);
    setName("");
    setPrice("");
    setTag("New");
    setImage(PHONE_FALLBACK);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-foreground">Products</h2>
      <p className="mt-1 text-sm text-muted-foreground">Latest additions appear first on the home page and scroll in the marquee.</p>

      <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-[140px_1fr]">
        <div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="group relative aspect-square w-full overflow-hidden rounded-xl border bg-muted"
          >
            <img src={image} alt="Product preview" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Upload className="mr-1 h-4 w-4" /> <span className="text-xs">Upload</span>
            </div>
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPickImg} />
        </div>
        <div className="space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Product name" className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          <div className="grid gap-3 sm:grid-cols-2">
            <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price e.g. KSh 24,999" className="rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            <select value={tag} onChange={(e) => setTag(e.target.value)} className="rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
              {["New", "Hot", "Offer", "Trending", "Budget", "Premium"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <button className="inline-flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <Plus className="h-4 w-4" /> Add product
          </button>
        </div>
      </form>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-3 rounded-xl border bg-background p-3">
            <img src={p.image} alt={p.name} className="h-14 w-14 rounded-lg object-cover" />
            <div className="flex-1 min-w-0">
              <div className="truncate font-semibold text-foreground">{p.name}</div>
              <div className="text-xs text-muted-foreground">{p.price} · {p.tag}</div>
            </div>
            <button
              onClick={() => update(products.filter((x) => x.id !== p.id))}
              className="text-muted-foreground hover:text-destructive"
              aria-label="Delete product"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function QuickLinks() {
  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-foreground">Other content</h2>
      <p className="mt-1 text-sm text-muted-foreground">Edit team members, daily activities and fun events directly on their pages — admin tools appear when you're signed in.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Link to="/team" className="rounded-xl border p-4 hover:border-primary hover:shadow">
          <div className="font-semibold text-foreground">Team</div>
          <div className="text-xs text-muted-foreground">Add members, edit names & photos</div>
        </Link>
        <Link to="/activities" className="rounded-xl border p-4 hover:border-primary hover:shadow">
          <div className="font-semibold text-foreground">Activities</div>
          <div className="text-xs text-muted-foreground">Add daily tasks to each board</div>
        </Link>
        <Link to="/fun" className="rounded-xl border p-4 hover:border-primary hover:shadow">
          <div className="font-semibold text-foreground">Fun Zone</div>
          <div className="text-xs text-muted-foreground">Add events, change banner</div>
        </Link>
      </div>
    </section>
  );
}

interface GalleryImage { id: string; src: string; caption: string; description?: string; }
const GALLERY_KEY = "sarit.gallery.v1";
const GALLERY_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'><rect width='600' height='400' fill='%2300b140'/><text x='50%' y='50%' text-anchor='middle' dominant-baseline='middle' fill='white' font-family='sans-serif' font-size='28' font-weight='700'>New Photo</text></svg>"
);

function HomepagePhotosAdmin() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [caption, setCaption] = useState("");
  const [description, setDescription] = useState("");
  const [src, setSrc] = useState<string>(GALLERY_FALLBACK);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setImages(loadJSON<GalleryImage[]>(GALLERY_KEY, []));
  }, []);

  const update = (next: GalleryImage[]) => {
    setImages(next);
    saveJSON(GALLERY_KEY, next);
  };

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setSrc(await fileToDataUrl(f));
  };

  const replacePhoto = async (id: string, file: File) => {
    const url = await fileToDataUrl(file);
    update(images.map((i) => (i.id === id ? { ...i, src: url } : i)));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (src === GALLERY_FALLBACK && !caption.trim()) return;
    update([
      ...images,
      { id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, src, caption: caption.trim() || "New moment", description: description.trim() },
    ]);
    setCaption("");
    setDescription("");
    setSrc(GALLERY_FALLBACK);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <section className="rounded-2xl border bg-card p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-foreground">Homepage Photos</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Photos in the "Life at Sarit Shop" gallery on the home page. Upload from your computer, add a caption, then save.
      </p>

      <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-[160px_1fr]">
        <div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="group relative aspect-square w-full overflow-hidden rounded-xl border bg-muted"
          >
            <img src={src} alt="Preview" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Upload className="mr-1 h-4 w-4" /> <span className="text-xs">Upload</span>
            </div>
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPick} />
        </div>
        <div className="space-y-3">
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Caption (e.g. Morning Briefing)"
            className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (a sentence or two about this photo)"
            rows={3}
            className="w-full resize-none rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button className="inline-flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <Plus className="h-4 w-4" /> Add to homepage
          </button>
        </div>
      </form>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {images.length === 0 && (
          <div className="col-span-full rounded-xl border border-dashed bg-background p-6 text-center text-sm text-muted-foreground">
            No photos yet — the homepage shows default placeholders. Add your first photo above.
          </div>
        )}
        {images.map((img) => (
          <PhotoRow
            key={img.id}
            img={img}
            onReplace={(f) => replacePhoto(img.id, f)}
            onRemove={() => update(images.filter((x) => x.id !== img.id))}
            onCaption={(c) => update(images.map((i) => i.id === img.id ? { ...i, caption: c } : i))}
            onDescription={(d) => update(images.map((i) => i.id === img.id ? { ...i, description: d } : i))}
          />
        ))}
      </div>
    </section>
  );
}

function PhotoRow({ img, onReplace, onRemove, onCaption, onDescription }: { img: GalleryImage; onReplace: (f: File) => void; onRemove: () => void; onCaption: (c: string) => void; onDescription: (d: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-background p-3 sm:flex-row sm:items-start">
      <button type="button" onClick={() => ref.current?.click()} className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
        <img src={img.src} alt={img.caption} className="h-full w-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Upload className="h-4 w-4" />
        </div>
      </button>
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onReplace(f); if (ref.current) ref.current.value = ""; }} />
      <div className="flex flex-1 flex-col gap-2 min-w-0">
        <input
          value={img.caption}
          onChange={(e) => onCaption(e.target.value)}
          placeholder="Caption"
          className="w-full rounded-md border bg-background px-2 py-1 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <textarea
          value={img.description ?? ""}
          onChange={(e) => onDescription(e.target.value)}
          placeholder="Description"
          rows={2}
          className="w-full resize-none rounded-md border bg-background px-2 py-1 text-sm text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <button onClick={onRemove} className="self-start text-muted-foreground hover:text-destructive" aria-label="Delete photo">
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
