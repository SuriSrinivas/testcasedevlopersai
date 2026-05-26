import { Clipboard, Download } from "lucide-react";
import { copyMarkdownExport, downloadExport } from "../../api/exportApi";

export default function ExportControls({ projectId }) {
  return (
    <section className="mt-8 rounded-lg border border-slate-800 bg-slate-900 p-5">
      <h3 className="text-lg font-semibold text-white">Export</h3>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800"
          onClick={() => downloadExport("markdown", projectId)}
          type="button"
        >
          <Download size={17} /> Markdown
        </button>
        <button
          className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800"
          onClick={() => downloadExport("pdf", projectId)}
          type="button"
        >
          <Download size={17} /> PDF
        </button>
        <button
          className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800"
          onClick={() => downloadExport("json", projectId)}
          type="button"
        >
          <Download size={17} /> JSON
        </button>
        <button
          className="inline-flex items-center gap-2 rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
          onClick={() => copyMarkdownExport(projectId)}
          type="button"
        >
          <Clipboard size={17} /> Copy Markdown
        </button>
      </div>
    </section>
  );
}
