import { useState } from 'react'
import { Select, defaultOptions } from '../components/Select'
import type { SelectSize, SelectStatus, SelectState, SelectLabel, SelectWidth } from '../tokens/tokens'

type ControlRadioProps<T extends string> = {
  label: string
  value: T | undefined
  options: (T | 'auto')[]
  onChange: (v: T | undefined) => void
}

function ControlRadio<T extends string>({ label, value, options, onChange }: ControlRadioProps<T>) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94a1ad]">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => {
          const isAuto = opt === 'auto'
          const isSelected = isAuto ? value === undefined : value === opt
          return (
            <button
              key={opt}
              onClick={() => onChange(isAuto ? undefined : (opt as T))}
              className={[
                'px-3 py-1 rounded-[3px] text-[12px] border transition-colors',
                isSelected
                  ? 'bg-[#303442] text-white border-[#303442]'
                  : 'bg-white text-[#464e56] border-[#ccd8e2] hover:border-[#94a1ad]',
              ].join(' ')}
            >
              {isAuto ? '—' : opt}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ControlToggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-[13px] text-[#464e56]">{label}</span>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={[
          'relative w-9 h-5 rounded-full transition-colors',
          checked ? 'bg-[#303442]' : 'bg-[#ccd8e2]',
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform',
            checked ? 'translate-x-4' : 'translate-x-0',
          ].join(' ')}
        />
      </button>
    </div>
  )
}

function ControlText({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94a1ad]">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-1.5 text-[13px] border border-[#ccd8e2] rounded-[3px] bg-white text-[#464e56] outline-none focus:border-[#94a1ad]"
      />
    </div>
  )
}

