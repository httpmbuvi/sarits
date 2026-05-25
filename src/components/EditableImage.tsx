import { useEffect, useRef, useState } from "react";
import { Camera } from "lucide-react";
import { fileToDataUrl, loadJSON, saveJSON } from "@/lib/storage";

interface Props {
  storageKey: string;
  fallback: string;
  alt: string;
  className?: string;
  rounded?: "full" | "lg";
}

export function EditableImage({ storageKey, fallback, alt, className, rounded = "lg" }: Props) {
  const [src, setSrc] = useState(fallback);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSrc(loadJSON<string>(storageKey, fallback));
  }, [storageKey, fallback]);

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = await fileToDataUrl(f);
    setSrc(url);
    saveJSON(storageKey, url);
  };

  return (
    <div
      className={`group relative overflow-hidden ${rounded === "full" ? "rounded-full" : "rounded-xl"} ${className ?? ""}`}
    >
      <img src={src} alt={alt} className="h-full w-full object-cover" />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100"
      >
        <Camera className="mr-2 h-5 w-5" />
        <span className="text-sm font-medium">Change photo</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onPick}
      />
    </div>
  );
}
