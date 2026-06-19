import React, { useState, useRef, useEffect, forwardRef } from 'react';
import { ChevronDown, AlertCircle, AlertTriangle } from 'lucide-react';
import type { SelectSize, SelectStatus, SelectState, SelectLabel, SelectWidth } from '../../tokens/tokens';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** Label text shown above or to the left of the field */
  label?: string;
  /** Label position */
  labelPosition?: SelectLabel;
  /** Size of the select field */
  size?: SelectSize;
  /** Visual width behaviour */
  width?: SelectWidth;
  /** Validation / semantic status */
  status?: SelectStatus;
  /** Interaction state (uncontrolled simulation) */
  forceState?: SelectState;
  /** Whether the trigger shows placeholder text */
  isPlaceholder?: boolean;
  /** Placeholder text when no option is selected */
  placeholder?: string;
  /** Currently selected option value */
  value?: string;
  /** List of selectable options */
  options?: SelectOption[];
  /** Helper / hint text below the field */
  helperText?: string;
  /** Error message (shown when status=Error) */
  errorText?: string;
  /** Warning message (shown when status=Warning) */
  warningText?: string;
  /** Show a leading icon slot */
  hasLeadingIcon?: boolean;
  /** Custom leading icon */
  leadingIcon?: React.ReactNode;
  /** Show tooltip on label */
  hasTooltip?: boolean;
  /** Preview text shown on the right of the value */
  previewText?: string;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Additional class names for root element */
  className?: string;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface InputLabelProps {
  text: string;
  hasTooltip?: boolean;
  size: SelectSize;
  position: SelectLabel;
}

function InputLabel({ text, hasTooltip, size, position }: InputLabelProps) {
  const heightClass = size === 'Large' ? 'h-[32px]' : 'h-[27px]';
  const isTopLabel = position === 'Top';

  return (
    <div
      className={`flex items-center gap-[5px] shrink-0 ${isTopLabel ? 'mb-0' : heightClass}`}
      data-name="inputLabel"
    >
      <span
        className="text-[14px] leading-[21px] text-[#6d7680] whitespace-nowrap font-normal"
        style={{ fontFamily: "'Avenir', system-ui, sans-serif" }}
      >
        {text}
      </span>
      {hasTooltip && (
        <span
          className="inline-flex items-center justify-center w-[12px] h-[12px] text-[10px] text-[#94a1ad] border border-[#94a1ad] rounded-full cursor-help"
          title="Additional information"
          aria-label="Help tooltip"
        >
          ?
        </span>
      )}
    </div>
  );
}

interface SelectDropdownProps {
  options: SelectOption[];
  onSelect: (value: string) => void;
  currentValue?: string;
}

