import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, ClipboardList, PartyPopper, Smartphone, TrendingUp, Shield } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { LatestProducts } from "@/components/LatestProducts";
import { HomeGallery } from "@/components/HomeGallery";
import heroImg from "@/assets/sarit-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sarit Shop — Safaricom Retail" },
      { name: "description", content: "Sarit Shop — Safaricom retail team hub for activities, team management and fun." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative overflow-hidden">
        <img src={heroImg} alt="Sarit Safaricom Shop" width={1600} height={900} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/30" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:py-32">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
            Sarit Centre · Westlands
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight text-white sm:text-6xl">
            Welcome to <span className="text-white">Sarit Shop</span> — the Safaricom family in action.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">
            One home for our daily activities, team hierarchy, performance and fun moments. Built for the people who keep the green machine running.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/team" className="rounded-md bg-white px-5 py-3 font-semibold text-primary shadow-lg hover:bg-white/90">
              Meet the Team
            </Link>
            <Link to="/activities" className="rounded-md border border-white/40 bg-white/10 px-5 py-3 font-semibold text-white backdrop-blur hover:bg-white/20">
              View Activities
            </Link>
          </div>
        </div>
      </section>

      <LatestProducts />

      <HomeGallery />

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Users, label: "Team Members", value: "24" },
            { icon: Smartphone, label: "Devices Sold (Wk)", value: "318" },
            { icon: TrendingUp, label: "Target Achieved", value: "87%" },
            { icon: Shield, label: "Days Incident-Free", value: "142" },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border bg-card p-5 shadow-sm">
              <s.icon className="h-6 w-6 text-primary" />
              <div className="mt-3 text-3xl font-bold text-foreground">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <FeatureCard
            to="/team"
            icon={Users}
            title="Our Team"
            text="Manager, Team Leaders, Brand Ambassadors, Security and Kitchen — meet everyone."
          />
          <FeatureCard
            to="/activities"
            icon={ClipboardList}
            title="Daily Activities"
            text="Briefings, sales targets, customer service drills and shift schedules in one view."
          />
          <FeatureCard
            to="/fun"
            icon={PartyPopper}
            title="Fun Zone"
            text="Birthdays, team outings, games and the little wins that make Sarit Shop home."
          />
        </div>
      </section>

      <footer className="border-t bg-card">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sarit Shop — Safaricom Authorised Retailer. Sarit Centre, Westlands, Nairobi.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ to, icon: Icon, title, text }: { to: string; icon: any; title: string; text: string }) {
  return (
    <Link to={to} className="group rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-xl font-bold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
      <span className="mt-4 inline-block text-sm font-semibold text-primary group-hover:underline">Open →</span>
    </Link>
  );
}
