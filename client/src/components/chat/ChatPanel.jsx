import { Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useChatStore } from "../../store/chatStore";

export default function ChatPanel({ projectId }) {
  const { chats, error, fetchChats, isLoading, sendMessage } = useChatStore();
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchChats(projectId);
  }, [fetchChats, projectId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!message.trim()) return;
    await sendMessage({ projectId, message });
    setMessage("");
  };

  return (
    <section className="mt-8 rounded-lg border border-slate-800 bg-slate-900 p-5">
      <h3 className="text-lg font-semibold text-white">AI chat assistant</h3>
      <div className="mt-4 grid max-h-80 gap-3 overflow-y-auto rounded-md bg-slate-950 p-3">
        {chats.length ? chats.map((chat) => (
          <div className="grid gap-2 text-sm" key={chat._id}>
            <p className="rounded-md bg-slate-800 p-3 text-slate-200">{chat.userMessage}</p>
            <p className="rounded-md border border-slate-800 p-3 leading-6 text-slate-300">{chat.assistantMessage}</p>
          </div>
        )) : (
          <p className="text-sm text-slate-400">Ask about missing tests, stronger assertions, edge cases, or coverage gaps.</p>
        )}
      </div>
      {error && <p className="mt-3 rounded-md bg-rose-950 px-3 py-2 text-sm text-rose-200">{error}</p>}
      <form className="mt-4 flex gap-2" onSubmit={handleSubmit}>
        <input
          className="min-w-0 flex-1 rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100"
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Identify missing tests..."
          value={message}
        />
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-cyan-400 text-slate-950 hover:bg-cyan-300 disabled:opacity-60"
          disabled={isLoading}
          title="Send"
          type="submit"
        >
          <Send size={17} />
        </button>
      </form>
    </section>
  );
}
