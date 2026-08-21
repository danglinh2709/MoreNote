import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, X, FileText } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { homeService, type HomeBanner, type HomeInspiration } from "@/services/homeService";
import { scratchPadService } from "@/services/scratchPadService";
import type { Note } from "@/types/note";
import { useDashboard } from "@/context/DashboardContext";

function inspirationIcon(iconKey: string) {
  const map: Record<string, string> = { book: "📚", idea: "💡", recipe: "🍳" };
  return map[iconKey] ?? "📝";
}

const HomeView: React.FC = () => {
  const navigate = useNavigate();
  const { handleCreateNote, fetchNotes, setActiveNote } = useDashboard();

  const [loading, setLoading] = useState(true);
  const [banners, setBanners] = useState<HomeBanner[]>([]);
  const [inspirations, setInspirations] = useState<HomeInspiration[]>([]);
  const [recentNotes, setRecentNotes] = useState<Note[]>([]);
  const [scratchText, setScratchText] = useState("");
  const [customizeHint, setCustomizeHint] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const d = await homeService.getDashboard();
      setBanners(d.banners ?? []);
      setInspirations(d.inspirations ?? []);
      setRecentNotes(d.recentNotes ?? []);
      setScratchText(d.scratchPad?.content ?? "");
    } catch {
      setBanners([]);
      setInspirations([]);
      setRecentNotes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      void scratchPadService.put(scratchText).catch(() => {});
    }, 600);
    return () => window.clearTimeout(t);
  }, [scratchText]);

  const dismissBanner = async (id: string) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    try {
      await homeService.dismiss("banner", id);
    } catch {
      void load();
    }
  };

  const dismissInspiration = async (id: string) => {
    setInspirations((prev) => prev.filter((i) => i.id !== id));
    try {
      await homeService.dismiss("inspiration", id);
    } catch {
      void load();
    }
  };

  const createFromInspiration = async (i: HomeInspiration) => {
    const title = i.title || "Untitled";
    const created = await handleCreateNote({
      title,
      contentHtml: `<p>${i.description}</p>`,
      contentText: i.description,
      notebookId: null,
      tagIds: [] as number[],
    });
    void fetchNotes({ view: "active" });
    if (created) {
      setActiveNote(created);
      navigate(`${ROUTES.DASHBOARD_NOTES}?focus=${created.id}`);
    } else navigate(ROUTES.DASHBOARD_NOTES);
  };

  const openNote = (n: Note) => {
    navigate(`${ROUTES.DASHBOARD_NOTES}?focus=${n.id}`);
  };

  const createNote = async () => {
    const created = await handleCreateNote({
      title: "Untitled",
      contentHtml: "",
      contentText: "",
      notebookId: null,
      tagIds: [] as number[],
    });
    void fetchNotes({ view: "active" });
    if (created) {
      setActiveNote(created);
      navigate(`${ROUTES.DASHBOARD_NOTES}?focus=${created.id}`);
    } else navigate(ROUTES.DASHBOARD_NOTES);
  };

  const fmtDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
    } catch {
      return "";
    }
  };

  const bannerToneClass = useMemo(
    () => ({
      info: "bg-sky-100 border-sky-200 text-sky-950",
      warn: "bg-amber-50 border-amber-200 text-amber-950",
      neutral: "bg-gray-100 border-gray-200 text-gray-900",
    }),
    []
  );

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      <div className="max-w-5xl mx-auto px-10 py-12 space-y-10">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Home</h1>
            {loading && <p className="text-sm text-gray-400 mt-1">Loading…</p>}
          </div>
          <button
            type="button"
            onClick={() => setCustomizeHint((v) => !v)}
            className="p-2 rounded-md hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            title="Customize Home"
          >
            <Pencil size={18} />
          </button>
        </header>

        {customizeHint && (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-4 py-3 text-sm text-gray-600">
            Customize Home: reorder or hide widgets (local preference only for now).
          </div>
        )}

        {banners.map((b) => (
          <div
            key={b.id}
            className={`relative flex items-start gap-3 rounded-lg border px-4 py-3 pr-10 ${
              bannerToneClass[b.tone as keyof typeof bannerToneClass] ?? bannerToneClass.info
            }`}
          >
            <p className="text-sm leading-relaxed flex-1">{b.message}</p>
            {b.linkHref && b.linkLabel && (
              <a href={b.linkHref} className="text-sm font-bold underline shrink-0">
                {b.linkLabel}
              </a>
            )}
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => void dismissBanner(b.id)}
              className="absolute right-2 top-2 p-1 rounded-md hover:bg-black/5"
            >
              <X size={16} />
            </button>
          </div>
        ))}

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Inspiration for your next note</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inspirations.map((i) => (
              <div
                key={i.id}
                className="relative bg-white rounded-xl border border-gray-100 p-5 flex flex-col gap-2 hover:bg-gray-50 transition-colors"
              >
                <button
                  type="button"
                  aria-label="Dismiss suggestion"
                  onClick={() => void dismissInspiration(i.id)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-700"
                >
                  <X size={14} />
                </button>
                <div className="text-2xl">{inspirationIcon(i.iconKey)}</div>
                <h3 className="font-bold text-gray-900">{i.title}</h3>
                <p className="text-sm text-gray-500 flex-1">{i.description}</p>
                <button
                  type="button"
                  onClick={() => void createFromInspiration(i)}
                  className="text-sm font-medium text-gray-500 hover:text-gray-900 hover:underline text-left w-fit mt-2"
                >
                  Create note
                </button>
              </div>
            ))}
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Notes</h2>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {recentNotes.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => openNote(n)}
                  className="min-w-[160px] text-left bg-white border border-gray-100 rounded-xl p-5 hover:bg-gray-50 transition-colors"
                >
                  <p className="text-xs text-gray-400 truncate">{n.notebookName ?? "Notebook"}</p>
                  <p className="font-bold text-gray-900 truncate mt-1">{n.title || "Untitled"}</p>
                  <p className="text-xs text-gray-400 mt-2">{fmtDate(n.updatedAt)}</p>
                </button>
              ))}
              <button
                type="button"
                onClick={() => void createNote()}
                className="min-w-[160px] flex flex-col items-center justify-center border border-dashed border-gray-200 rounded-xl text-gray-400 hover:border-gray-400 hover:text-gray-600 transition-colors"
              >
                <span className="w-10 h-10 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center mb-2">
                  <FileText size={20} />
                </span>
                <span className="text-sm font-bold">Create new note</span>
              </button>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Scratch pad</h2>
            <div className="rounded-xl bg-gray-50 border border-gray-100 p-5 min-h-[220px]">
              <textarea
                value={scratchText}
                onChange={(e) => setScratchText(e.target.value)}
                placeholder="Start writing…"
                className="w-full h-48 bg-transparent resize-none outline-none text-sm text-gray-700 placeholder:text-gray-400"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HomeView;
