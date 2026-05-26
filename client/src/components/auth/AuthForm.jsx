import { Link } from "react-router-dom";

export default function AuthForm({
  title,
  description,
  submitLabel,
  footerText,
  footerLink,
  footerLabel,
  values,
  error,
  isLoading,
  onChange,
  onSubmit,
  showName = false
}) {
  return (
    <form
      className="w-full max-w-md rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-slate-950/40"
      onSubmit={onSubmit}
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p className="mt-2 text-sm text-slate-400">{description}</p>
      </div>

      <div className="space-y-4">
        {showName && (
          <label className="block text-sm font-medium text-slate-200">
            Name
            <input
              className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
              name="name"
              onChange={onChange}
              required
              type="text"
              value={values.name}
            />
          </label>
        )}

        <label className="block text-sm font-medium text-slate-200">
          Email
          <input
            className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
            name="email"
            onChange={onChange}
            required
            type="email"
            value={values.email}
          />
        </label>

        <label className="block text-sm font-medium text-slate-200">
          Password
          <input
            className="mt-2 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 outline-none ring-cyan-400 transition focus:ring-2"
            minLength={8}
            name="password"
            onChange={onChange}
            required
            type="password"
            value={values.password}
          />
        </label>
      </div>

      {error && <p className="mt-4 rounded-md bg-rose-950 px-3 py-2 text-sm text-rose-200">{error}</p>}

      <button
        className="mt-6 w-full rounded-md bg-cyan-400 px-4 py-2.5 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isLoading}
        type="submit"
      >
        {isLoading ? "Please wait..." : submitLabel}
      </button>

      <p className="mt-5 text-center text-sm text-slate-400">
        {footerText}{" "}
        <Link className="font-medium text-cyan-300 hover:text-cyan-200" to={footerLink}>
          {footerLabel}
        </Link>
      </p>
    </form>
  );
}
