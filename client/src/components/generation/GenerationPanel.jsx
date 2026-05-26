import { RefreshCw, WandSparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { useGenerationStore } from "../../store/generationStore";

export default function GenerationPanel({ projectId }) {
  const {
    activeGeneration,
    error,
    fetchGenerations,
    generate,
    generations,
    isLoading,
    regenerate,
    saveFeedback,
    setActiveGeneration
  } = useGenerationStore();
  const [form, setForm] = useState({
    generationType: "mixed",
    testingGoal: "",
    codeSnippet: "",
    instructions: ""
  });
  const [editableContent, setEditableContent] = useState("");

  useEffect(() => {
    fetchGenerations(projectId);
  }, [fetchGenerations, projectId]);

  useEffect(() => {
    setEditableContent(activeGeneration?.generatedContent || "");
  }, [activeGeneration]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await generate({ ...form, projectId });
    setForm({ generationType: "mixed", testingGoal: "", codeSnippet: "", instructions: "" });
  };

  return (
    <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <form className="rounded-lg border border-slate-800 bg-slate-900 p-5" onSubmit={handleSubmit}>
        <h3 className="text-lg font-semibold text-white">Generate tests</h3>
        <label className="mt-4 block text-sm font-medium text-slate-200">
          Test type
          <select
            className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
            name="generationType"
            onChange={handleChange}
            value={form.generationType}
          >
            <option value="mixed">Mixed</option>
            <option value="unit">Unit</option>
            <option value="integration">Integration</option>
            <option value="api">API</option>
            <option value="edge-case">Edge case</option>
            <option value="validation">Validation</option>
            <option value="negative">Negative</option>
          </select>
        </label>
        <label className="mt-4 block text-sm font-medium text-slate-200">
          Testing goal
          <textarea
            className="mt-2 min-h-24 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
            name="testingGoal"
            onChange={handleChange}
            required
            value={form.testingGoal}
          />
        </label>
        <label className="mt-4 block text-sm font-medium text-slate-200">
          Code snippet
          <textarea
            className="mt-2 min-h-28 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-100"
            name="codeSnippet"
            onChange={handleChange}
            value={form.codeSnippet}
          />
        </label>
        <label className="mt-4 block text-sm font-medium text-slate-200">
          Instructions
          <textarea
            className="mt-2 min-h-20 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
            name="instructions"
            onChange={handleChange}
            value={form.instructions}
          />
        </label>
        {error && <p className="mt-4 rounded-md bg-rose-950 px-3 py-2 text-sm text-rose-200">{error}</p>}
        <button
          className="mt-5 inline-flex items-center gap-2 rounded-md bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
          disabled={isLoading}
          type="submit"
        >
          <WandSparkles size={18} /> {isLoading ? "Generating..." : "Generate"}
        </button>
      </form>

      <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-white">Generated output</h3>
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-50"
            disabled={!activeGeneration || isLoading}
            onClick={() => regenerate(activeGeneration._id)}
            title="Regenerate"
            type="button"
          >
            <RefreshCw size={17} />
          </button>
        </div>
        <textarea
          className="mt-4 min-h-[360px] w-full rounded-md border border-slate-700 bg-slate-950 p-3 font-mono text-sm leading-6 text-slate-100"
          onChange={(event) => setEditableContent(event.target.value)}
          placeholder="Generated tests will appear here."
          value={editableContent}
        />
        {generations.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {generations.map((generation) => (
              <button
                className="rounded-md border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
                key={generation._id}
                onClick={() => setActiveGeneration(generation)}
                type="button"
              >
                {generation.generationType}
              </button>
            ))}
          </div>
        )}
        {activeGeneration && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              className="rounded-md border border-emerald-700 px-3 py-1.5 text-sm text-emerald-200 hover:bg-emerald-950"
              onClick={() => saveFeedback(activeGeneration._id, { status: "approved", rating: 5 })}
              type="button"
            >
              Approve
            </button>
            <button
              className="rounded-md border border-rose-700 px-3 py-1.5 text-sm text-rose-200 hover:bg-rose-950"
              onClick={() => saveFeedback(activeGeneration._id, { status: "rejected", rating: 1 })}
              type="button"
            >
              Reject
            </button>
            <span className="text-sm text-slate-400">
              Feedback: {activeGeneration.feedback?.status || "pending"}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
