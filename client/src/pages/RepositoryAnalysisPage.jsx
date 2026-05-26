import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useProjectStore } from "../store/projectStore";

export default function RepositoryAnalysisPage() {
  const { projectId } = useParams();
  const { activeProject, fetchProject } = useProjectStore();

  useEffect(() => {
    fetchProject(projectId);
  }, [fetchProject, projectId]);

  const analysis = activeProject?.repositoryAnalysis;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-sm text-cyan-300">Repository analysis</p>
      <h2 className="mt-1 text-3xl font-bold text-white">{activeProject?.projectName || "Loading..."}</h2>

      {!analysis?.fileCount ? (
        <section className="mt-6 rounded-lg border border-dashed border-slate-700 bg-slate-900 p-8 text-center text-slate-400">
          Upload a repository ZIP from the workspace to generate an analysis summary.
        </section>
      ) : (
        <section className="mt-6 grid gap-6">
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
            <h3 className="text-lg font-semibold text-white">Architecture summary</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">{analysis.architectureSummary}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <InfoCard label="Frontend" value={analysis.frontendFramework} />
            <InfoCard label="Backend" value={analysis.backendFramework} />
            <InfoCard label="Files scanned" value={analysis.fileCount} />
          </div>

          <ListPanel title="Technologies" items={activeProject.detectedTechnologies} />
          <TablePanel title="Detected API routes" columns={["Method", "Path", "File"]} rows={analysis.routes} />
          <TablePanel title="Detected models" columns={["Name", "File"]} rows={analysis.models} />
          <TablePanel title="Detected services" columns={["Name", "File"]} rows={analysis.services} />
          <FolderPanel folders={analysis.folderStructure} />
        </section>
      )}
    </main>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

function ListPanel({ title, items }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {items?.length ? (
          items.map((item) => (
            <span className="rounded-md bg-slate-800 px-3 py-1 text-sm text-slate-200" key={item}>
              {item}
            </span>
          ))
        ) : (
          <span className="text-sm text-slate-400">None detected</span>
        )}
      </div>
    </div>
  );
}

function TablePanel({ title, columns, rows }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
      <h3 className="border-b border-slate-800 p-5 text-lg font-semibold text-white">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-slate-950 text-slate-400">
            <tr>
              {columns.map((column) => (
                <th className="px-4 py-3 font-medium" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {rows?.length ? (
              rows.map((row, index) => (
                <tr key={`${title}-${index}`}>
                  {columns.includes("Method") && <td className="px-4 py-3 text-cyan-300">{row.method}</td>}
                  {columns.includes("Name") && <td className="px-4 py-3 text-slate-200">{row.name}</td>}
                  {columns.includes("Path") && <td className="px-4 py-3 text-slate-200">{row.path}</td>}
                  <td className="px-4 py-3 text-slate-400">{row.file}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-4 text-slate-400" colSpan={columns.length}>
                  None detected
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FolderPanel({ folders }) {
  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
      <h3 className="text-lg font-semibold text-white">Folder structure</h3>
      <div className="mt-4 grid gap-2 md:grid-cols-2">
        {folders?.map((folder) => (
          <div className="flex justify-between rounded-md bg-slate-950 px-3 py-2 text-sm" key={folder.folder}>
            <span className="truncate text-slate-300">{folder.folder}</span>
            <span className="ml-3 text-slate-500">{folder.fileCount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
