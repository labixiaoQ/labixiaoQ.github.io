"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { label: "Homepage", href: "/", page: "home" },
  { label: "Education", href: "/#educations", section: "educations", page: "home" },
  { label: "Selected Publications", href: "/#publications", section: "publications", page: "home" },
  { label: "Full Publications", href: "/publication/#full-publications", page: "publication" },
  { label: "Software", href: "/software/", page: "software" },
  { label: "Experience", href: "/#experience", section: "experience", page: "home" },
  { label: "Blog", href: "/blog/", page: "blog" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  useEffect(() => {
    const currentPath = window.location.pathname;
    const cleanPath = currentPath === "/index.html" ? "/" : currentPath.replace(/\/(publication|software|blog)(?:\/index)?\.html$/, "/$1/");
    if (currentPath !== cleanPath) {
      window.history.replaceState(window.history.state, "", `${cleanPath}${window.location.search}${window.location.hash}`);
    }
    const update = () => setHash(window.location.hash.slice(1));
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, [pathname]);
  const currentPage = pathname.replace(/^\//, "").replace(/(?:\/index)?\.html$/, "").replace(/\/$/, "") || "home";
  const page = currentPage === "index" ? "home" : currentPage;

  return (
    <nav className="site-nav" aria-label="Main navigation">
      {links.map((link) => {
        const active = page === link.page && (link.section ? hash === link.section : link.page !== "home" || !links.some((item) => item.section === hash));
        return <a key={link.label} href={link.href} className={active ? "is-active" : undefined} aria-current={active ? (link.section ? "location" : "page") : undefined}>{link.label}</a>;
      })}
    </nav>
  );
}
