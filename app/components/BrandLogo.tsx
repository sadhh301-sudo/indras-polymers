import Link from "next/link";

export function BrandLogo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 focus:outline-none">
      <svg
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="22" stroke="#00adee" strokeWidth="3" />
        <path
          d="M16 15V33M23 33V15H29.5C32.5376 15 35 17.4624 35 20.5C35 23.5376 32.5376 26 29.5 26H23"
          stroke="#00adee"
          strokeWidth="3"
          strokeLinecap="square"
        />
      </svg>
      <div className="leading-none">
        <span className="block text-[26px] font-black tracking-tight text-[#00adee]">
          INDRAS
        </span>
        <span className="mt-1 block text-[11px] font-bold tracking-[0.34em] text-[#a6a19c]">
          POLYMERS
        </span>
      </div>
    </Link>
  );
}
