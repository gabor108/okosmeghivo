import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  Label as RechartsLabel,
} from "recharts";
import {
  Users,
  CheckCircle,
  XCircle,
  Download,
  LogOut,
  Trash2,
  Eye,
  Plus,
  RefreshCw,
  MessageSquare,
  Link as LinkIcon,
  Share2,
} from "lucide-react";
import { BotanicalDivider } from "@/components/wedding/BotanicalDivider";

interface Guest {
  id: string;
  name: string;
  hasOpened: boolean;
  openTime: string | null;
  rsvpStatus: boolean | null;
  guestCount: number;
  kids0to3: number;
  additionalNotes: string;
  updatedAt: string;
}

const STORAGE_KEY = "wedding_guests";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Réka & Tibi" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const [guests, setGuests] = useState<Guest[]>([]);
  const [newGuestName, setNewGuestName] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const loadGuests = () => {
    setIsRefreshing(true);
    try {
      const stored: Guest[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]",
      );
      setGuests(stored);
    } catch {
      setGuests([]);
    }
    setTimeout(() => setIsRefreshing(false), 500);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem("isAdmin") !== "true") {
      navigate({ to: "/login" });
      return;
    }
    setAuthChecked(true);
    loadGuests();
  }, [navigate]);

  if (!authChecked) return null;

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate({ to: "/login" });
  };

  const handleAddGuest = (e: FormEvent) => {
    e.preventDefault();
    const name = newGuestName.trim();
    if (!name) return;

    const newGuest: Guest = {
      id: Date.now().toString(),
      name,
      hasOpened: false,
      openTime: null,
      rsvpStatus: null,
      guestCount: 0,
      kids0to3: 0,
      additionalNotes: "",
      updatedAt: new Date().toISOString(),
    };
    const updated = [...guests, newGuest];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setGuests(updated);
    setNewGuestName("");
  };

  const handleDeleteGuest = (id: string) => {
    if (!confirm("Biztosan törölni szeretnéd ezt a vendéget?")) return;
    const updated = guests.filter((g) => g.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setGuests(updated);
  };

  const buildInviteUrl = (name: string) =>
    typeof window !== "undefined"
      ? `${window.location.origin}/?v=${encodeURIComponent(name)}`
      : "";

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert("Link másolva!");
  };

  const handleShare = async (url: string, name: string) => {
    if (
      typeof navigator !== "undefined" &&
      navigator.share &&
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    ) {
      try {
        await navigator.share({
          title: "Esküvői Meghívó",
          text: `Kedves ${name}! Szeretettel meghívunk az esküvőnkre:`,
          url,
        });
      } catch {
        /* user dismissed */
      }
    } else {
      copyToClipboard(url);
    }
  };

  const stats = {
    total: guests.length,
    attending: guests.filter((g) => g.rsvpStatus === true).length,
    declined: guests.filter((g) => g.rsvpStatus === false).length,
    totalHeads: guests.reduce((s, g) => s + (g.guestCount || 0), 0),
    kids0to3: guests.reduce((s, g) => s + (g.kids0to3 || 0), 0),
    messages: guests.filter(
      (g) => g.additionalNotes && g.additionalNotes.trim() !== "",
    ).length,
  };
  const adults = Math.max(0, stats.totalHeads - stats.kids0to3);

  const statusData = [
    {
      name: "Elfogadott",
      value: stats.attending,
      color: "oklch(0.32 0.06 155)",
    },
    { name: "Nem jön", value: stats.declined, color: "oklch(0.58 0.2 27)" },
    {
      name: "Megnyitotta",
      value: guests.filter((g) => g.rsvpStatus === null && g.hasOpened).length,
      color: "oklch(0.72 0.11 75)",
    },
    {
      name: "Elküldve",
      value: guests.filter((g) => g.rsvpStatus === null && !g.hasOpened).length,
      color: "oklch(0.78 0.04 155)",
    },
  ].filter((d) => d.value > 0);

  const chartData =
    statusData.length === 0
      ? [{ name: "Nincs meghívó", value: 1, color: "oklch(0.9 0.025 150)" }]
      : statusData;

  const exportToCSV = () => {
    const headers = [
      "Név",
      "Részt vesz",
      "Felnőtt",
      "Gyerek (0-2)",
      "Megjegyzés",
      "Kitöltés ideje",
    ];
    const rows = guests.map((g) => [
      `"${g.name}"`,
      g.rsvpStatus === true ? "Igen" : g.rsvpStatus === false ? "Nem" : "—",
      Math.max(0, (g.guestCount || 0) - (g.kids0to3 || 0)),
      g.kids0to3 || 0,
      `"${(g.additionalNotes || "").replace(/"/g, '""')}"`,
      new Date(g.updatedAt).toLocaleString("hu-HU"),
    ]);
    const csv =
      "data:text/csv;charset=utf-8,\uFEFF" +
      headers.join(",") +
      "\n" +
      rows.map((r) => r.join(",")).join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = "reka_tibi_visszajelzesek.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-[100dvh] bg-cream-deep text-foreground">
      {/* ========================== HEADER ========================== */}
      <header
        className="sticky top-0 z-30 bg-cream/85 backdrop-blur-md border-b border-sage-soft/60"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full text-cream"
              style={{ background: "var(--gradient-forest)" }}
            >
              <span className="font-serif text-sm">R&amp;T</span>
            </div>
            <div className="flex flex-col leading-tight">
              <h1 className="font-serif italic text-lg sm:text-xl text-forest-deep">
                Réka &amp; Tibi
              </h1>
              <span className="eyebrow text-[0.6rem] sm:text-[0.65rem]">
                Admin Dashboard
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl px-3 sm:px-4 py-2 text-sm text-sage hover:text-forest-deep hover:bg-sage-soft/50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Kijelentkezés</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 sm:px-6 py-10 lg:py-12 space-y-8 lg:space-y-10">
        {/* Title */}
        <div className="text-center">
          <p className="eyebrow">Vendéglista &amp; visszajelzések</p>
          <h2 className="mt-2 font-serif italic text-3xl sm:text-4xl md:text-5xl text-forest-deep">
            Áttekintés
          </h2>
          <BotanicalDivider className="max-w-[140px] mx-auto mt-4" />
        </div>

        {/* ========================== ADD GUEST ========================== */}
        <section
          className="rounded-3xl bg-card border border-sage-soft/60 p-5 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <div>
            <p className="eyebrow">Új meghívott</p>
            <h3 className="mt-1 font-serif text-xl text-forest-deep">
              Vendég hozzáadása
            </h3>
            <p className="mt-1 text-sm text-muted-foreground max-w-md">
              Írd be a nevet, és személyre szabott meghívó linket generálunk.
            </p>
          </div>
          <form
            onSubmit={handleAddGuest}
            className="flex flex-col sm:flex-row w-full md:w-auto gap-3"
          >
            <input
              type="text"
              value={newGuestName}
              onChange={(e) => setNewGuestName(e.target.value)}
              placeholder="Vendég vagy család neve…"
              className="w-full sm:w-72 rounded-xl border border-border bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-[0.99]"
              style={{
                background: "var(--gradient-forest)",
                boxShadow: "var(--shadow-soft)",
              }}
            >
              <Plus className="h-4 w-4" />
              Hozzáadás
            </button>
          </form>
        </section>

        {/* ========================== STATS ========================== */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <StatCard
            icon={<Users className="h-6 w-6" strokeWidth={1.6} />}
            value={stats.total}
            label="Összes meghívott"
            sub="Akik kaptak linket"
            tone="forest"
          />
          <StatCard
            icon={<CheckCircle className="h-6 w-6" strokeWidth={1.6} />}
            value={stats.attending}
            label="Részt vesz"
            sub="Megerősített"
            tone="gold"
          />
          <StatCard
            icon={<XCircle className="h-6 w-6" strokeWidth={1.6} />}
            value={stats.declined}
            label="Nem jön"
            sub="Sajnáljuk"
            tone="muted"
          />
          <StatCard
            icon={<MessageSquare className="h-6 w-6" strokeWidth={1.6} />}
            value={stats.messages}
            label="Megjegyzések"
            sub="Üzenetek"
            tone="sage"
          />
        </section>

        {/* ========================== CHART + GUESTS ========================== */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {/* Chart card */}
          <div
            className="lg:col-span-1 rounded-3xl bg-card border border-sage-soft/60 p-6 sm:p-7 flex flex-col"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <p className="eyebrow">Statisztika</p>
            <h3 className="mt-1 font-serif text-xl text-forest-deep">
              Meghívók állapota
            </h3>

            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const p = payload[0];
                        return (
                          <div
                            className="rounded-lg border border-sage-soft bg-card px-3 py-1.5 text-xs font-medium text-forest-deep"
                            style={{ boxShadow: "var(--shadow-soft)" }}
                          >
                            {p.name}:{" "}
                            <span className="font-bold text-forest ml-1">
                              {p.value}
                            </span>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="45%"
                    innerRadius={75}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                    <RechartsLabel
                      value={`${stats.attending}`}
                      position="center"
                      dy={-8}
                      style={{
                        fontSize: "3rem",
                        fontWeight: 300,
                        fontFamily: "var(--font-serif)",
                        fill: "oklch(0.24 0.055 158)",
                      }}
                    />
                    <RechartsLabel
                      value="Elfogadva"
                      position="center"
                      dy={28}
                      style={{
                        fontSize: "0.65rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.22em",
                        fill: "oklch(0.5 0.035 155)",
                      }}
                    />
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Demographics */}
            <div className="mt-2 border-t border-sage-soft/60 pt-5 space-y-4">
              <Bar
                label="Felnőtt"
                value={adults}
                total={Math.max(stats.totalHeads, 1)}
                color="oklch(0.32 0.06 155)"
              />
              <Bar
                label="Gyerek (0–2 év)"
                value={stats.kids0to3}
                total={Math.max(stats.totalHeads, 1)}
                color="oklch(0.72 0.11 75)"
              />
              <div className="pt-3 border-t border-sage-soft/40 flex justify-between items-baseline">
                <span className="eyebrow text-[0.65rem]">Összesen</span>
                <span className="font-serif text-2xl text-forest-deep tabular-nums">
                  {stats.totalHeads}{" "}
                  <span className="text-sm text-muted-foreground">fő</span>
                </span>
              </div>
            </div>
          </div>

          {/* Guests card */}
          <div
            className="lg:col-span-2 rounded-3xl bg-card border border-sage-soft/60 p-5 sm:p-7 flex flex-col"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
              <div>
                <p className="eyebrow">Vendéglista</p>
                <h3 className="mt-1 font-serif text-xl text-forest-deep">
                  Meghívottak ({stats.total})
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={loadGuests}
                  className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium tracking-wider uppercase bg-sage-soft/60 text-forest-deep hover:bg-sage-soft transition-colors"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`}
                  />
                  Frissítés
                </button>
                <button
                  onClick={exportToCSV}
                  className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium tracking-wider uppercase text-primary-foreground transition-all hover:brightness-110"
                  style={{
                    background: "var(--gradient-forest)",
                    boxShadow: "var(--shadow-soft)",
                  }}
                >
                  <Download className="h-3.5 w-3.5" />
                  CSV
                </button>
              </div>
            </div>

            {guests.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft/50 text-sage mb-4">
                  <Users className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <p className="font-serif italic text-lg text-forest-deep">
                  Még üres a lista
                </p>
                <p className="mt-1 text-sm">
                  Add hozzá az első meghívottat fent.
                </p>
              </div>
            ) : (
              <>
                {/* DESKTOP TABLE */}
                <div className="hidden md:block overflow-auto rounded-2xl border border-sage-soft/60 max-h-[520px]">
                  <table className="w-full text-sm text-left">
                    <thead className="sticky top-0 z-10 bg-cream-deep/90 backdrop-blur border-b border-sage-soft/60">
                      <tr className="text-sage uppercase tracking-widest text-[0.65rem]">
                        <th className="py-3 px-4 font-medium">Név</th>
                        <th className="py-3 px-4 font-medium text-center">
                          Állapot
                        </th>
                        <th className="py-3 px-4 font-medium text-center">
                          Felnőtt
                        </th>
                        <th className="py-3 px-4 font-medium text-center">
                          Gyerek
                        </th>
                        <th className="py-3 px-4 font-medium text-right">
                          Műveletek
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sage-soft/40">
                      {guests.map((g) => {
                        const url = buildInviteUrl(g.name);
                        return (
                          <tr
                            key={g.id}
                            className="hover:bg-sage-soft/30 transition-colors"
                          >
                            <td className="py-3 px-4 font-medium text-forest-deep">
                              <div className="flex items-center gap-2">
                                {g.name}
                                {g.additionalNotes && (
                                  <span
                                    title={g.additionalNotes}
                                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sage-soft/60 text-gold cursor-help"
                                  >
                                    <MessageSquare className="h-3.5 w-3.5" />
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-center">
                              <StatusBadge status={g} />
                            </td>
                            <td className="py-3 px-4 text-center text-muted-foreground tabular-nums">
                              {g.guestCount > 0
                                ? Math.max(
                                    0,
                                    g.guestCount - (g.kids0to3 || 0),
                                  )
                                : "—"}
                            </td>
                            <td className="py-3 px-4 text-center text-muted-foreground tabular-nums">
                              {g.kids0to3 > 0 ? g.kids0to3 : "—"}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex justify-end gap-1">
                                <ActionBtn
                                  onClick={() => handleShare(url, g.name)}
                                  title="Megosztás"
                                >
                                  <Share2 className="h-4 w-4" />
                                </ActionBtn>
                                <ActionBtn
                                  onClick={() => window.open(url, "_blank")}
                                  title="Megnyitás"
                                >
                                  <Eye className="h-4 w-4" />
                                </ActionBtn>
                                <ActionBtn
                                  onClick={() => copyToClipboard(url)}
                                  title="Link másolása"
                                >
                                  <LinkIcon className="h-4 w-4" />
                                </ActionBtn>
                                <ActionBtn
                                  onClick={() => handleDeleteGuest(g.id)}
                                  title="Törlés"
                                  danger
                                >
                                  <Trash2 className="h-4 w-4" />
                                </ActionBtn>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* MOBILE CARDS */}
                <div className="md:hidden space-y-3 max-h-[520px] overflow-y-auto pr-1">
                  {guests.map((g) => {
                    const url = buildInviteUrl(g.name);
                    return (
                      <div
                        key={`m-${g.id}`}
                        className="rounded-2xl border border-sage-soft/60 bg-background/40 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-forest-deep truncate">
                              {g.name}
                            </p>
                            {g.additionalNotes && (
                              <button
                                onClick={() =>
                                  alert(
                                    `Üzenet — ${g.name}:\n\n${g.additionalNotes}`,
                                  )
                                }
                                className="mt-1 inline-flex items-center gap-1.5 text-xs text-gold hover:text-forest"
                              >
                                <MessageSquare className="h-3 w-3" />
                                Megjegyzés
                              </button>
                            )}
                          </div>
                          <StatusBadge status={g} />
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2 text-xs border-t border-sage-soft/40 pt-3 text-muted-foreground">
                          <div>
                            <span className="block eyebrow text-[0.6rem]">
                              Felnőtt
                            </span>
                            <span className="font-serif text-base text-forest-deep tabular-nums">
                              {g.guestCount > 0
                                ? Math.max(0, g.guestCount - (g.kids0to3 || 0))
                                : "—"}
                            </span>
                          </div>
                          <div>
                            <span className="block eyebrow text-[0.6rem]">
                              Gyerek
                            </span>
                            <span className="font-serif text-base text-forest-deep tabular-nums">
                              {g.kids0to3 > 0 ? g.kids0to3 : "—"}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 flex gap-1.5 border-t border-sage-soft/40 pt-3">
                          <ActionBtn
                            onClick={() => handleShare(url, g.name)}
                            title="Megosztás"
                          >
                            <Share2 className="h-4 w-4" />
                          </ActionBtn>
                          <ActionBtn
                            onClick={() => window.open(url, "_blank")}
                            title="Megnyitás"
                          >
                            <Eye className="h-4 w-4" />
                          </ActionBtn>
                          <ActionBtn
                            onClick={() => copyToClipboard(url)}
                            title="Link"
                          >
                            <LinkIcon className="h-4 w-4" />
                          </ActionBtn>
                          <div className="flex-1" />
                          <ActionBtn
                            onClick={() => handleDeleteGuest(g.id)}
                            title="Törlés"
                            danger
                          >
                            <Trash2 className="h-4 w-4" />
                          </ActionBtn>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

/* ============================== Subcomponents ============================== */

function StatCard({
  icon,
  value,
  label,
  sub,
  tone,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  sub: string;
  tone: "forest" | "gold" | "muted" | "sage";
}) {
  const toneStyles: Record<string, { bg: string; fg: string }> = {
    forest: { bg: "var(--gradient-forest)", fg: "var(--cream)" },
    gold: { bg: "oklch(0.96 0.04 90)", fg: "var(--gold)" },
    muted: { bg: "oklch(0.95 0.015 30)", fg: "var(--destructive)" },
    sage: { bg: "var(--sage-soft)", fg: "var(--forest)" },
  };
  const t = toneStyles[tone];
  return (
    <div
      className="rounded-3xl bg-card border border-sage-soft/60 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-2xl"
        style={{ background: t.bg, color: t.fg }}
      >
        {icon}
      </div>
      <div className="mt-4 font-serif text-4xl text-forest-deep tabular-nums">
        {value}
      </div>
      <div className="mt-0.5 eyebrow">{label}</div>
      <div className="mt-1 text-[0.7rem] text-muted-foreground">{sub}</div>
    </div>
  );
}

function Bar({
  label,
  value,
  total,
  color,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
}) {
  const pct = (value / total) * 100;
  return (
    <div>
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="eyebrow text-[0.65rem]">{label}</span>
        <span className="font-medium text-forest-deep tabular-nums text-sm">
          {value} fő
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-sage-soft/60 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Guest }) {
  if (status.rsvpStatus === true) {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-sage-soft text-forest-deep">
        Részt vesz
      </span>
    );
  }
  if (status.rsvpStatus === false) {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-destructive/15 text-destructive">
        Nem jön
      </span>
    );
  }
  if (status.hasOpened) {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-[oklch(0.96_0.06_90)] text-gold">
        Megnyitotta
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-muted text-muted-foreground">
      Elküldve
    </span>
  );
}

function ActionBtn({
  onClick,
  title,
  children,
  danger = false,
}: {
  onClick: () => void;
  title: string;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
        danger
          ? "text-destructive/70 hover:text-destructive hover:bg-destructive/10"
          : "text-sage hover:text-forest-deep hover:bg-sage-soft/60"
      }`}
    >
      {children}
    </button>
  );
}