function SelectDropdown({ options, onSelect, currentValue }: SelectDropdownProps) {
  return (
    <ul
      role="listbox"
      className="absolute top-full left-0 right-0 mt-[2px] bg-[#fcfcfd] border border-[#ccd8e2] rounded-[3px] shadow-[0_4px_12px_rgba(48,52,66,0.12)] z-50 py-[4px] max-h-[200px] overflow-y-auto"
    >
      {options.map((opt) => (
        <li
          key={opt.value}
          role="option"
          aria-selected={currentValue === opt.value}
          aria-disabled={opt.disabled}
          onClick={() => !opt.disabled && onSelect(opt.value)}
          className={[
            'px-[10px] py-[6px] text-[14px] leading-[21px] cursor-pointer select-none',
            opt.disabled
              ? 'text-[#b0beca] cursor-not-allowed'
              : 'text-[#464e56] hover:bg-[#f5f8fa] active:bg-[#e8eef3]',
            currentValue === opt.value ? 'bg-[#e8eef3] font-medium' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ fontFamily: "'Avenir', system-ui, sans-serif" }}
        >
          {opt.label}
        </li>
      ))}
    </ul>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export const Select = forwardRef<HTMLDivElement, SelectProps>(function Select(
  {
    label = 'Label',
    labelPosition = 'Left',
    size = 'Large',
    width = 'Fixed',
    status = 'Default',
    forceState,
    isPlaceholder = false,
    placeholder = 'Select…',
    value: controlledValue,
    options = defaultOptions,
    helperText,
    errorText = 'Error: Please select a valid option',
    warningText = 'Warning: Review your selection',
    hasLeadingIcon = false,
    leadingIcon,
    hasTooltip = false,
    previewText,
    disabled = false,
    onChange,
    className,
  },
  ref
) {
  const [internalValue, setInternalValue] = useState<string | undefined>(
    isPlaceholder ? undefined : (controlledValue ?? options[0]?.value)
  );
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync controlled value
  useEffect(() => {
    if (controlledValue !== undefined) setInternalValue(controlledValue);
  }, [controlledValue]);

  // Close on outside click
  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const resolvedState: SelectState = (() => {
    if (forceState) return forceState;
    if (disabled) return 'Disabled';
    if (isActive || isOpen) return 'Active';
    if (isHovered) return 'Hover';
    return 'Enabled';
  })();

  const selectedLabel =
    internalValue ? (options.find((o) => o.value === internalValue)?.label ?? internalValue) : undefined;

  const displayText = isPlaceholder || !selectedLabel ? placeholder : selectedLabel;
  const isShowingPlaceholder = isPlaceholder || !selectedLabel;

  function handleSelect(v: string) {
    setInternalValue(v);
    setIsOpen(false);
    onChange?.(v);
  }

  // ── Border colour per state/status ──────────────────────────────────────────
  const borderColor = (() => {
    if (status === 'Error') return '#e54d42';
    if (status === 'Warning') return '#f0820f';
    if (resolvedState === 'Hover') return '#b0beca';
    if (resolvedState === 'Active') return '#94a1ad';
    if (resolvedState === 'Disabled') return '#dce5ed';
    return '#ccd8e2'; // Default / Enabled
  })();

  // ── Background colour ────────────────────────────────────────────────────────
  const bgColor = (() => {
    if (resolvedState === 'Disabled') return '#f5f8fa';
    return '#fcfcfd';
  })();

  // ── Text colour ──────────────────────────────────────────────────────────────
  const textColor = (() => {
    if (resolvedState === 'Disabled') return '#b0beca';
    if (isShowingPlaceholder) return '#6d7680';
    return '#464e56';
  })();

  const heightClass = size === 'Large' ? 'h-[32px]' : 'h-[27px]';
  const paddingY = size === 'Large' ? 'py-[6.5px]' : 'py-[4px]';
  const widthClass = width === 'Fixed' ? 'w-[240px]' : 'w-max min-w-[80px]';
  const fieldWidthClass = width === 'Fixed' ? 'w-full' : 'w-full';

  const isTopLabel = labelPosition === 'Top';
  const isLeftLabel = labelPosition === 'Left';

  const showHelperText = helperText && status === 'Default';
  const showErrorText = status === 'Error';
  const showWarningText = status === 'Warning';

  // ── Root layout ──────────────────────────────────────────────────────────────
  const rootClass = [
    'relative inline-flex',
    isTopLabel ? 'flex-col items-start gap-0' : 'flex-row items-start gap-[20px]',
    width === 'Fixed' ? widthClass : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={ref} className={rootClass} data-node-id="7829:41796" data-size={size} data-status={status} data-state={resolvedState}>
      {/* Label */}
      {labelPosition !== 'None' && (
        <InputLabel
          text={label}
          hasTooltip={hasTooltip}
          size={size}
          position={labelPosition}
        />
      )}

      {/* Field column */}
      <div
        className={`flex flex-col gap-[5px] items-start ${isLeftLabel ? 'flex-1' : 'w-full'}`}
        data-name="selectField"
        ref={dropdownRef}
      >
        {/* Trigger */}
        <div
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-disabled={resolvedState === 'Disabled'}
          tabIndex={resolvedState === 'Disabled' ? -1 : 0}
          className={[
            'relative flex items-center gap-[5px] px-[10px] rounded-[3px] border border-solid overflow-hidden cursor-pointer w-full',
            heightClass,
            paddingY,
            fieldWidthClass,
            resolvedState === 'Disabled' ? 'cursor-not-allowed' : 'cursor-pointer',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{
            borderColor,
            backgroundColor: bgColor,
            boxShadow: '0px 1px 1px 0px rgba(48,52,66,0.05)',
            outline: resolvedState === 'Active' ? '2px solid rgba(148,161,173,0.3)' : 'none',
            outlineOffset: '1px',
          }}
          onClick={() => !disabled && forceState !== 'Disabled' && setIsOpen((o) => !o)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseDown={() => setIsActive(true)}
          onMouseUp={() => setIsActive(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              !disabled && setIsOpen((o) => !o);
            }
            if (e.key === 'Escape') setIsOpen(false);
          }}
          data-name="selectBase"
        >
          {/* Leading icon */}
          {hasLeadingIcon && (
            <span className="shrink-0 w-[18px] h-[18px] flex items-center justify-center" data-name="leadingIcon">
              {leadingIcon ?? (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="14" height="14" rx="2" fill={resolvedState === 'Disabled' ? '#dce5ed' : '#94a1ad'} />
                  <path d="M6 9l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          )}

          {/* Value / Placeholder */}
          <span
            className="flex-1 min-w-0 text-[14px] leading-[normal] truncate"
            style={{ color: textColor, fontFamily: "'Avenir', system-ui, sans-serif" }}
          >
            {displayText}
          </span>

          {/* Preview text */}
          {previewText && !isShowingPlaceholder && (
            <span
              className="shrink-0 text-[12px] leading-[14px] text-[#94a1ad] text-right whitespace-nowrap"
              style={{ fontFamily: "'Avenir', system-ui, sans-serif" }}
            >
              {previewText}
            </span>
          )}

          {/* Dropdown chevron */}
          <span
            className="shrink-0 flex items-center justify-center w-[14px] h-[14px]"
            style={{ color: resolvedState === 'Disabled' ? '#b0beca' : '#6d7680' }}
            data-name="dropdownIcon"
            aria-hidden="true"
          >
            <ChevronDown
              size={14}
              style={{
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 150ms ease',
              }}
            />
          </span>
        </div>

        {/* Dropdown options */}
        {isOpen && (
          <SelectDropdown
            options={options}
            onSelect={handleSelect}
            currentValue={internalValue}
          />
        )}

        {/* Helper / Error / Warning text */}
        {showHelperText && (
          <p
            className="text-[12px] leading-[17px] text-[#6d7680] w-full"
            style={{ fontFamily: "'Avenir', system-ui, sans-serif" }}
            data-name="helperText"
          >
            {helperText}
          </p>
        )}
        {showErrorText && (
          <p
            className="flex items-start gap-[4px] text-[12px] leading-[17px] text-[#e54d42] w-full"
            style={{ fontFamily: "'Avenir', system-ui, sans-serif" }}
            role="alert"
            data-name="errorText"
          >
            <AlertCircle size={12} className="mt-[2px] shrink-0" aria-hidden="true" />
            {errorText}
          </p>
        )}
        {showWarningText && (
          <p
            className="flex items-start gap-[4px] text-[12px] leading-[17px] text-[#f0820f] w-full"
            style={{ fontFamily: "'Avenir', system-ui, sans-serif" }}
            role="alert"
            data-name="warningText"
          >
            <AlertTriangle size={12} className="mt-[2px] shrink-0" aria-hidden="true" />
            {warningText}
          </p>
        )}
      </div>
    </div>
  );
});

Select.displayName = 'Select';

// ─── Default sample data ──────────────────────────────────────────────────────

export const defaultOptions: SelectOption[] = [
  { value: 'last_7_days', label: 'Last 7 days' },
  { value: 'last_30_days', label: 'Last 30 days' },
  { value: 'last_90_days', label: 'Last 90 days' },
  { value: 'this_year', label: 'This year' },
  { value: 'last_year', label: 'Last year' },
  { value: 'custom', label: 'Custom range' },
  { value: 'all_time', label: 'All time', disabled: true },
];

export default Select;