export default function PlaygroundPage() {
  // Controls state
  const [size, setSize] = useState<SelectSize>('Large')
  const [labelPosition, setLabelPosition] = useState<SelectLabel>('Left')
  const [status, setStatus] = useState<SelectStatus>('Default')
  const [forceState, setForceState] = useState<SelectState | undefined>(undefined)
  const [width, setWidth] = useState<SelectWidth>('Fixed')
  const [isPlaceholder, setIsPlaceholder] = useState(false)
  const [hasLeadingIcon, setHasLeadingIcon] = useState(false)
  const [hasTooltip, setHasTooltip] = useState(false)
  const [helperText, setHelperText] = useState('Helper text')
  const [showHelperText, setShowHelperText] = useState(false)
  const [errorText, setErrorText] = useState('Error: Please select a valid option')
  const [warningText, setWarningText] = useState('Warning: Review your selection')
  const [label, setLabel] = useState('Label')
  const [selectedValue, setSelectedValue] = useState<string>('last_30_days')
  const [previewText, setPreviewText] = useState('')

  const disabled = forceState === 'Disabled'

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row gap-8">
      {/* Preview pane */}
      <div className="flex-1">
        <div className="mb-6">
          <h1 className="text-[22px] font-semibold text-[#303442]">Select component</h1>
          <p className="text-[14px] text-[#6d7680] mt-1">
            Interact with controls on the right to explore all variants and states.
          </p>
        </div>

        {/* Preview card */}
        <div className="bg-white rounded-[6px] border border-[#e8eef3] p-10 flex items-center justify-center min-h-[260px]">
          <Select
            key={`${size}-${labelPosition}-${status}-${width}-${isPlaceholder}-${hasLeadingIcon}`}
            size={size}
            labelPosition={labelPosition}
            status={status}
            forceState={forceState}
            width={width}
            isPlaceholder={isPlaceholder}
            hasLeadingIcon={hasLeadingIcon}
            hasTooltip={hasTooltip}
            label={label}
            helperText={showHelperText && status === 'Default' ? helperText : undefined}
            errorText={errorText}
            warningText={warningText}
            value={isPlaceholder ? undefined : selectedValue}
            options={defaultOptions}
            disabled={disabled}
            previewText={previewText || undefined}
            onChange={setSelectedValue}
          />
        </div>

        {/* Value readout */}
        <div className="mt-4 bg-[#fcfcfd] border border-[#e8eef3] rounded-[6px] px-4 py-3 flex items-center justify-between">
          <span className="text-[12px] text-[#94a1ad] font-mono">Selected value</span>
          <span className="text-[13px] text-[#303442] font-mono font-medium">
            {isPlaceholder ? '—' : (selectedValue || '—')}
          </span>
        </div>

        {/* How to use code snippet */}
        <div className="mt-6">
          <h2 className="text-[13px] font-semibold text-[#303442] mb-3">Current props</h2>
          <pre className="bg-[#303442] text-[#f5f8fa] rounded-[6px] p-4 text-[12px] leading-relaxed overflow-x-auto">
{`<Select
  size="${size}"
  labelPosition="${labelPosition}"
  status="${status}"${forceState ? `\n  forceState="${forceState}"` : ''}
  width="${width}"
  label="${label}"
  isPlaceholder={${isPlaceholder}}
  hasLeadingIcon={${hasLeadingIcon}}${hasTooltip ? '\n  hasTooltip' : ''}${showHelperText && status === 'Default' ? `\n  helperText="${helperText}"` : ''}${status === 'Error' ? `\n  errorText="${errorText}"` : ''}${status === 'Warning' ? `\n  warningText="${warningText}"` : ''}${previewText ? `\n  previewText="${previewText}"` : ''}
  value="${isPlaceholder ? '' : selectedValue}"
  options={options}
  onChange={setValue}
/>`}
          </pre>
        </div>
      </div>

      {/* Controls sidebar */}
      <aside className="w-full lg:w-[300px] shrink-0">
        <div className="bg-white rounded-[6px] border border-[#e8eef3] p-5 sticky top-[80px] flex flex-col gap-5">
          <h2 className="text-[13px] font-semibold text-[#303442]">Controls</h2>

          <div className="h-px bg-[#e8eef3]" />

          <ControlRadio<SelectSize>
            label="Size"
            value={size}
            options={['Large', 'Medium']}
            onChange={(v) => v && setSize(v)}
          />

          <ControlRadio<SelectLabel>
            label="Label position"
            value={labelPosition}
            options={['Top', 'Left', 'None']}
            onChange={(v) => v && setLabelPosition(v)}
          />

          <ControlRadio<SelectWidth>
            label="Width"
            value={width}
            options={['Fixed', 'Hug']}
            onChange={(v) => v && setWidth(v)}
          />

          <div className="h-px bg-[#e8eef3]" />

          <ControlRadio<SelectStatus>
            label="Status"
            value={status}
            options={['Default', 'Error', 'Warning']}
            onChange={(v) => v && setStatus(v)}
          />

          <ControlRadio<SelectState>
            label="Force state"
            value={forceState}
            options={['auto', 'Enabled', 'Hover', 'Active', 'Disabled']}
            onChange={setForceState}
          />

          <div className="h-px bg-[#e8eef3]" />

          <ControlToggle label="Placeholder" checked={isPlaceholder} onChange={setIsPlaceholder} />
          <ControlToggle label="Leading icon" checked={hasLeadingIcon} onChange={setHasLeadingIcon} />
          <ControlToggle label="Tooltip on label" checked={hasTooltip} onChange={setHasTooltip} />
          <ControlToggle
            label="Helper text"
            checked={showHelperText}
            onChange={setShowHelperText}
          />

          <div className="h-px bg-[#e8eef3]" />

          <ControlText label="Label text" value={label} onChange={setLabel} />

          {showHelperText && status === 'Default' && (
            <ControlText label="Helper text" value={helperText} onChange={setHelperText} />
          )}
          {status === 'Error' && (
            <ControlText label="Error text" value={errorText} onChange={setErrorText} />
          )}
          {status === 'Warning' && (
            <ControlText label="Warning text" value={warningText} onChange={setWarningText} />
          )}
          <ControlText label="Preview text (optional)" value={previewText} onChange={setPreviewText} />
        </div>
      </aside>
    </div>
  )
}
