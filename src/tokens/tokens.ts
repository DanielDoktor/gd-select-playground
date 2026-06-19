// GoodData Design Tokens — mirrored in JS for Storybook controls / docs
export const tokens = {
  colors: {
    complementary: {
      0: '#fcfcfd',
      1: '#f5f8fa',
      2: '#e8eef3',
      3: '#dce5ed',
      4: '#ccd8e2',
      5: '#b0beca',
      6: '#94a1ad',
      7: '#6d7680',
      8: '#464e56',
      9: '#303442',
    },
    error: { base: '#e54d42', light: '#fde8e8' },
    warning: { base: '#f0820f', light: '#fef3e2' },
  },
  spacing: {
    '5px': '5px',
  },
  sizing: {
    buttonM: '32px',
    buttonS: '27px',
    inputWidth7: '240px',
  },
  iconSize: {
    S: '14px',
    M: '18px',
  },
  borderRadius: {
    default: '3px',
  },
  shadow: {
    selectDefault: '0px 1px 1px 0px rgba(48,52,66,0.05)',
  },
  typography: {
    fontFamily: "'Avenir', system-ui, sans-serif",
    sizes: { sm: '14px', xs: '12px' },
    lineHeights: { sm: '21px', xs: '17px' },
  },
} as const;

export type SelectSize = 'Large' | 'Medium';
export type SelectStatus = 'Default' | 'Error' | 'Warning';
export type SelectState = 'Enabled' | 'Hover' | 'Active' | 'Disabled';
export type SelectLabel = 'Top' | 'Left' | 'None';
export type SelectWidth = 'Fixed' | 'Hug';
