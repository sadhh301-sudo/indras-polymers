import Link from "next/link";

export function BrandLogo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus:outline-none"
    >
      <div className="relative flex h-11 w-11 items-center justify-center border border-[#00adee]/40 bg-[#1a1816] transition group-hover:border-[#00adee]">
        <svg
          width="28"
          height="28"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="24" cy="24" r="21" stroke="#00adee" strokeWidth="3" />
          <path
            d="M16 15V33M23 33V15H29.5C32.5376 15 35 17.4624 35 20.5C35 23.5376 32.5376 26 29.5 26H23"
            stroke="#00adee"
            strokeWidth="3"
            strokeLinecap="square"
          />
        </svg>
      </div>
      <div className="leading-none">
        <span className="block text-[22px] font-black tracking-tight text-white sm:text-[24px]">
          INDRAS<span className="text-[#00adee]">.</span>
        </span>
        <span className="mt-1 block text-[10px] font-bold tracking-[0.34em] text-[#00adee]">
          POLYMERS
        </span>
      </div>
    </Link>
  );
}
