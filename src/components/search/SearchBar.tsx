"use client";

import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface SearchBarProps {
  initialValue?: string;
  placeholder?: string;
  autoFocus?: boolean;
  onSubmitted?: () => void;
  className?: string;
}

export function SearchBar({
  initialValue = "",
  placeholder = "Search mods, stadium packs, tools, tutorials...",
  autoFocus = false,
  onSubmitted,
  className = "",
}: SearchBarProps) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
    onSubmitted?.();
  };

  return (
    <form onSubmit={handleSubmit} role="search" className={`relative ${className}`}>
      <label htmlFor="site-search-bar" className="sr-only">
        Search PES Unity mods and tutorials
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8E95B0]"
      />
      <input
        id="site-search-bar"
        type="search"
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#10101A] pr-24 pl-10 text-sm text-[#F8FAFC] placeholder-[#8E95B0] transition-colors focus:border-[#7047FF] focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => setValue("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-20 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#8E95B0] hover:text-[#F8FAFC]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
      <button
        type="submit"
        className="absolute top-1/2 right-1.5 h-8 -translate-y-1/2 cursor-pointer rounded-lg bg-[#7047FF] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#5B33E6]"
      >
        Search
      </button>
    </form>
  );
}
