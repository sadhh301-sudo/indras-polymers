export function FramedSubtitle({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border-[3px] border-[#00adee] px-[17px] py-[2.5px] text-base font-bold text-[#00adee]">
      {children}
    </span>
  );
}
