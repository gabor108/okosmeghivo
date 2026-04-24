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
  MessageCircle,
  Home as HomeIcon,
  X,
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
  needsLodging?: boolean;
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
  const [showMessages, setShowMessages] = useState(false);

  const loadGuests = async () => {
    setIsRefreshing(true);
    try {
      // 1. Try to load from server first
      const response = await fetch("/api/guests.php");
      if (response.ok) {
        const cloudData = await response.json();
        if (Array.isArray(cloudData) && cloudData.length > 0) {
          setGuests(cloudData);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudData));
          // Keep spinner visible briefly so the user sees feedback
          setTimeout(() => setIsRefreshing(false), 500);
          return;
        }
      }

      // 2. Fallback to localStorage if server fails or is empty
      const stored: Guest[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]",
      );
      setGuests(stored);
    } catch (error) {
      console.error("Failed to load guests:", error);
      const stored: Guest[] = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]",
      );
      setGuests(stored);
    }
    setTimeout(() => setIsRefreshing(false), 500);
  };

  const syncToCloud = async (data: Guest[]) => {
    try {
      await fetch("/api/guests.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (e) {
      console.error("Sync failed:", e);
    }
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
      needsLodging: false,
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

  const copyToClipboard = async (url: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        // Fallback for non-https or older browsers
        const textArea = document.createElement("textarea");
        textArea.value = url;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
      alert("Link másolva!");
    } catch (err) {
      console.error("Copy failed:", err);
      // Last resort fallback
    }
  };

  const handleMessengerShare = (url: string, name: string) => {
    const encodedUrl = encodeURIComponent(url);
    const messengerUrl = `fb-messenger://share/?link=${encodedUrl}&app_id=123456789`;
    const desktopUrl = `https://www.facebook.com/dialog/send?app_id=123456789&link=${encodedUrl}&redirect_uri=${encodedUrl}`;
    
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      window.location.href = messengerUrl;
    } else {
      window.open(desktopUrl, "_blank");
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
      <header
        className="sticky top-0 z-30 bg-cream/85 backdrop-blur-md border-b border-sage-soft/60 shadow-sm"
      >
        <div className="mx-auto max-w-7xl px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full text-cream"
              style={{ background: "var(--gradient-forest)" }}
            >
              <span className="font-serif text-sm">R&amp;T</span>
            </div>
            <div className="flex flex-col leading-tight">
              <h1 className="font-serif italic text-xl text-forest-deep">Réka &amp; Tibi</h1>
              <span className="eyebrow text-[0.65rem]">Admin Dashboard</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm text-sage hover:text-forest-deep hover:bg-sage-soft/50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Kijelentkezés</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-5 py-6 sm:py-10 space-y-6 sm:space-y-10">
        <div className="text-center">
          <p className="eyebrow">Vendéglista &amp; visszajelzések</p>
          <h2 className="mt-2 font-serif italic text-4xl text-forest-deep">Áttekintés</h2>
          <BotanicalDivider className="max-w-[140px] mx-auto mt-4" />
        </div>

        <section
          className="rounded-3xl bg-card border border-sage-soft/60 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-sm"
        >
          <div>
            <p className="eyebrow">Új meghívott</p>
            <h3 className="mt-1 font-serif text-xl text-forest-deep">Vendég hozzáadása</h3>
          </div>
          <form onSubmit={handleAddGuest} className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
            <input
              type="text"
              value={newGuestName}
              onChange={(e) => setNewGuestName(e.target.value)}
              placeholder="Vendég vagy család neve…"
              className="w-full sm:w-72 rounded-xl border border-border bg-background/60 px-4 py-3 text-foreground"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium text-primary-foreground hover:brightness-110 transition-all"
              style={{ background: "var(--gradient-forest)" }}
            >
              <Plus className="h-4 w-4" />
              Hozzáadás
            </button>
          </form>
        </section>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard
            icon={<Users className="h-6 w-6" />}
            value={stats.total}
            label="Összes meghívott"
            sub="Akik kaptak linket"
            tone="forest"
          />
          <StatCard
            icon={<CheckCircle className="h-6 w-6" />}
            value={stats.attending}
            label="Részt vesz"
            sub="Megerősített"
            tone="gold"
          />
          <StatCard
            icon={<XCircle className="h-6 w-6" />}
            value={stats.declined}
            label="Nem jön"
            sub="Sajnáljuk"
            tone="muted"
          />
          <div onClick={() => setShowMessages(true)} className="cursor-pointer">
            <StatCard
              icon={<MessageSquare className="h-6 w-6" />}
              value={stats.messages}
              label="Üzenetek"
              sub="Kattints a listához"
              tone="sage"
            />
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 rounded-3xl bg-card border border-sage-soft/60 p-6 flex flex-col shadow-sm">
            <p className="eyebrow">Statisztika</p>
            <h3 className="mt-1 font-serif text-xl text-forest-deep">Meghívók állapota</h3>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip />
                  <Pie
                    data={chartData}
                    cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 space-y-4">
              <Bar label="Felnőtt" value={adults} total={stats.totalHeads} color="oklch(0.32 0.06 155)" />
              <Bar label="Gyerek (0–2 év)" value={stats.kids0to3} total={stats.totalHeads} color="oklch(0.72 0.11 75)" />
              <div className="pt-4 border-t border-sage-soft/40 flex justify-between items-baseline">
                <span className="eyebrow">Összesen</span>
                <span className="font-serif text-2xl text-forest-deep">{stats.totalHeads} fő</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl bg-card border border-sage-soft/60 p-6 flex flex-col shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="eyebrow">Vendéglista</p>
                <h3 className="mt-1 font-serif text-xl text-forest-deep">Kezelés</h3>
              </div>
              <div className="flex gap-2">
                <button onClick={loadGuests} className="p-2 rounded-xl bg-sage-soft/50 text-sage hover:bg-sage-soft transition-colors shadow-sm">
                  <RefreshCw className={`h-5 w-5 ${isRefreshing ? "animate-spin" : ""}`} />
                </button>
                <button onClick={exportToCSV} className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider text-cream hover:brightness-110 shadow-sm" style={{ background: "var(--gradient-forest)" }}>
                  <Download className="h-4 w-4" /> Export
                </button>
              </div>
            </div>

            <div className="overflow-hidden">
              {/* DESKTOP TABLE (Hidden on mobile) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs uppercase text-sage border-b border-sage-soft/40">
                    <tr>
                      <th className="px-4 py-3">Név</th>
                      <th className="px-4 py-3 text-center">Status</th>
                      <th className="px-4 py-3 text-center">Felnőtt</th>
                      <th className="px-4 py-3 text-center">Gyerek</th>
                      <th className="px-4 py-3 text-right">Műveletek</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sage-soft/20">
                    {guests.map((g) => {
                      const url = buildInviteUrl(g.name);
                      const adultCount = g.rsvpStatus ? Math.max(0, (g.guestCount || 0) - (g.kids0to3 || 0)) : 0;
                      const childCount = g.rsvpStatus ? (g.kids0to3 || 0) : 0;
                      
                      return (
                        <tr key={g.id} className="hover:bg-sage-soft/10 transition-colors">
                          <td className="px-4 py-4 font-medium text-forest-deep">
                            <div className="flex items-center gap-2">
                              {g.name}
                              {g.needsLodging && <HomeIcon className="h-3.5 w-3.5 text-forest" />}
                              {g.additionalNotes && <MessageSquare className="h-3.5 w-3.5 text-gold" />}
                            </div>
                          </td>
                          <td className="px-4 py-4 text-center"><StatusBadge status={g} /></td>
                          <td className="px-4 py-4 text-center tabular-nums">{g.rsvpStatus ? adultCount : "—"}</td>
                          <td className="px-4 py-4 text-center tabular-nums">{g.rsvpStatus ? (childCount > 0 ? childCount : "0") : "—"}</td>
                          <td className="px-4 py-4 text-right">
                            <div className="flex justify-end gap-1">
                              <ActionBtn onClick={() => window.open(url, "_blank")} title="Megnyitás"><Eye className="h-4 w-4" /></ActionBtn>
                              <ActionBtn onClick={() => handleMessengerShare(url, g.name)} title="Messenger"><MessageCircle className="h-4 w-4" /></ActionBtn>
                              <ActionBtn onClick={() => copyToClipboard(url)} title="Link másolása"><LinkIcon className="h-4 w-4" /></ActionBtn>
                              <ActionBtn onClick={() => handleDeleteGuest(g.id)} title="Törlés" danger><Trash2 className="h-4 w-4" /></ActionBtn>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARDS (Hidden on desktop) */}
              <div className="md:hidden space-y-4 max-h-[600px] overflow-y-auto pr-1 pb-4">
                {guests.map((g) => {
                  const url = buildInviteUrl(g.name);
                  const adultCount = g.rsvpStatus ? Math.max(0, (g.guestCount || 0) - (g.kids0to3 || 0)) : 0;
                  const childCount = g.rsvpStatus ? (g.kids0to3 || 0) : 0;

                  return (
                    <div key={`mob-${g.id}`} className="rounded-2xl border border-sage-soft/40 bg-cream/30 p-4 space-y-4 shadow-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex flex-col">
                          <span className="font-bold text-forest-deep text-lg leading-tight">{g.name}</span>
                          <div className="flex gap-2 mt-1">
                            {g.needsLodging && <div className="flex items-center gap-1 text-[0.6rem] text-forest bg-sage-soft/40 px-2 py-0.5 rounded-full"><HomeIcon className="h-3 w-3" /> Szállás</div>}
                            {g.additionalNotes && <div className="flex items-center gap-1 text-[0.6rem] text-gold bg-gold/10 px-2 py-0.5 rounded-full"><MessageSquare className="h-3 w-3" /> Üzenet</div>}
                          </div>
                        </div>
                        <StatusBadge status={g} />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 py-3 border-y border-sage-soft/20">
                        <div className="flex flex-col">
                          <span className="eyebrow text-[0.6rem]">Felnőttek</span>
                          <span className="font-serif text-lg text-forest-deep">{g.rsvpStatus ? adultCount : "0"} fő</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="eyebrow text-[0.6rem]">Gyerekek</span>
                          <span className="font-serif text-lg text-forest-deep">{g.rsvpStatus ? childCount : "0"} fő</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex gap-2">
                           <button 
                            onClick={() => window.open(url, "_blank")}
                            className="flex items-center gap-1.5 px-3 py-2 bg-sage-soft text-forest text-xs font-bold rounded-xl active:scale-95 transition-all"
                          >
                            <Eye className="h-4 w-4" /> Nézet
                          </button>
                          <button 
                            onClick={() => handleMessengerShare(url, g.name)}
                            className="p-2 bg-sage-soft/50 text-sage rounded-xl active:scale-95 transition-all"
                          >
                            <MessageCircle className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => copyToClipboard(url)}
                            className="p-2 bg-sage-soft/50 text-sage rounded-xl active:scale-95 transition-all"
                          >
                            <LinkIcon className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteGuest(g.id)}
                            className="p-2 bg-destructive/10 text-destructive rounded-xl active:scale-95 transition-all"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {guests.length === 0 && (
                <div className="py-20 text-center text-muted-foreground italic">Még nincsenek vendégek.</div>
              )}
            </div>
          </div>
        </div>

        {/* ========================== ACTIVITY LOG ========================== */}
        <section
          className="rounded-3xl bg-card border border-sage-soft/60 overflow-hidden shadow-sm"
        >
          <div className="p-6 border-b border-sage-soft/40 bg-cream/30 flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl text-forest-deep">Tevékenység Napló</h3>
              <p className="text-xs eyebrow mt-1">Legutóbbi visszajelzések és megnyitások</p>
            </div>
            <button onClick={loadGuests} className="p-2 rounded-full hover:bg-sage-soft/50 text-sage transition-colors">
              <RefreshCw className={`h-5 w-5 ${isRefreshing ? "animate-spin" : ""}`} />
            </button>
          </div>
          <div className="divide-y divide-sage-soft/20 max-h-[400px] overflow-y-auto bg-card/50">
            {guests.filter(g => g.hasOpened || g.rsvpStatus !== null).length === 0 ? (
              <div className="py-20 text-center text-muted-foreground italic flex flex-col items-center">
                <Eye className="h-10 w-10 opacity-20 mb-3" />
                Nincs rögzített tevékenység.
              </div>
            ) : (
              [...guests]
                .filter(g => g.hasOpened || g.rsvpStatus !== null)
                .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
                .map((g) => (
                  <div key={`log-${g.id}`} className="p-4 sm:p-5 hover:bg-sage-soft/20 transition-colors">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className={`h-10 w-10 rounded-2xl flex items-center justify-center ${
                          g.rsvpStatus === true ? "bg-sage-soft text-forest" : 
                          g.rsvpStatus === false ? "bg-destructive/10 text-destructive" : "bg-gold/10 text-gold"
                        }`}>
                          {g.rsvpStatus === true ? <CheckCircle className="h-5 w-5" /> : 
                           g.rsvpStatus === false ? <X className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                        </div>
                        <div>
                          <p className="font-bold text-forest-deep text-sm uppercase tracking-tight">{g.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {g.rsvpStatus === true ? `Visszaigazolta (${g.guestCount} fő)` : 
                             g.rsvpStatus === false ? "Visszautasította" : "Megnyitotta a meghívót"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[0.65rem] text-muted-foreground mb-1">{new Date(g.updatedAt).toLocaleString("hu-HU")}</p>
                        <StatusBadge status={g} />
                      </div>
                    </div>
                    {g.additionalNotes && (
                      <div className="mt-3 ml-14 p-3 bg-cream/70 rounded-xl border border-sage-soft/30 italic text-sm text-foreground/80">
                        "{g.additionalNotes}"
                      </div>
                    )}
                  </div>
                ))
            )}
          </div>
        </section>

        {/* ========================== MESSAGES MODAL ========================== */}
        {showMessages && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-deep/60 backdrop-blur-sm animate-in fade-in transition-all">
            <div className="bg-card w-full max-w-2xl max-h-[80vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95">
              <div className="p-6 border-b border-sage-soft/40 flex items-center justify-between bg-cream/50">
                <div>
                  <h3 className="font-serif text-2xl text-forest-deep">Üzenetek</h3>
                  <p className="text-xs eyebrow mt-1">Összesen {stats.messages} megjegyzés</p>
                </div>
                <button onClick={() => setShowMessages(false)} className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-sage-soft/50 text-sage"><X className="h-6 w-6" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {guests.filter(g => g.additionalNotes && g.additionalNotes.trim() !== "").map(g => (
                  <div key={`msg-${g.id}`} className="bg-sage-soft/30 rounded-2xl p-5 border border-sage-soft/40">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-forest-deep uppercase tracking-tight text-sm">{g.name}</span>
                      <span className="text-[0.6rem] text-muted-foreground bg-cream px-2 py-0.5 rounded-full">{new Date(g.updatedAt).toLocaleString('hu-HU')}</span>
                    </div>
                    <p className="text-sm text-foreground/80 italic leading-relaxed">"{g.additionalNotes}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({ icon, value, label, sub, tone }: { icon: React.ReactNode; value: number; label: string; sub: string; tone: string }) {
  const styles: any = {
    forest: { bg: "var(--gradient-forest)", fg: "var(--cream)" },
    gold: { bg: "oklch(0.96 0.04 90)", fg: "var(--gold)" },
    muted: { bg: "oklch(0.95 0.015 30)", fg: "var(--destructive)" },
    sage: { bg: "var(--sage-soft)", fg: "var(--forest)" },
  };
  const s = styles[tone] || styles.forest;
  return (
    <div className="rounded-3xl bg-card border border-sage-soft/60 p-5 transition-transform duration-200 hover:-translate-y-1 shadow-sm">
      <div className="h-11 w-11 rounded-2xl flex items-center justify-center" style={{ background: s.bg, color: s.fg }}>{icon}</div>
      <div className="mt-4 font-serif text-4xl text-forest-deep tabular-nums">{value}</div>
      <div className="mt-0.5 eyebrow text-[0.65rem]">{label}</div>
      <div className="mt-1 text-[0.6rem] text-muted-foreground">{sub}</div>
    </div>
  );
}

function Bar({ label, value, total, color }: { label: string; value: number; total: number; color: string }) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between items-baseline mb-1.5"><span className="eyebrow text-[0.65rem]">{label}</span><span className="text-sm font-medium">{value} fő</span></div>
      <div className="h-2 w-full rounded-full bg-sage-soft/40 overflow-hidden"><div className="h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${pct}%`, background: color }} /></div>
    </div>
  );
}

function StatusBadge({ status }: { status: Guest }) {
  if (status.rsvpStatus === true) return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-sage-soft text-forest-deep border border-forest/10"><CheckCircle className="h-3 w-3" /> Ott leszünk</span>;
  if (status.rsvpStatus === false) return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-destructive/10 text-destructive border border-destructive/10"><X className="h-3 w-3" /> Nem jön</span>;
  if (status.hasOpened) return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-gold/10 text-gold border border-gold/10"><Eye className="h-3 w-3" /> Megnyitotta</span>;
  return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-wider bg-muted text-muted-foreground">Elküldve</span>;
}

function ActionBtn({ onClick, title, children, danger = false }: { onClick: () => void; title: string; children: React.ReactNode; danger?: boolean }) {
  return <button type="button" onClick={onClick} title={title} className={`h-9 w-9 flex items-center justify-center rounded-lg transition-colors ${danger ? "text-destructive/70 hover:text-destructive hover:bg-destructive/10" : "text-sage hover:text-forest-deep hover:bg-sage-soft/50"}`}>{children}</button>;
}
