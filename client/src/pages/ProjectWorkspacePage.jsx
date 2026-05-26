import { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ChatPanel from "../components/chat/ChatPanel.jsx";
import ExportControls from "../components/export/ExportControls.jsx";
import GenerationPanel from "../components/generation/GenerationPanel.jsx";
import { useProjectStore } from "../store/projectStore";

export default function ProjectWorkspacePage() {
  const { projectId } = useParams();
  const { activeProject, error, fetchProject, isLoading, uploadRepository } = useProjectStore();
  const [file, setFile] = useState(null);

  useEffect(() => {
    fetchProject(projectId);
  }, [fetchProject, projectId]);

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) return;
    await uploadRepository({ projectId, file });
    setFile(null);
    event.target.reset();
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <p className="text-sm text-cyan-300">Project workspace</p>
        <h2 className="mt-1 text-3xl font-bold text-white">{activeProject?.projectName || "Loading..."}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Repository upload is active. Analysis, test generation, AI chat, and exports arrive in the next phases.
        </p>
      </div>

      {error && <p className="mb-4 rounded-md bg-rose-950 px-3 py-2 text-sm text-rose-200">{error}</p>}

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <form className="rounded-lg border border-slate-800 bg-slate-900 p-5" onSubmit={handleUpload}>
          <h3 className="text-lg font-semibold text-white">Upload repository ZIP</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Attach a repository archive to this project. Phase 3 will scan it for frameworks, routes, models, services, and structure.
          </p>
          <input
            accept=".zip"
            className="mt-5 block w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
            type="file"
          />
          <button
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
            disabled={!file || isLoading}
            type="submit"
          >
            <Upload size={18} /> {isLoading ? "Uploading..." : "Upload"}
          </button>
        </form>

        <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-white">Repository status</h3>
            <Link
              className="rounded-md border border-slate-700 px-3 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800"
              to={`/projects/${projectId}/analysis`}
            >
              View analysis
            </Link>
          </div>
          <dl className="mt-5 grid gap-4 text-sm">
            <div>
              <dt className="text-slate-500">Repository URL</dt>
              <dd className="mt-1 text-slate-200">{activeProject?.repositoryUrl || "Not connected"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Uploaded archive</dt>
              <dd className="mt-1 text-slate-200">
                {activeProject?.uploadedRepository?.originalName || "No ZIP uploaded yet"}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Summary</dt>
              <dd className="mt-1 text-slate-200">{activeProject?.repositorySummary || "Waiting for repository input."}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Detected technologies</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {activeProject?.detectedTechnologies?.length ? (
                  activeProject.detectedTechnologies.map((tech) => (
                    <span className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-200" key={tech}>
                      {tech}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-200">None yet</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <GenerationPanel projectId={projectId} />
      <ChatPanel projectId={projectId} />
      <ExportControls projectId={projectId} />
    </main>
  );
}
