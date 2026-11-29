export default function MessageBubble({
  role,
  content,
}: {
  role: string;
  content: string;
}) {
  const isUser = role === "user";
  return (
    <div
      className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
        isUser ? "ml-auto bg-brand-600 text-white" : "bg-slate-100 text-slate-800"
      }`}
    >
      <p className="mb-0.5 text-[10px] uppercase opacity-70">{role}</p>
      <p className="whitespace-pre-wrap">{content}</p>
    </div>
  );
}
