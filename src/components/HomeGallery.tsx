import { useEffect, useRef, useState } from "react";
import { Camera, Plus, Trash2, ImageIcon } from "lucide-react";
import { fileToDataUrl, loadJSON, saveJSON } from "@/lib/storage";
import { useAdmin } from "@/lib/admin";

interface GalleryImage {
  id: string;
  src: string;
  caption: string;
  description?: string;
}

const KEY = "sarit.gallery.v1";

const PLACEHOLDER = (label: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 400'><defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'><stop offset='0' stop-color='%2300b140'/><stop offset='1' stop-color='%23004d1a'/></linearGradient></defs><rect width='600' height='400' fill='url(%23g)'/><text x='50%' y='50%' text-anchor='middle' dominant-baseline='middle' fill='white' font-family='sans-serif' font-size='28' font-weight='700'>${label}</text></svg>`,
  );

const DEFAULTS: GalleryImage[] = [
  { id: "g1", src: PLACEHOLDER("Shop Floor"), caption: "Sarit Shop Floor", description: "A bright, welcoming space tailored for every Safaricom customer." },
  { id: "g2", src: PLACEHOLDER("Team Briefing"), caption: "Morning Briefing", description: "We kick off each day aligned on targets, offers and customer focus." },
  { id: "g3", src: PLACEHOLDER("Customer Care"), caption: "Customer Care", description: "Personalised support — from M-PESA help to device setup." },
  { id: "g4", src: PLACEHOLDER("Devices"), caption: "Device Showcase", description: "The latest smartphones and accessories on display." },
  { id: "g5", src: PLACEHOLDER("Outdoor Activation"), caption: "Outdoor Activation", description: "Bringing the green energy beyond the shop walls." },
  { id: "g6", src: PLACEHOLDER("Team Win"), caption: "Target Hit!", description: "Celebrating another month of smashing our goals together." },
];

export function HomeGallery() {
  const { isAdmin } = useAdmin();
  const [images, setImages] = useState<GalleryImage[]>(DEFAULTS);
  const addInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setImages(loadJSON<GalleryImage[]>(KEY, DEFAULTS));
  }, []);

  const persist = (next: GalleryImage[]) => {
    setImages(next);
    saveJSON(KEY, next);
  };

  const replaceImage = async (id: string, file: File) => {
    const url = await fileToDataUrl(file);
    persist(images.map((i) => (i.id === id ? { ...i, src: url } : i)));
  };

  const updateCaption = (id: string, caption: string) => {
    persist(images.map((i) => (i.id === id ? { ...i, caption } : i)));
  };

  const updateDescription = (id: string, description: string) => {
    persist(images.map((i) => (i.id === id ? { ...i, description } : i)));
  };

  const removeImage = (id: string) => {
    persist(images.filter((i) => i.id !== id));
  };

  const addImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    const added: GalleryImage[] = [];
    for (const f of files) {
      added.push({ id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, src: await fileToDataUrl(f), caption: "New moment", description: "" });
    }
    persist([...images, ...added]);
    if (addInputRef.current) addInputRef.current.value = "";
  };

  return (
    <section className="border-t bg-background py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
              <ImageIcon className="h-3.5 w-3.5" /> Sarit Moments
            </span>
            <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">Life at Sarit Shop</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {isAdmin ? "Hover any tile to swap the photo from your computer." : "A glimpse into our daily green hustle."}
            </p>
          </div>

          {isAdmin && (
            <div>
              <input
                ref={addInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={addImage}
              />
              <button
                onClick={() => addInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md transition hover:opacity-90"
              >
                <Plus className="h-4 w-4" /> Add photos
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <GalleryTile
              key={img.id}
              image={img}
              index={i}
              isAdmin={isAdmin}
              onReplace={(f) => replaceImage(img.id, f)}
              onCaption={(c) => updateCaption(img.id, c)}
              onDescription={(d) => updateDescription(img.id, d)}
              onRemove={() => removeImage(img.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryTile({
  image,
  index,
  isAdmin,
  onReplace,
  onCaption,
  onDescription,
  onRemove,
}: {
  image: GalleryImage;
  index: number;
  isAdmin: boolean;
  onReplace: (f: File) => void;
  onCaption: (c: string) => void;
  onDescription: (d: string) => void;
  onRemove: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm animate-float-pop transition-shadow hover:shadow-xl"
      style={{ animationDelay: `${index * 90}ms`, animationFillMode: "both" }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image.src}
          alt={image.caption}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Shine sweep */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100" />

        {isAdmin && (
          <>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onReplace(f);
                if (inputRef.current) inputRef.current.value = "";
              }}
            />
            <button
              onClick={() => inputRef.current?.click()}
              className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
            >
              <Camera className="h-3.5 w-3.5" /> Change
            </button>
            <button
              onClick={onRemove}
              className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-destructive text-white opacity-0 shadow transition-opacity group-hover:opacity-100"
              aria-label="Remove photo"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        {isAdmin ? (
          <>
            <input
              value={image.caption}
              onChange={(e) => onCaption(e.target.value)}
              placeholder="Title"
              className="w-full rounded-md border bg-background px-2 py-1 text-sm font-semibold text-foreground outline-none focus:ring-2 focus:ring-primary"
            />
            <textarea
              value={image.description ?? ""}
              onChange={(e) => onDescription(e.target.value)}
              placeholder="Add a description for this photo..."
              rows={3}
              className="w-full resize-none rounded-md border bg-background px-2 py-1 text-sm text-muted-foreground outline-none focus:ring-2 focus:ring-primary"
            />
          </>
        ) : (
          <>
            <h3 className="text-base font-bold text-foreground">{image.caption}</h3>
            {image.description && (
              <p className="text-sm leading-relaxed text-muted-foreground">{image.description}</p>
            )}
          </>
        )}
      </div>
    </article>
  );
}
