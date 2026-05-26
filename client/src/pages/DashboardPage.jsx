import { useEffect, useState } from "react";
import { FolderPlus, Sparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useProjectStore } from "../store/projectStore";

export default function DashboardPage() {
  const navigate = useNavigate();
  const { createProject, error, fetchProjects, isLoading, projects } = useProjectStore();
  const [values, setValues] = useState({ projectName: "", repositoryUrl: "" });

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleChange = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const project = await createProject(values);
    setValues({ projectName: "", repositoryUrl: "" });
    navigate(`/projects/${project._id}`);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Projects</p>
          <p className="mt-2 text-3xl font-bold text-white">{projects.length}</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Generations</p>
          <p className="mt-2 text-3xl font-bold text-white">0</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Feedback score</p>
          <p className="mt-2 text-3xl font-bold text-white">--</p>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <form className="rounded-lg border border-slate-800 bg-slate-900 p-5" onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold text-white">Create project</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Start a workspace for repository analysis and AI-generated test cases.
          </p>
          <label className="mt-5 block text-sm font-medium text-slate-200">
            Project name
            <input
              className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-cyan-400 focus:ring-2"
              name="projectName"
              onChange={handleChange}
              required
              type="text"
              value={values.projectName}
            />
          </label>
          <label className="mt-4 block text-sm font-medium text-slate-200">
            Repository URL
            <input
              className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-cyan-400 focus:ring-2"
              name="repositoryUrl"
              onChange={handleChange}
              placeholder="https://github.com/org/repo"
              type="url"
              value={values.repositoryUrl}
            />
          </label>
          {error && <p className="mt-4 rounded-md bg-rose-950 px-3 py-2 text-sm text-rose-200">{error}</p>}
          <button
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
            disabled={isLoading}
            type="submit"
          >
            <FolderPlus size={18} /> {isLoading ? "Creating..." : "Create project"}
          </button>
        </form>

        <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
          <h2 className="text-xl font-semibold text-white">Projects</h2>
          {projects.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed border-slate-700 p-8 text-center">
              <Sparkles className="mx-auto text-cyan-300" size={34} />
              <p className="mt-4 text-sm leading-6 text-slate-400">
                No projects yet. Create one to attach a repository and continue the phased build.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-3">
              {projects.map((project) => (
                <Link
                  className="rounded-lg border border-slate-800 bg-slate-950 p-4 transition hover:border-cyan-500"
                  key={project._id}
                  to={`/projects/${project._id}`}
                >
                  <h3 className="font-semibold text-white">{project.projectName}</h3>
                  <p className="mt-1 truncate text-sm text-slate-400">
                    {project.repositoryUrl || project.repositorySummary || "Repository not added yet"}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
