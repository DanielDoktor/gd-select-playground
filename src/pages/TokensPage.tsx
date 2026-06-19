import { tokens } from '../tokens/tokens'

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-10 h-10 rounded-[3px] border border-black/10 shrink-0"
        style={{ backgroundColor: value }}
      />
      <div>
        <p className="text-[12px] font-medium text-[#303442]">{name}</p>
        <p className="text-[11px] font-mono text-[#94a1ad]">{value}</p>
      </div>
    </div>
  )
}

function TokenRow({ name, value }: { name: string; value: string | number }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-[#f5f8fa]">
      <code className="text-[12px] text-[#464e56] font-mono">{name}</code>
      <span className="text-[12px] text-[#6d7680] font-mono">{value}</span>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-[6px] border border-[#e8eef3] p-6">
      <h2 className="text-[15px] font-semibold text-[#303442] mb-5">{title}</h2>
      {children}
    </div>
  )
}

export default function TokensPage() {
  const comp = tokens.colors.complementary

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-[22px] font-semibold text-[#303442]">Design tokens</h1>
        <p className="text-[14px] text-[#6d7680] mt-1">
          Extracted from the GD Component Library — complementary palette, semantic colours, spacing, and shadows.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Complementary palette */}
        <Section title="Complementary palette">
          <div className="flex flex-col gap-4">
            {(Object.entries(comp) as [string, string][]).map(([step, hex]) => (
              <Swatch key={step} name={`complementary-${step}`} value={hex} />
            ))}
          </div>
        </Section>

        {/* Semantic */}
        <div className="flex flex-col gap-6">
          <Section title="Semantic — Error">
            <div className="flex flex-col gap-4">
              <Swatch name="error-base" value={tokens.colors.error.base} />
              <Swatch name="error-light" value={tokens.colors.error.light} />
            </div>
          </Section>

          <Section title="Semantic — Warning">
            <div className="flex flex-col gap-4">
              <Swatch name="warning-base" value={tokens.colors.warning.base} />
              <Swatch name="warning-light" value={tokens.colors.warning.light} />
            </div>
          </Section>

          {/* Spacing & sizing */}
          <Section title="Spacing &amp; sizing">
            <TokenRow name="--spacing-5px" value="5px" />
            <TokenRow name="--gd-button-M (Large height)" value="32px" />
            <TokenRow name="--gd-button-S (Medium height)" value="27px" />
            <TokenRow name="--input/width-7 (Fixed width)" value="240px" />
          </Section>

          {/* Typography */}
          <Section title="Typography">
            <TokenRow name="font-family" value="'Avenir', system-ui, sans-serif" />
            <TokenRow name="text-sm (label/value)" value="14px" />
            <TokenRow name="leading-sm" value="21px" />
            <TokenRow name="text-xs (helper/error)" value="12px" />
            <TokenRow name="leading-xs" value="17px" />
          </Section>

          {/* Shadows & radius */}
          <Section title="Border, radius &amp; shadow">
            <TokenRow name="border-radius" value="3px" />
            <TokenRow name="border-default" value="#ccd8e2 (comp-4)" />
            <TokenRow name="border-hover" value="#b0beca (comp-5)" />
            <TokenRow name="border-active" value="#94a1ad (comp-6)" />
            <TokenRow name="border-disabled" value="#dce5ed (comp-3)" />
            <TokenRow name="border-error" value="#e54d42" />
            <TokenRow name="border-warning" value="#f0820f" />
            <TokenRow name="shadow (selectbox)" value="0 1px 1px rgba(48,52,66,0.05)" />
          </Section>
        </div>
      </div>

      {/* Border state demo */}
      <div className="mt-6">
        <Section title="Border colours by state — live demo">
          <div className="flex flex-wrap gap-6 mt-2">
            {[
              { label: 'Default / Enabled', border: '#ccd8e2' },
              { label: 'Hover', border: '#b0beca' },
              { label: 'Active / Open', border: '#94a1ad' },
              { label: 'Disabled', border: '#dce5ed', bg: '#f5f8fa' },
              { label: 'Error', border: '#e54d42' },
              { label: 'Warning', border: '#f0820f' },
            ].map(({ label, border, bg }) => (
              <div key={label} className="flex flex-col gap-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#94a1ad]">{label}</span>
                <div
                  className="w-[160px] h-[32px] rounded-[3px] border flex items-center px-3"
                  style={{
                    borderColor: border,
                    backgroundColor: bg ?? '#fcfcfd',
                    boxShadow: '0px 1px 1px 0px rgba(48,52,66,0.05)',
                  }}
                >
                  <span className="text-[12px] font-mono text-[#94a1ad]">{border}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  )
}
