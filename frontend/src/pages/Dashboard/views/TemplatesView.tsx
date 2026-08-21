import React, { useCallback, useEffect, useState } from "react";
import { ExternalLink, FilePlus2, Filter, SlidersHorizontal, StickyNote } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { templatesService, type NoteTemplateDto } from "@/services/templatesService";

const TemplatesView: React.FC = () => {
  const [templates, setTemplates] = useState<NoteTemplateDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setErr(null);
    try {
      const list = await templatesService.list();
      setTemplates(Array.isArray(list) ? list : []);
    } catch {
      setErr("Could not load templates.");
      setTemplates([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="flex-1 flex overflow-hidden bg-[#fafafa] min-h-0">
      <div className="w-full max-w-xl border-r border-gray-200 bg-white flex flex-col min-h-0">
        <header className="px-8 pt-8 pb-4 flex items-center justify-between border-b border-gray-100 shrink-0">
          <h1 className="text-2xl font-black text-gray-900">Templates</h1>
          <div className="flex items-center gap-1">
            <button
              type="button"
              title="Create template"
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
              onClick={() => {
                const title = window.prompt("Template title?");
                if (!title?.trim()) return;
                void templatesService
                  .create({ title: title.trim(), contentHtml: "", contentText: "" })
                  .then(() => load())
                  .catch(() => setErr("Create failed."));
              }}
            >
              <FilePlus2 size={20} />
            </button>
            <button type="button" title="Filter" className="p-2 rounded-lg hover:bg-gray-100 text-gray-600">
              <Filter size={20} />
            </button>
            <button
              type="button"
              title="Sort and display options"
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-600"
            >
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-8">
          {loading && <p className="text-sm text-gray-400">Loading…</p>}
          {err && (
            <p className="text-sm text-red-600 mb-4">
              {err}{" "}
              <button type="button" className="underline font-bold" onClick={() => void load()}>
                Retry
              </button>
            </p>
          )}

          {templates.length === 0 && !loading ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex gap-2 mb-6 opacity-90">
                <StickyNote className="w-12 h-12 text-purple-400 rotate-[-8deg]" />
                <StickyNote className="w-12 h-12 text-gray-300 rotate-[6deg]" />
                <StickyNote className="w-12 h-12 text-[#00a82d] rotate-[-4deg]" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Create your own templates</h2>
              <p className="text-gray-500 mt-2 max-w-sm">
                Save any note as a template to streamline any repetitive work!
              </p>
              <a
                href={ROUTES.TEMPLATE_GALLERY}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-sky-600 hover:underline"
              >
                Template gallery
                <ExternalLink size={14} />
              </a>
            </div>
          ) : (
            <ul className="space-y-2">
              {templates.map((t) => (
                <li
                  key={t.id}
                  className="rounded-xl border border-gray-100 bg-gray-50/80 px-4 py-3 flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-gray-900 truncate">{t.title}</p>
                    <p className="text-xs text-gray-400 truncate">{t.contentText?.slice(0, 80)}</p>
                  </div>
                  <button
                    type="button"
                    className="text-xs font-bold text-red-600 hover:underline shrink-0 ml-2"
                    onClick={() => void templatesService.delete(t.id).then(() => load())}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="flex-1 bg-white min-w-0 hidden lg:block" aria-hidden />
    </div>
  );
};

export default TemplatesView;
