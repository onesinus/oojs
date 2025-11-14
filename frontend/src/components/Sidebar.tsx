"use client";

import { useState } from "react";
import Link from "next/link";

const menu = {
  author: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "My Submissions", href: "/submissions" },
    { label: "Submit New", href: "/submissions/new" },
  ],
  reviewer: [
    { label: "Assigned Reviews", href: "/reviews" },
  ],
  editor: [
    { label: "Editorial Queue", href: "/editorial" },
    { label: "Manage Users", href: "/users" },
    { label: "Journal Settings", href: "/settings" },
  ],
};

export default function Sidebar() {
  // later you can pull from JWT/session
  const [role, setRole] = useState<"author" | "reviewer" | "editor">("author");

  const items = menu[role];

  return (
    <aside className="w-64 bg-white border-r shadow-sm flex flex-col">
      <div className="p-4 font-bold text-xl tracking-tight">
        Journal System
      </div>

      <div className="px-4 pb-2 text-xs text-gray-500 uppercase tracking-wide">
        Current Role: {role}
      </div>

      <nav className="flex-1 px-2 space-y-1">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t bg-gray-50">
        <select
          className="border rounded-md w-full p-2"
          onChange={(e) => setRole(e.target.value as any)}
        >
          <option value="author">Author</option>
          <option value="reviewer">Reviewer</option>
          <option value="editor">Editor</option>
        </select>
      </div>
    </aside>
  );
}
