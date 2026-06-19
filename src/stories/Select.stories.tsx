import type { Meta, StoryObj } from '@storybook/react';
import { Select, defaultOptions } from '../components/Select';

// ─── Meta ─────────────────────────────────────────────────────────────────────

const meta = {
  title: 'GD Component Library / Select',
  component: Select,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
The **Select** component is a GoodData design system form control for choosing a single option from a dropdown list.

### Variants
| Axis | Values |
|------|--------|
| **Size** | Large (32px) · Medium (27px) |
| **Label position** | Top · Left · None |
| **Status** | Default · Error · Warning |
| **State** | Enabled · Hover · Active · Disabled |
| **Width** | Fixed (240px) · Hug content |
| **Placeholder** | True · False |

### Design tokens
- Border default: \`#ccd8e2\` (complementary-4)
- Border hover: \`#b0beca\` (complementary-5)
- Border active: \`#94a1ad\` (complementary-6)
- Border error: \`#e54d42\`
- Border warning: \`#f0820f\`
- Text value: \`#464e56\` (complementary-8)
- Text placeholder / label: \`#6d7680\` (complementary-7)
- Shadow: \`0px 1px 1px 0px rgba(48,52,66,0.05)\`
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'radio',
      options: ['Large', 'Medium'],
      description: 'Field height — Large: 32px · Medium: 27px',
      table: { category: 'Appearance', defaultValue: { summary: 'Large' } },
    },
    labelPosition: {
      control: 'radio',
      options: ['Top', 'Left', 'None'],
      description: 'Label placement relative to the field',
      table: { category: 'Appearance', defaultValue: { summary: 'Left' } },
    },
    status: {
      control: 'radio',
      options: ['Default', 'Error', 'Warning'],
      description: 'Validation / semantic status',
      table: { category: 'Validation' },
    },
    forceState: {
      control: 'radio',
      options: [undefined, 'Enabled', 'Hover', 'Active', 'Disabled'],
      description: 'Force a specific interaction state (overrides internal state)',
      table: { category: 'State' },
    },
    width: {
      control: 'radio',
      options: ['Fixed', 'Hug'],
      description: 'Fixed = 240px · Hug = shrinks to content',
      table: { category: 'Appearance' },
    },
    isPlaceholder: {
      control: 'boolean',
      description: 'Show placeholder text instead of a selected value',
      table: { category: 'Content' },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
      table: { category: 'Content' },
      if: { arg: 'isPlaceholder', truthy: true },
    },
    label: {
      control: 'text',
      description: 'Label text',
      table: { category: 'Content' },
    },
    hasTooltip: {
      control: 'boolean',
      description: 'Show tooltip icon next to the label',
      table: { category: 'Content' },
    },
    hasLeadingIcon: {
      control: 'boolean',
      description: 'Show a leading icon slot inside the field',
      table: { category: 'Content' },
    },
    helperText: {
      control: 'text',
      description: 'Helper / hint text shown below the field (Default status only)',
      table: { category: 'Content' },
      if: { arg: 'status', eq: 'Default' },
    },
    errorText: {
      control: 'text',
      description: 'Error message (shown when status = Error)',
      table: { category: 'Validation' },
      if: { arg: 'status', eq: 'Error' },
    },
    warningText: {
      control: 'text',
      description: 'Warning message (shown when status = Warning)',
      table: { category: 'Validation' },
      if: { arg: 'status', eq: 'Warning' },
    },
    previewText: {
      control: 'text',
      description: 'Optional right-aligned preview text inside the trigger',
      table: { category: 'Content' },
    },
    value: {
      control: 'select',
      options: defaultOptions.map((o) => o.value),
      description: 'Controlled selected value',
      table: { category: 'Data' },
    },
    options: {
      control: 'object',
      description: 'List of options',
      table: { category: 'Data' },
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the field (alias for forceState=Disabled)',
      table: { category: 'State' },
    },
  },
  args: {
    label: 'Label',
    labelPosition: 'Left',
    size: 'Large',
    width: 'Fixed',
    status: 'Default',
    isPlaceholder: false,
    placeholder: 'Select…',
    options: defaultOptions,
    disabled: false,
    hasLeadingIcon: false,
    hasTooltip: false,
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Default (kitchen-sink) ───────────────────────────────────────────────────

export const Default: Story = {
  name: '⭐ Default',
  args: {
    value: 'last_30_days',
  },
};

// ─── States ───────────────────────────────────────────────────────────────────

export const StateEnabled: Story = {
  name: 'State / Enabled',
  args: { value: 'last_7_days', forceState: 'Enabled' },
};

export const StateHover: Story = {
  name: 'State / Hover',
  args: { value: 'last_7_days', forceState: 'Hover' },
};

export const StateActive: Story = {
  name: 'State / Active',
  args: { value: 'last_7_days', forceState: 'Active' },
};

export const StateDisabled: Story = {
  name: 'State / Disabled',
  args: { value: 'last_7_days', disabled: true },
};

// ─── Placeholder ──────────────────────────────────────────────────────────────

export const WithPlaceholder: Story = {
  name: 'Placeholder / Enabled',
  args: { isPlaceholder: true },
};

export const WithPlaceholderHover: Story = {
  name: 'Placeholder / Hover',
  args: { isPlaceholder: true, forceState: 'Hover' },
};

export const WithPlaceholderDisabled: Story = {
  name: 'Placeholder / Disabled',
  args: { isPlaceholder: true, disabled: true },
};

// ─── Status ───────────────────────────────────────────────────────────────────

export const StatusError: Story = {
  name: 'Status / Error',
  args: {
    value: 'last_7_days',
    status: 'Error',
    errorText: 'Error: Please select a valid date range',
  },
};

export const StatusErrorPlaceholder: Story = {
  name: 'Status / Error + Placeholder',
  args: {
    isPlaceholder: true,
    status: 'Error',
    errorText: 'Error: Please make a selection',
  },
};

export const StatusWarning: Story = {
  name: 'Status / Warning',
  args: {
    value: 'last_7_days',
    status: 'Warning',
    warningText: 'Warning: This range includes incomplete data',
  },
};

export const StatusWarningPlaceholder: Story = {
  name: 'Status / Warning + Placeholder',
  args: {
    isPlaceholder: true,
    status: 'Warning',
    warningText: 'Warning: Review your selection',
  },
};

// ─── Label positions ──────────────────────────────────────────────────────────

export const LabelTop: Story = {
  name: 'Label / Top',
  args: { labelPosition: 'Top', value: 'last_7_days' },
};

export const LabelLeft: Story = {
  name: 'Label / Left',
  args: { labelPosition: 'Left', value: 'last_7_days' },
};

export const LabelNone: Story = {
  name: 'Label / None',
  args: { labelPosition: 'None', value: 'last_7_days' },
};

export const LabelWithTooltip: Story = {
  name: 'Label / With tooltip',
  args: { labelPosition: 'Top', hasTooltip: true, value: 'last_7_days' },
};

// ─── Sizes ────────────────────────────────────────────────────────────────────

export const SizeLarge: Story = {
  name: 'Size / Large (32px)',
  args: { size: 'Large', value: 'last_7_days' },
};

export const SizeMedium: Story = {
  name: 'Size / Medium (27px)',
  args: { size: 'Medium', value: 'last_7_days' },
};

// ─── Width ────────────────────────────────────────────────────────────────────

export const WidthFixed: Story = {
  name: 'Width / Fixed (240px)',
  args: { width: 'Fixed', value: 'last_7_days' },
};

export const WidthHug: Story = {
  name: 'Width / Hug',
  args: { width: 'Hug', value: 'last_7_days' },
};

// ─── Leading icon ─────────────────────────────────────────────────────────────

export const WithLeadingIcon: Story = {
  name: 'Content / Leading icon',
  args: { hasLeadingIcon: true, value: 'last_7_days' },
};

export const WithLeadingIconAndError: Story = {
  name: 'Content / Leading icon + Error',
  args: {
    hasLeadingIcon: true,
    status: 'Error',
    errorText: 'Error: Check your selection',
    value: 'last_7_days',
  },
};

// ─── Helper text ──────────────────────────────────────────────────────────────

export const WithHelperText: Story = {
  name: 'Content / Helper text',
  args: { value: 'last_7_days', helperText: 'Choose the reporting period' },
};

// ─── Preview text ─────────────────────────────────────────────────────────────

export const WithPreviewText: Story = {
  name: 'Content / Preview text',
  args: { value: 'last_7_days', previewText: '7d' },
};

// ─── Full matrix: all statuses × all states ───────────────────────────────────

export const MatrixAllStates: Story = {
  name: '📋 Matrix / All states',
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex flex-col gap-8 p-4">
      {(['Default', 'Error', 'Warning'] as const).map((status) => (
        <div key={status}>
          <h3 className="text-[13px] font-semibold text-[#303442] mb-4 uppercase tracking-wider">
            Status: {status}
          </h3>
          <div className="flex flex-wrap gap-6">
            {(['Enabled', 'Hover', 'Active', 'Disabled'] as const).map((state) => (
              <div key={state} className="flex flex-col gap-2">
                <span className="text-[11px] text-[#6d7680] uppercase tracking-wider">{state}</span>
                <Select
                  size="Large"
                  status={status}
                  forceState={state}
                  value="last_7_days"
                  options={defaultOptions}
                  disabled={state === 'Disabled'}
                  errorText="Error: Check your selection"
                  warningText="Warning: Review this"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const MatrixLabelPositions: Story = {
  name: '📋 Matrix / Label positions',
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex flex-col gap-8 p-4">
      {(['Top', 'Left', 'None'] as const).map((pos) => (
        <div key={pos} className="flex flex-col gap-2">
          <span className="text-[11px] text-[#6d7680] uppercase tracking-wider">Label: {pos}</span>
          <Select
            labelPosition={pos}
            value="last_7_days"
            options={defaultOptions}
          />
        </div>
      ))}
    </div>
  ),
};

export const MatrixSizes: Story = {
  name: '📋 Matrix / Sizes',
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex flex-col gap-6 p-4">
      {(['Large', 'Medium'] as const).map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <span className="text-[11px] text-[#6d7680] uppercase tracking-wider">
            {size} ({size === 'Large' ? '32px' : '27px'})
          </span>
          <Select size={size} value="last_7_days" options={defaultOptions} />
        </div>
      ))}
    </div>
  ),
};

export const MatrixPlaceholderVsValue: Story = {
  name: '📋 Matrix / Placeholder vs Value',
  parameters: { layout: 'padded' },
  render: () => (
    <div className="flex gap-8 p-4">
      <div className="flex flex-col gap-2">
        <span className="text-[11px] text-[#6d7680] uppercase tracking-wider">With value</span>
        <Select value="last_7_days" isPlaceholder={false} options={defaultOptions} />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-[11px] text-[#6d7680] uppercase tracking-wider">Placeholder</span>
        <Select isPlaceholder placeholder="Select a period…" options={defaultOptions} />
      </div>
    </div>
  ),
};
