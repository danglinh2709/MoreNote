import React, { useCallback, useEffect, useState } from "react";
import { ExternalLink, FilePlus2, Filter, SlidersHorizontal, StickyNote, Trash2 } from "lucide-react";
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
    <div className="flex-1 flex overflow-hidden bg-white font-sans border-t border-gray-100">
      <div className="flex-1 overflow-y-auto px-10 pt-12 pb-20 custom-scrollbar">
        <div className="max-w-5xl mx-auto w-full">
          <header className="flex items-center justify-between mb-8 border-b border-gray-100 pb-2">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Templates</h1>
            <div className="flex items-center gap-2">
              <button
                type="button"
                title="Filter"
                className="p-1.5 rounded-md hover:bg-gray-100 text-gray-500 transition-colors"
              >
                <Filter size={16} />
              </button>
              <button
                type="button"
                title="Sort and display options"
                className="p-1.5 rounded-md hover:bg-gray-100 text-gray-500 transition-colors"
              >
                <SlidersHorizontal size={16} />
              </button>
              <button
                type="button"
                className="flex items-center space-x-1.5 bg-gray-900 text-white rounded-md px-3 py-1.5 text-sm font-medium hover:bg-gray-800 transition-colors ml-2"
                onClick={() => {
                  const title = window.prompt("Template title?");
                  if (!title?.trim()) return;
                  void templatesService
                    .create({ title: title.trim(), contentHtml: "", contentText: "" })
                    .then(() => load())
                    .catch(() => setErr("Create failed."));
                }}
              >
                <FilePlus2 size={14} />
                <span>New Template</span>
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
            <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-gray-200 rounded-xl bg-gray-50 mt-4">
              <div className="flex gap-2 mb-4 opacity-80">
                <StickyNote className="w-10 h-10 text-gray-400 rotate-[-8deg]" />
                <StickyNote className="w-10 h-10 text-gray-300 rotate-[6deg]" />
              </div>
              <h2 className="text-lg font-bold text-gray-900">Create your own templates</h2>
              <p className="text-gray-500 mt-2 max-w-sm text-sm">
                Save any note as a template to streamline repetitive work.
              </p>
              <a
                href={ROUTES.TEMPLATE_GALLERY}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-gray-900 bg-white border border-gray-200 px-4 py-2 rounded-md hover:bg-gray-50 transition-colors"
              >
                Template gallery
                <ExternalLink size={14} />
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-4">
              {templates.map((t) => (
                <div
                  key={t.id}
                  className="group relative flex flex-col justify-between h-44 rounded-lg border border-gray-200 bg-white p-5 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{t.title}</p>
                    <p className="text-xs text-gray-500 mt-2 line-clamp-4 leading-relaxed">{t.contentText}</p>
                  </div>
                  <button
                    type="button"
                    className="absolute top-3 right-3 p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
                    onClick={(e) => {
                      e.stopPropagation();
                      void templatesService.delete(t.id).then(() => load());
                    }}
                    title="Delete template"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
  );
};

export default TemplatesView;
