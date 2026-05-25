import { Link } from "@tanstack/react-router";
import { AdminBadge } from "@/components/AdminBadge";
import { useAdmin } from "@/lib/admin";

export function Navbar() {
  const { isAdmin } = useAdmin();
  const linkCls = "px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors";
  const activeCls = { className: "px-3 py-2 text-sm font-semibold text-primary" };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary font-bold text-primary-foreground">
            S
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold text-foreground">Sarit Shop</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Safaricom Retail</div>
          </div>
        </Link>
        <nav className="flex items-center gap-1">
          <Link to="/" activeProps={activeCls} activeOptions={{ exact: true }} className={linkCls}>Home</Link>
          <Link to="/team" activeProps={activeCls} className={linkCls}>Team</Link>
          <Link to="/activities" activeProps={activeCls} className={linkCls}>Activities</Link>
          <Link to="/fun" activeProps={activeCls} className={linkCls}>Fun Zone</Link>
          {isAdmin && (
            <Link to="/admin" activeProps={activeCls} className={linkCls}>Admin</Link>
          )}
          <div className="ml-2">
            <AdminBadge />
          </div>
        </nav>
      </div>
    </header>
  );
}
