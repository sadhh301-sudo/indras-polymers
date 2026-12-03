export function FramedSubtitle({
  children,
  variant = "light",
}: {
  children: React.ReactNode;
  variant?: "light" | "dark";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 border px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${
        variant === "dark"
          ? "border-[#00adee]/50 bg-[#00adee]/10 text-[#00adee]"
          : "border-[#00adee]/40 bg-[#00adee]/10 text-[#008fc7]"
      }`}
    >
      <span className="h-2 w-2 bg-[#00adee]" aria-hidden="true" />
      {children}
    </span>
  );
}
