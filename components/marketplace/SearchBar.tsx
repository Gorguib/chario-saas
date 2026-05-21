"use client";
// ============================================
// CHARIO SAAS - Marketplace SearchBar
// ============================================

import { useState, useRef, useEffect } from "react";
import { Search, X, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const TRENDING_SEARCHES = [
  "Template Figma",
  "Formation React",
  "E-book business",
  "Pack Lightroom",
  "Cours Python",
  "Template CV",
];

interface SearchBarProps {
  value:    string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Rechercher des produits, formations, templates…",
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef   = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      {/* Input */}
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-3 bg-white border-2 rounded-2xl transition-all duration-200",
          isFocused
            ? "border-blue-500 shadow-[0_0_0_4px_rgba(59,130,246,0.12)]"
            : "border-blue-100 hover:border-blue-200"
        )}
      >
        <Search
          className={cn(
            "w-5 h-5 flex-shrink-0 transition-colors",
            isFocused ? "text-blue-600" : "text-slate-400"
          )}
        />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          className="flex-1 text-slate-800 placeholder-slate-400 bg-transparent outline-none text-sm font-medium"
        />
        {value && (
          <button
            onClick={() => {
              onChange("");
              inputRef.current?.focus();
            }}
            className="w-5 h-5 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center flex-shrink-0 transition-colors"
          >
            <X className="w-3 h-3 text-slate-600" />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {isFocused && !value && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-blue-100 rounded-2xl shadow-glass overflow-hidden z-50">
          <div className="px-4 py-3 border-b border-blue-50">
            <div className="flex items-center gap-2 text-xs font-700 text-slate-400 uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
              Recherches populaires
            </div>
          </div>
          <div className="p-2">
            {TRENDING_SEARCHES.map((term) => (
              <button
                key={term}
                onClick={() => {
                  onChange(term);
                  setIsFocused(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 rounded-xl transition-colors text-left"
              >
                <Search className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
