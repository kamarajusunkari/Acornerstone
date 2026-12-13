'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  description?: string;
  group?: string;
}

interface CustomDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: DropdownOption[];
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  triggerClassName?: string;
}

export default function CustomDropdown({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  ariaLabel,
  className = '',
  triggerClassName = '',
}: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const hasGroups = options.some((o) => Boolean(o.group));
  const groupNames = hasGroups
    ? Array.from(new Set(options.map((o) => o.group || 'Options')))
    : [];

  const renderOption = (opt: DropdownOption) => {
    const isSelected = opt.value === value;
    return (
      <button
        key={opt.value}
        type="button"
        role="option"
        aria-selected={isSelected}
        onClick={() => {
          onChange(opt.value);
          setOpen(false);
        }}
        className={`w-full text-left px-3.5 py-2.5 rounded-[8px] flex items-center justify-between gap-2.5 transition-colors ${
          isSelected
            ? 'bg-gradient-to-r from-[#FAF6EC] to-[#F3E4BC] text-[#171717] font-semibold'
            : 'text-[#171717] hover:bg-[#F5F3EE]'
        }`}
      >
        <div className="min-w-0">
          <div className="text-xs sm:text-sm truncate">{opt.label}</div>
          {opt.description && (
            <div className="text-[11px] text-[#555555] truncate mt-0.5">{opt.description}</div>
          )}
        </div>
        {isSelected && <Check className="w-4 h-4 text-[#B84B1D] shrink-0" />}
      </button>
    );
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-[10px] border text-left transition-all ${
          open
            ? 'bg-white border-[#D4AF37] shadow-[0_4px_16px_rgba(212,175,55,0.16)]'
            : 'bg-[#F5F3EE] border-[#E2DFD7] hover:border-[#D4AF37]/70'
        } ${triggerClassName}`}
      >
        <span className="text-sm font-semibold text-[#171717] truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span
          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all ${
            open
              ? 'bg-gradient-to-r from-[#E8C962] to-[#C89F2B] text-[#171717] rotate-180'
              : 'bg-white border border-[#E2DFD7] text-[#555555]'
          }`}
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </span>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 mt-1.5 z-50 bg-white rounded-[12px] border border-[#E2DFD7] shadow-[0_16px_40px_rgba(23,23,23,0.14)] p-1.5 max-h-64 overflow-y-auto"
        >
          {hasGroups ? (
            <div className="space-y-1.5">
              {groupNames.map((grp) => (
                <div key={grp}>
                  <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B84B1D]">
                    {grp}
                  </div>
                  <div className="space-y-0.5">
                    {options.filter((o) => (o.group || 'Options') === grp).map(renderOption)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-0.5">{options.map(renderOption)}</div>
          )}
        </div>
      )}
    </div>
  );
}
