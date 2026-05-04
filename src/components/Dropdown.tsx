import { useEffect, useMemo, useRef, useState } from "react";

type DropdownOption = string | { value: string; label: string; icon?: string };

type DropdownProps = {
  options: DropdownOption[];
  defaultValue: string;
  ariaLabel?: string;
  className?: string;
  onChange?: (value: string) => void;
};

export function Dropdown({
  options,
  defaultValue,
  ariaLabel = "Select option",
  className = "",
  onChange,
}: DropdownProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(defaultValue);

  const normalizedOptions = useMemo(
    () =>
      options.map((option) =>
        typeof option === "string" ? { value: option, label: option } : option,
      ),
    [options],
  );

  const selectedOption = normalizedOptions.find((option) => option.value === selectedValue) ?? normalizedOptions[0];

  useEffect(() => {
    setSelectedValue(defaultValue);
  }, [defaultValue]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (value: string) => {
    setSelectedValue(value);
    setIsOpen(false);
    onChange?.(value);
  };

  return (
    <div ref={containerRef} className={`relative text-sm ${className}`.trim()}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        onClick={() => setIsOpen((previous) => !previous)}
        className="flex items-center gap-2 rounded-full bg-black/10 px-4 py-2 text-white md:h-[40px] "
      >
        {selectedOption?.icon ? (
          <img src={selectedOption.icon} alt="" aria-hidden="true" className="h-4 w-4 md:h-[20px] md:w-[20px] rounded-full object-cover" />
        ) : null}
        <span className="items-center">{selectedOption?.label ?? ""}</span>
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {isOpen ? (
        <ul
          role="listbox"
          aria-label={ariaLabel}
          className="absolute right-0 top-9 z-30 mt-2 min-w-full overflow-hidden rounded-xl border border-white/20 bg-[#2b0b66] py-1 shadow-lg shadow-black/30"
        >
          {normalizedOptions.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                role="option"
                aria-selected={option.value === selectedValue}
                onClick={() => handleSelect(option.value)}
                className="flex w-full justify-start items-center gap-2 px-3 py-2 text-left text-xs text-white hover:bg-white/10"
              >
                {option.icon ? (
                  <img src={option.icon} alt="" aria-hidden="true" className="h-4 w-4 rounded-full object-cover" />
                ) : null}
                <span>{option.label}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
