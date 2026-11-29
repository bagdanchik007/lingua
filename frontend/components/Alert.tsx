export default function Alert({
  variant = "info",
  children,
}: {
  variant?: "info" | "success" | "warning" | "error";
  children: React.ReactNode;
}) {
  const styles = {
    info: "bg-sky-50 text-sky-800 border-sky-200",
    success: "bg-green-50 text-green-800 border-green-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
    error: "bg-red-50 text-red-800 border-red-200",
  };
  return (
    <div className={`rounded-md border px-3 py-2 text-sm ${styles[variant]}`}>
      {children}
    </div>
  );
}
