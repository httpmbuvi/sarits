import { useState } from "react";
import { LogIn, LogOut, ShieldCheck } from "lucide-react";
import { useAdmin, ADMIN_PASSWORD_HINT } from "@/lib/admin";

export function AdminBadge() {
  const { isAdmin, login, logout } = useAdmin();
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  if (isAdmin) {
    return (
      <button
        onClick={logout}
        className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/20"
        title="Sign out of admin"
      >
        <ShieldCheck className="h-3.5 w-3.5" /> Admin
        <LogOut className="h-3 w-3 opacity-60" />
      </button>
    );
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        <LogIn className="h-3.5 w-3.5" /> Admin
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-sm rounded-2xl border bg-card p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h3 className="font-bold text-foreground">Admin Sign In</h3>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{ADMIN_PASSWORD_HINT}</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (login(pw)) {
                  setOpen(false);
                  setPw("");
                  setErr("");
                } else {
                  setErr("Wrong password");
                }
              }}
              className="mt-4 space-y-3"
            >
              <input
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Enter admin password"
                autoFocus
                className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {err && <div className="text-xs text-destructive">{err}</div>}
              <button className="w-full rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
                Sign In
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
