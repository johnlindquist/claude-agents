import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Foundation/Color Tokens',
  parameters: {
    docs: {
      description: {
        component: 'Color tokens for the Mario Typing Game. Choose one of three themed palettes.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const createColorSwatch = (colorVar: string, label: string, textColor = '#000') => `
  <div style="
    background: var(${colorVar}); 
    color: ${textColor}; 
    padding: 16px; 
    margin: 8px 0; 
    border-radius: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 60px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  ">
    <span style="font-weight: bold; font-size: 14px;">${label}</span>
    <code style="background: rgba(255,255,255,0.2); padding: 4px 8px; border-radius: 4px; font-size: 12px;">${colorVar}</code>
  </div>
`;

const getCSSForTheme = (theme: string) => {
  const themes = {
    classic: {
      '--color-mario-red': '#e52521',
      '--color-mario-blue': '#1976d2',
      '--color-mario-yellow': '#ffd700',
      '--color-mario-green': '#00c851',
      '--color-primary': '#e52521',
      '--color-secondary': '#1976d2',
      '--color-accent': '#ffd700',
      '--color-success': '#00c851',
      '--color-warning': '#ff8f00',
      '--color-error': '#d32f2f',
      '--color-background': '#87ceeb',
      '--color-surface': '#ffffff',
      '--color-surface-variant': '#f5f5f5',
      '--color-outline': '#757575',
      '--color-text-primary': '#212121',
      '--color-text-secondary': '#757575',
      '--color-text-on-primary': '#ffffff',
      '--color-text-on-secondary': '#ffffff'
    },
    'dark-world': {
      '--color-mario-red': '#b71c1c',
      '--color-mario-blue': '#0d47a1',
      '--color-mario-yellow': '#f57f17',
      '--color-mario-green': '#1b5e20',
      '--color-primary': '#b71c1c',
      '--color-secondary': '#0d47a1',
      '--color-accent': '#f57f17',
      '--color-success': '#1b5e20',
      '--color-warning': '#e65100',
      '--color-error': '#c62828',
      '--color-background': '#263238',
      '--color-surface': '#37474f',
      '--color-surface-variant': '#455a64',
      '--color-outline': '#78909c',
      '--color-text-primary': '#ffffff',
      '--color-text-secondary': '#b0bec5',
      '--color-text-on-primary': '#ffffff',
      '--color-text-on-secondary': '#ffffff'
    },
    underwater: {
      '--color-mario-red': '#ff5722',
      '--color-mario-blue': '#00bcd4',
      '--color-mario-yellow': '#ffeb3b',
      '--color-mario-green': '#4caf50',
      '--color-primary': '#00bcd4',
      '--color-secondary': '#ff5722',
      '--color-accent': '#ffeb3b',
      '--color-success': '#4caf50',
      '--color-warning': '#ff9800',
      '--color-error': '#f44336',
      '--color-background': '#006064',
      '--color-surface': '#00838f',
      '--color-surface-variant': '#0097a7',
      '--color-outline': '#4dd0e1',
      '--color-text-primary': '#ffffff',
      '--color-text-secondary': '#b2ebf2',
      '--color-text-on-primary': '#ffffff',
      '--color-text-on-secondary': '#ffffff'
    }
  };
  
  const vars = themes[theme as keyof typeof themes];
  return Object.entries(vars).map(([key, value]) => `${key}: ${value}`).join('; ');
};

const createThemePreview = (theme: string, title: string, description: string) => `
  <style>
    .theme-container { ${getCSSForTheme(theme)} }
  </style>
  <div class="theme-container" style="padding: 24px; border-radius: 12px; margin: 16px 0; border: 2px solid #ddd; background: var(--color-background); color: var(--color-text-primary);">
    <h3 style="margin: 0 0 16px 0; color: var(--color-text-primary);">${title}</h3>
    <p style="margin: 0 0 24px 0; color: var(--color-text-secondary); font-size: 14px;">${description}</p>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 12px 0;">Primary Colors</h4>
        ${createColorSwatch('--color-mario-red', 'Mario Red', '#fff')}
        ${createColorSwatch('--color-mario-blue', 'Mario Blue', '#fff')}
        ${createColorSwatch('--color-mario-yellow', 'Mario Yellow', '#000')}
        ${createColorSwatch('--color-mario-green', 'Mario Green', '#fff')}
      </div>
      
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 12px 0;">Semantic Colors</h4>
        ${createColorSwatch('--color-primary', 'Primary', '#fff')}
        ${createColorSwatch('--color-secondary', 'Secondary', '#fff')}
        ${createColorSwatch('--color-accent', 'Accent', '#000')}
        ${createColorSwatch('--color-success', 'Success', '#fff')}
        ${createColorSwatch('--color-warning', 'Warning', '#000')}
        ${createColorSwatch('--color-error', 'Error', '#fff')}
      </div>
    </div>
    
    <div style="margin-top: 24px;">
      <h4 style="color: var(--color-text-primary); margin: 0 0 12px 0;">UI Preview</h4>
      <div style="
        background: var(--color-background); 
        padding: 16px; 
        border-radius: 8px;
        color: var(--color-text-primary);
      ">
        <div style="
          background: var(--color-surface); 
          padding: 16px; 
          border-radius: 8px; 
          margin-bottom: 12px;
          border: 1px solid var(--color-outline);
        ">
          <h5 style="margin: 0 0 8px 0;">Type the words as they appear!</h5>
          <p style="margin: 0; color: var(--color-text-secondary);">Sample typing game text with this theme</p>
        </div>
        <button style="
          background: var(--color-primary); 
          color: var(--color-text-on-primary); 
          border: none; 
          padding: 12px 24px; 
          border-radius: 6px; 
          margin-right: 8px;
          cursor: pointer;
        ">Start Game</button>
        <button style="
          background: var(--color-secondary); 
          color: var(--color-text-on-secondary); 
          border: none; 
          padding: 12px 24px; 
          border-radius: 6px;
          cursor: pointer;
        ">Settings</button>
      </div>
    </div>
  </div>
`;

export const _Overview: Story = {
  name: 'Overview',
  render: () => `
    <div style="padding: 16px;">
      <h2 style="margin: 0 0 24px 0; text-align: center; font-size: 2rem; color: #212121;">Color Theme Options Comparison</h2>
      <p style="margin: 0 0 32px 0; text-align: center; color: #757575; max-width: 600px; margin-left: auto; margin-right: auto;">Choose the color theme that best fits your Mario typing game. Each theme has been designed for optimal contrast and accessibility.</p>
      
      ${createThemePreview(
        'classic',
        'Option 1: Classic Mario',
        'Bright, cheerful colors inspired by the original Super Mario Bros. Perfect for a fun, nostalgic typing experience with high contrast and accessibility.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createThemePreview(
        'dark-world',
        'Option 2: Dark World',
        'Darker, more intense colors inspired by underground and castle levels. Great for focused typing sessions with reduced eye strain.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createThemePreview(
        'underwater',
        'Option 3: Underwater',
        'Cool blue tones inspired by underwater levels. Calming and immersive for extended typing practice sessions.'
      )}
    </div>
  `,
};

export const Option1_Classic: Story = {
  name: '✅ 1. Classic Mario',
  render: () => createThemePreview(
    'classic',
    'Option 1: Classic Mario',
    'Bright, cheerful colors inspired by the original Super Mario Bros. Perfect for a fun, nostalgic typing experience with high contrast and accessibility.'
  ),
};

export const Option2_DarkWorld: Story = {
  name: '2. Dark World',
  render: () => createThemePreview(
    'dark-world',
    'Option 2: Dark World',
    'Darker, more intense colors inspired by underground and castle levels. Great for focused typing sessions with reduced eye strain.'
  ),
};

export const Option3_Underwater: Story = {
  name: '3. Underwater',
  render: () => createThemePreview(
    'underwater',
    'Option 3: Underwater',
    'Cool blue tones inspired by underwater levels. Calming and immersive for extended typing practice sessions.'
  ),
};