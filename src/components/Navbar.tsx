"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlaySquare, Menu, X, Globe } from "lucide-react";
import { useState } from "react";
import { TOOLS } from "@/lib/site";

function getToggleLocaleHref(pathname: string, isThai: boolean): string {
  if (isThai) {
    const stripped = pathname.replace(/^\/th/, "");
    return stripped || "/";
  }
  const matchingTool = TOOLS.find((t) => t.href === pathname);
  if (matchingTool) return matchingTool.thHref;
  if (pathname === "/guides" || pathname.startsWith("/guides/")) {
    return `/th${pathname}`;
  }
  if (pathname === "/") return "/th";
  return "/th";
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isThai = pathname.startsWith("/th");
  const toggleHref = getToggleLocaleHref(pathname, isThai);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href={isThai ? "/th" : "/"}
          className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-950"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-600 text-white shadow-sm shadow-rose-600/25">
            <PlaySquare className="h-5 w-5" />
          </span>
          <span className="text-lg">
            Get<span className="text-rose-600">Tube</span>Kit
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {TOOLS.map((tool) => {
            const href = isThai ? tool.thHref : tool.href;
            const active = pathname === href;
            return (
              <Link
                key={tool.slug}
                href={href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-rose-50 text-rose-700"
                    : "text-slate-600 hover:bg-zinc-100 hover:text-slate-950"
                }`}
              >
                {isThai ? tool.thShortName : tool.shortName}
              </Link>
            );
          })}
          <Link
            href={isThai ? "/th/guides" : "/guides"}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              pathname.startsWith(isThai ? "/th/guides" : "/guides")
                ? "bg-rose-50 text-rose-700"
                : "text-slate-600 hover:bg-zinc-100 hover:text-slate-950"
            }`}
          >
            {isThai ? "คู่มือ" : "Guides"}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={toggleHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-zinc-300 hover:bg-zinc-50"
            title={isThai ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
          >
            <Globe className="h-3.5 w-3.5 text-slate-500" />
            <span>{isThai ? "EN" : "ไทย"}</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-slate-700 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {TOOLS.map((tool) => {
              const href = isThai ? tool.thHref : tool.href;
              return (
                <Link
                  key={tool.slug}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    pathname === href
                      ? "bg-rose-50 text-rose-700"
                      : "text-slate-700 hover:bg-zinc-100"
                  }`}
                >
                  {isThai ? tool.thName : tool.name}
                </Link>
              );
            })}
            <Link
              href={isThai ? "/th/guides" : "/guides"}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                pathname.startsWith(isThai ? "/th/guides" : "/guides")
                  ? "bg-rose-50 text-rose-700"
                  : "text-slate-700 hover:bg-zinc-100"
              }`}
            >
              {isThai ? "คู่มือครีเอเตอร์ YouTube" : "Creator Guides"}
            </Link>
            <Link
              href={toggleHref}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-zinc-100"
            >
              {isThai ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
