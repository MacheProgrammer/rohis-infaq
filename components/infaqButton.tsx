"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function InfaqButton() {
  const pathname = usePathname();

  return (
    <div className="my-2 flex h-10 w-full flex-row">
      <Link
        href="/infaq-masjid"
        className={`flex flex-1 items-center justify-center rounded-l-4xl font-bold transition-all duration-300 ease-in-out hover:scale-102 active:scale-98 ${pathname.match("/infaq-masjid") ? "bg-primary" : "bg-accent hover:bg-accent-foreground"}`}
      >
        INFAQ MASJID
      </Link>
      <Link
        href="/infaq-kelas"
        className={`flex flex-1 items-center justify-center rounded-r-4xl font-bold transition-all duration-300 ease-in-out hover:scale-102 active:scale-98 ${pathname.match("/infaq-kelas") ? "bg-primary" : "bg-accent hover:bg-accent-foreground"}`}
      >
        INFAQ KELAS
      </Link>
    </div>
  );
}

export default InfaqButton;
