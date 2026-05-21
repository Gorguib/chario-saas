"use client";
// ============================================
// CHARIO SAAS - Marketplace Filters
// ============================================

import { useState } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "Design",
  "Développement",
  "Marketing",
  "Business",
  "Formation",
  "E-books",
  "Templates",
  "Musique",
  "Vidéo",
  "Photographie",
];

const FILE_TYPES = [
  { value: "PDF",   label: "PDF"      },
  { value: "ZIP",   label: "ZIP"      },
  { value: "MP4",   label: "Vidéo"    },
  { value: "MP3",   label: "Audio"    },
  { value: "DOCX",  label: "Document" },
  { value: "IMAGE", label: "Image"    },
];

const PRICE_RANGES = [
  { label: "Gratuit",          min: 0,    max: 0     },
  { label: "Moins de 5 000 XOF", min: 1, max: 5000  },
  { label: "5 000 – 15 000 XOF", min: 5000, max: 15000 },
  { label: "15 000 – 50 000 XOF", min: 15000, max: 50000 },
  { label: "Plus de 50 000 XOF", min: 50000, max: 9999999 },
];

interface FiltersProps {
  filters: {
    category?: string;
    type?:     string;
    minPrice?: number;
    maxPrice?: number;
    isFree?:   boolean;
  };
  onChange: (filters: Record<string, unknown>) => void;
  onReset:  () => void;
}

export default function MarketplaceFilters({ filters, onChange, onReset }: FiltersProps) {
  const [isOpen,          setIsOpen]          = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>("category");

  const activeCount = [
    filters.category,
    filters.type,
    filters.minPrice !== undefined,
    filters.isFree,
  ].filter(Boolean).length;

  const Section = ({
    title,
    id,
    children,
  }: {
    title:    string;
    id:       string;
    children: React.ReactNode;
  }) => (
    <div className="border-b border-blue-50 pb-4 mb-4 last:border-0 last:pb-0 last:mb-0">
      <button
        className="flex items-center justify-between w-full mb-3"
        onClick={() => setExpandedSection(expandedSection === id ? null : id)}
      >
        <span className="font-display font-700 text-slate-800 text-sm">{title}</span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-slate-400 transition-transform",
            expandedSection === id && "rotate-180"
          )}
        />
      </button>
      {expandedSection === id && children}
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="lg:hidden flex items-center gap-2 btn-secondary text-sm mb-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <SlidersHorizontal className="w-4 h-4" />
        Filtres
        {activeCount > 0 && (
          <span className="w-5 h-5 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">
            {activeCount}
          </span>
        )}
      </button>

      {/* Filters Panel */}
      <aside
        className={cn(
          "bg-white border border-blue-100 rounded-2xl p-5 lg:block",
          "lg:sticky lg:top-24",
          isOpen ? "block" : "hidden"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-blue-600" />
            <span className="font-display font-700 text-slate-900">Filtres</span>
            {activeCount > 0 && (
              <span className="badge badge-blue text-[10px]">{activeCount}</span>
            )}
          </div>
          {activeCount > 0 && (
            <button
              onClick={onReset}
              className="text-xs text-blue-600 hover:text-blue-800 font-600 flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              Réinitialiser
            </button>
          )}
        </div>

        {/* Category */}
        <Section title="Catégorie" id="category">
          <div className="space-y-1.5">
            {CATEGORIES.map((cat) => (
              <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={filters.category === cat}
                  onChange={() => onChange({ ...filters, category: filters.category === cat ? undefined : cat })}
                  className="w-3.5 h-3.5 accent-blue-600"
                />
                <span
                  className={cn(
                    "text-sm transition-colors",
                    filters.category === cat ? "text-blue-700 font-600" : "text-slate-600 group-hover:text-blue-600"
                  )}
                >
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </Section>

        {/* File Type */}
        <Section title="Type de fichier" id="type">
          <div className="flex flex-wrap gap-2">
            {FILE_TYPES.map((t) => (
              <button
                key={t.value}
                onClick={() => onChange({ ...filters, type: filters.type === t.value ? undefined : t.value })}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-xs font-600 border transition-all",
                  filters.type === t.value
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-slate-600 border-blue-100 hover:border-blue-300"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Section>

        {/* Price */}
        <Section title="Prix" id="price">
          <div className="space-y-1.5">
            {PRICE_RANGES.map((range) => (
              <label key={range.label} className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="radio"
                  name="price"
                  checked={
                    range.min === 0 && range.max === 0
                      ? !!filters.isFree
                      : filters.minPrice === range.min && filters.maxPrice === range.max
                  }
                  onChange={() => {
                    if (range.min === 0 && range.max === 0) {
                      onChange({ ...filters, isFree: true, minPrice: undefined, maxPrice: undefined });
                    } else {
                      onChange({ ...filters, isFree: undefined, minPrice: range.min, maxPrice: range.max });
                    }
                  }}
                  className="w-3.5 h-3.5 accent-blue-600"
                />
                <span className="text-sm text-slate-600 group-hover:text-blue-600 transition-colors">
                  {range.label}
                </span>
              </label>
            ))}
          </div>
        </Section>
      </aside>
    </>
  );
}
