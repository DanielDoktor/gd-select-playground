import { Select, defaultOptions } from '../components/Select'
import type { SelectSize, SelectStatus, SelectState, SelectLabel } from '../tokens/tokens'

const SIZES: SelectSize[] = ['Large', 'Medium']
const STATUSES: SelectStatus[] = ['Default', 'Error', 'Warning']
const STATES: SelectState[] = ['Enabled', 'Hover', 'Active', 'Disabled']
const LABEL_POSITIONS: SelectLabel[] = ['Top', 'Left', 'None']

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[18px] font-semibold text-[#303442] mb-6 pb-3 border-b border-[#e8eef3]">
      {children}
    </h2>
  )
}

function MatrixLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#94a1ad] mb-3">
      {children}
    </span>
  )
}

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <MatrixLabel>{label}</MatrixLabel>
      <div className="bg-white border border-[#e8eef3] rounded-[6px] p-6 flex items-start justify-center min-h-[80px]">
        {children}
      </div>
    </div>
  )
}

export default function MatrixPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-[22px] font-semibold text-[#303442]">Variant matrix</h1>
        <p className="text-[14px] text-[#6d7680] mt-1">
          Every combination of size, status, state, and label position — mirroring the Figma component set.
        </p>
      </div>

      {/* ── States × Statuses (fixed-width, label=Left, Large) ────────────────── */}
      <section className="mb-16">
        <SectionTitle>States × Statuses — Large, Label Left, Fixed width</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left text-[10px] font-semibold uppercase tracking-wider text-[#94a1ad] pb-3 pr-6 w-28">
                  Status \ State
                </th>
                {STATES.map((s) => (
                  <th
                    key={s}
                    className="text-left text-[10px] font-semibold uppercase tracking-wider text-[#94a1ad] pb-3 pr-6"
                  >
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STATUSES.map((status) => (
                <tr key={status}>
                  <td className="text-[12px] font-medium text-[#303442] pr-6 py-3 align-top pt-5">
                    {status}
                  </td>
                  {STATES.map((state) => (
                    <td key={state} className="pr-6 py-3 align-top">
                      <div className="bg-white border border-[#e8eef3] rounded-[6px] p-4 flex items-start justify-center min-h-[70px]">
                        <Select
                          size="Large"
                          labelPosition="Left"
                          status={status}
                          forceState={state}
                          disabled={state === 'Disabled'}
                          value="last_7_days"
                          options={defaultOptions}
                          errorText="Error: Please select"
                          warningText="Warning: Review this"
                          width="Fixed"
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Placeholder rows ─────────────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionTitle>Placeholder — Large, Label Left</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left text-[10px] font-semibold uppercase tracking-wider text-[#94a1ad] pb-3 pr-6 w-28">
                  Status
                </th>
                {STATES.filter((s) => s !== 'Active').map((s) => (
                  <th
                    key={s}
                    className="text-left text-[10px] font-semibold uppercase tracking-wider text-[#94a1ad] pb-3 pr-6"
                  >
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(['Default', 'Error', 'Warning'] as SelectStatus[]).map((status) => (
                <tr key={status}>
                  <td className="text-[12px] font-medium text-[#303442] pr-6 py-3 align-top pt-5">
                    {status}
                  </td>
                  {STATES.filter((s) => s !== 'Active').map((state) => (
                    <td key={state} className="pr-6 py-3 align-top">
                      <div className="bg-white border border-[#e8eef3] rounded-[6px] p-4 flex items-start justify-center min-h-[70px]">
                        <Select
                          size="Large"
                          labelPosition="Left"
                          status={status}
                          forceState={state}
                          disabled={state === 'Disabled'}
                          isPlaceholder
                          options={defaultOptions}
                          errorText="Error: Please select"
                          warningText="Warning: Review this"
                          width="Fixed"
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Sizes ────────────────────────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionTitle>Sizes</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {SIZES.map((size) =>
            STATES.map((state) => (
              <Cell key={`${size}-${state}`} label={`${size} / ${state}`}>
                <Select
                  size={size}
                  forceState={state}
                  disabled={state === 'Disabled'}
                  value="last_7_days"
                  options={defaultOptions}
                  width="Fixed"
                />
              </Cell>
            ))
          )}
        </div>
      </section>

      {/* ── Label positions ───────────────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionTitle>Label positions</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LABEL_POSITIONS.map((pos) => (
            <Cell key={pos} label={`Label: ${pos}`}>
              <Select
                labelPosition={pos}
                value="last_7_days"
                options={defaultOptions}
                width="Fixed"
              />
            </Cell>
          ))}
        </div>
      </section>

      {/* ── Medium size, all statuses ─────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionTitle>Medium — All statuses</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {STATUSES.map((status) => (
            <Cell key={status} label={`Status: ${status}`}>
              <Select
                size="Medium"
                status={status}
                value="last_7_days"
                options={defaultOptions}
                errorText="Error: Explanation"
                warningText="Warning: Explanation"
                width="Fixed"
              />
            </Cell>
          ))}
        </div>
      </section>

      {/* ── Label Top with error/warning ─────────────────────────────────────── */}
      <section className="mb-16">
        <SectionTitle>Label Top — Error & Warning</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Cell label="Label Top / Error">
            <Select
              labelPosition="Top"
              status="Error"
              errorText="Error: Explanation"
              value="last_7_days"
              options={defaultOptions}
              width="Fixed"
            />
          </Cell>
          <Cell label="Label Top / Warning">
            <Select
              labelPosition="Top"
              status="Warning"
              warningText="Warning: Explanation"
              value="last_7_days"
              options={defaultOptions}
              width="Fixed"
            />
          </Cell>
          <Cell label="Label Top / Error / Placeholder">
            <Select
              labelPosition="Top"
              status="Error"
              errorText="Error: Required field"
              isPlaceholder
              options={defaultOptions}
              width="Fixed"
            />
          </Cell>
          <Cell label="Label Top / Warning / Placeholder">
            <Select
              labelPosition="Top"
              status="Warning"
              warningText="Warning: Review this"
              isPlaceholder
              options={defaultOptions}
              width="Fixed"
            />
          </Cell>
        </div>
      </section>

      {/* ── Leading icon ─────────────────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionTitle>With leading icon</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATES.map((state) => (
            <Cell key={state} label={state}>
              <Select
                hasLeadingIcon
                forceState={state}
                disabled={state === 'Disabled'}
                value="last_7_days"
                options={defaultOptions}
                width="Fixed"
              />
            </Cell>
          ))}
        </div>
      </section>

      {/* ── Hug width ─────────────────────────────────────────────────────────── */}
      <section className="mb-16">
        <SectionTitle>Width: Hug</SectionTitle>
        <div className="flex flex-wrap gap-6">
          {STATES.map((state) => (
            <Cell key={state} label={state}>
              <Select
                width="Hug"
                forceState={state}
                disabled={state === 'Disabled'}
                value="last_7_days"
                options={defaultOptions}
              />
            </Cell>
          ))}
        </div>
      </section>
    </div>
  )
}
