import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export default function CustomSelect({
  id,
  label,
  required = false,
  placeholder = 'Select an option',
  options = [],
  value,
  onChange,
}) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggle = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const currentIndex = normalizedOptions.findIndex((opt) => opt.value === value);
        setHighlightedIndex(currentIndex >= 0 ? currentIndex : 0);
      }
      return next;
    });
  };

  const handleSelect = (optValue) => {
    onChange(optValue);
    setOpen(false);
  };

  const handleButtonKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(0);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % normalizedOptions.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlightedIndex(normalizedOptions.length - 1);
      } else {
        setHighlightedIndex(
          (prev) => (prev - 1 + normalizedOptions.length) % normalizedOptions.length
        );
      }
    } else if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      const target = normalizedOptions[highlightedIndex];
      if (target) handleSelect(target.value);
    }
  };

  const SelectedIcon = selectedOption?.icon;

  return (
    <div ref={containerRef} className="relative">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-gray-700 mb-1.5 block">
          {label}
          {required && ' *'}
        </label>
      )}

      {/* Hidden input keeps native HTML5 required validation working */}
      {required && (
        <input
          type="text"
          tabIndex={-1}
          required
          value={value}
          onChange={() => {}}
          aria-hidden="true"
          className="pointer-events-none opacity-0 absolute inset-x-0 bottom-0 h-px w-full"
        />
      )}

      <button
        id={id}
        type="button"
        onClick={handleToggle}
        onKeyDown={handleButtonKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-full border text-sm bg-white transition-all outline-none cursor-pointer ${
          open
            ? 'border-[#386CFE] ring-2 ring-[#386CFE]/20 shadow-[0_6px_18px_-6px_rgba(56,108,254,0.28)]'
            : 'border-gray-200 hover:border-[#386CFE]/50 hover:shadow-[0_4px_14px_-6px_rgba(56,108,254,0.18)]'
        }`}
      >
        <span className="flex items-center gap-2.5 min-w-0 truncate">
          {SelectedIcon && (
            <span className="w-6 h-6 rounded-full bg-[#eff4ff] text-[#386CFE] inline-flex items-center justify-center shrink-0">
              <SelectedIcon className="w-3.5 h-3.5" strokeWidth={2} />
            </span>
          )}
          <span className={selectedOption ? 'text-gray-900 font-medium truncate' : 'text-gray-400 truncate'}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#386CFE]' : 'text-gray-400'
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="dropdown-enter absolute left-0 right-0 z-50 mt-2 bg-white rounded-2xl border border-blue-100 shadow-[0_20px_50px_-10px_rgba(16,43,120,0.22)] p-2 max-h-72 overflow-y-auto space-y-1"
        >
          {normalizedOptions.map((opt, index) => {
            const Icon = opt.icon;
            const isSelected = opt.value === value;
            const isHighlighted = index === highlightedIndex;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(index)}
                onClick={() => handleSelect(opt.value)}
                className={`relative flex items-center justify-between gap-3 pl-3.5 pr-3.5 py-2.5 rounded-xl cursor-pointer transition-all duration-150 overflow-hidden ${
                  isSelected
                    ? 'bg-[#eff4ff] text-[#102B78]'
                    : isHighlighted
                      ? 'bg-[#f4f7fd] text-gray-900'
                      : 'text-gray-700 hover:bg-[#f4f7fd]'
                }`}
              >
                {/* Left accent bar */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full bg-[#386CFE] transition-all duration-150 ${
                    isSelected ? 'opacity-100 scale-y-100' : isHighlighted ? 'opacity-60 scale-y-75' : 'opacity-0 scale-y-50'
                  }`}
                />

                <span className="flex items-center gap-3 min-w-0">
                  {Icon && (
                    <span
                      className={`w-8 h-8 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#386CFE] text-white shadow-sm shadow-[#386CFE]/30'
                          : isHighlighted
                            ? 'bg-[#e6eeff] text-[#386CFE]'
                            : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.85} />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span
                      className={`block text-sm leading-tight truncate ${
                        isSelected ? 'font-semibold text-[#102B78]' : 'font-medium'
                      }`}
                    >
                      {opt.label}
                    </span>
                    {opt.description && (
                      <span className="block text-xs text-gray-500 mt-0.5 leading-snug">
                        {opt.description}
                      </span>
                    )}
                  </span>
                </span>

                {isSelected && (
                  <span className="w-5 h-5 rounded-full bg-[#386CFE] text-white inline-flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
