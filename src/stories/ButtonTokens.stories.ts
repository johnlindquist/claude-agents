import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Atoms/Button Tokens',
  parameters: {
    docs: {
      description: {
        component: 'Button component tokens for the Mario Typing Game. Choose one of three button styles that leverage your Classic Mario colors, Modern Pixel typography, and Rounded Gaming iconography.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const getButtonCSS = (buttonStyle: string) => {
  const buttonStyles = {
    'classic-gaming': {
      '--button-border-radius': '6px',
      '--button-border-width': '3px',
      '--button-border-style': 'solid',
      '--button-shadow': '0 4px 0 rgba(0, 0, 0, 0.2)',
      '--button-shadow-active': '0 2px 0 rgba(0, 0, 0, 0.2)',
      '--button-padding-sm': '10px 20px',
      '--button-padding-base': '14px 28px',
      '--button-padding-lg': '18px 36px',
      '--button-min-height-sm': '40px',
      '--button-min-height-base': '48px',
      '--button-min-height-lg': '60px',
      '--button-focus-ring-width': '3px',
      '--button-focus-ring-offset': '2px',
      '--button-focus-ring-color': '#ffd700',
      '--button-focus-ring-style': 'solid',
      '--button-primary-bg': '#e52521',
      '--button-primary-bg-hover': '#c41e3a',
      '--button-primary-bg-active': '#a01729',
      '--button-primary-bg-disabled': '#ffcccb',
      '--button-primary-border': '#e52521',
      '--button-primary-border-hover': '#c41e3a',
      '--button-primary-border-active': '#a01729',
      '--button-primary-border-disabled': '#ffcccb',
      '--button-primary-text': '#ffffff',
      '--button-primary-text-disabled': '#999999',
      '--button-secondary-bg': '#ffffff',
      '--button-secondary-bg-hover': '#f0f8ff',
      '--button-secondary-bg-active': '#e1f5fe',
      '--button-secondary-bg-disabled': '#f5f5f5',
      '--button-secondary-border': '#e52521',
      '--button-secondary-border-hover': '#c41e3a',
      '--button-secondary-border-active': '#a01729',
      '--button-secondary-border-disabled': '#cccccc',
      '--button-secondary-text': '#e52521',
      '--button-secondary-text-hover': '#c41e3a',
      '--button-secondary-text-active': '#a01729',
      '--button-secondary-text-disabled': '#999999',
      '--button-accent-bg': '#ffd700',
      '--button-accent-bg-hover': '#ffed4e',
      '--button-accent-bg-active': '#ffe082',
      '--button-accent-bg-disabled': '#fff8e1',
      '--button-accent-border': '#ffd700',
      '--button-accent-border-hover': '#ffed4e',
      '--button-accent-border-active': '#ffe082',
      '--button-accent-border-disabled': '#fff8e1',
      '--button-accent-text': '#1a1a1a',
      '--button-accent-text-disabled': '#999999'
    },
    'rounded-modern': {
      '--button-border-radius': '9999px',
      '--button-border-width': '0px',
      '--button-border-style': 'none',
      '--button-shadow': '0 2px 8px rgba(0, 0, 0, 0.15)',
      '--button-shadow-active': '0 1px 4px rgba(0, 0, 0, 0.15)',
      '--button-padding-sm': '12px 24px',
      '--button-padding-base': '16px 32px',
      '--button-padding-lg': '20px 40px',
      '--button-min-height-sm': '44px',
      '--button-min-height-base': '52px',
      '--button-min-height-lg': '64px',
      '--button-focus-ring-width': '2px',
      '--button-focus-ring-offset': '2px',
      '--button-focus-ring-color': '#ffd700',
      '--button-focus-ring-style': 'solid',
      '--button-primary-bg': '#e52521',
      '--button-primary-bg-hover': '#c41e3a',
      '--button-primary-bg-active': '#a01729',
      '--button-primary-bg-disabled': '#ffcccb',
      '--button-primary-border': '#e52521',
      '--button-primary-border-hover': '#c41e3a',
      '--button-primary-border-active': '#a01729',
      '--button-primary-border-disabled': '#ffcccb',
      '--button-primary-text': '#ffffff',
      '--button-primary-text-disabled': '#999999',
      '--button-secondary-bg': '#ffffff',
      '--button-secondary-bg-hover': '#f8fafc',
      '--button-secondary-bg-active': '#f1f5f9',
      '--button-secondary-bg-disabled': '#f5f5f5',
      '--button-secondary-border': '#757575',
      '--button-secondary-border-hover': '#e52521',
      '--button-secondary-border-active': '#c41e3a',
      '--button-secondary-border-disabled': '#cccccc',
      '--button-secondary-text': '#212121',
      '--button-secondary-text-hover': '#e52521',
      '--button-secondary-text-active': '#c41e3a',
      '--button-secondary-text-disabled': '#999999',
      '--button-accent-bg': '#ffd700',
      '--button-accent-bg-hover': '#ffed4e',
      '--button-accent-bg-active': '#ffe082',
      '--button-accent-bg-disabled': '#fff8e1',
      '--button-accent-border': '#ffd700',
      '--button-accent-border-hover': '#ffed4e',
      '--button-accent-border-active': '#ffe082',
      '--button-accent-border-disabled': '#fff8e1',
      '--button-accent-text': '#1a1a1a',
      '--button-accent-text-disabled': '#999999'
    },
    'pixel-sharp': {
      '--button-border-radius': '0px',
      '--button-border-width': '3px',
      '--button-border-style': 'solid',
      '--button-shadow': '2px 2px 0 rgba(0, 0, 0, 0.3)',
      '--button-shadow-active': '1px 1px 0 rgba(0, 0, 0, 0.3)',
      '--button-padding-sm': '8px 16px',
      '--button-padding-base': '12px 24px',
      '--button-padding-lg': '16px 32px',
      '--button-min-height-sm': '32px',
      '--button-min-height-base': '40px',
      '--button-min-height-lg': '48px',
      '--button-focus-ring-width': '2px',
      '--button-focus-ring-offset': '0px',
      '--button-focus-ring-color': '#ffd700',
      '--button-focus-ring-style': 'solid',
      '--button-primary-bg': '#e52521',
      '--button-primary-bg-hover': '#c41e3a',
      '--button-primary-bg-active': '#a01729',
      '--button-primary-bg-disabled': '#ffcccb',
      '--button-primary-border': '#8b0000',
      '--button-primary-border-hover': '#660000',
      '--button-primary-border-active': '#4d0000',
      '--button-primary-border-disabled': '#cccccc',
      '--button-primary-text': '#ffffff',
      '--button-primary-text-disabled': '#999999',
      '--button-secondary-bg': '#ffffff',
      '--button-secondary-bg-hover': '#f5f5f5',
      '--button-secondary-bg-active': '#eeeeee',
      '--button-secondary-bg-disabled': '#fafafa',
      '--button-secondary-border': '#212121',
      '--button-secondary-border-hover': '#e52521',
      '--button-secondary-border-active': '#c41e3a',
      '--button-secondary-border-disabled': '#cccccc',
      '--button-secondary-text': '#212121',
      '--button-secondary-text-hover': '#e52521',
      '--button-secondary-text-active': '#c41e3a',
      '--button-secondary-text-disabled': '#999999',
      '--button-accent-bg': '#ffd700',
      '--button-accent-bg-hover': '#ffed4e',
      '--button-accent-bg-active': '#ffe082',
      '--button-accent-bg-disabled': '#fff8e1',
      '--button-accent-border': '#cc9900',
      '--button-accent-border-hover': '#b8860b',
      '--button-accent-border-active': '#9a7209',
      '--button-accent-border-disabled': '#e6e6e6',
      '--button-accent-text': '#1a1a1a',
      '--button-accent-text-disabled': '#999999'
    }
  };
  
  const vars = buttonStyles[buttonStyle as keyof typeof buttonStyles];
  return Object.entries(vars).map(([key, value]) => `${key}: ${value}`).join('; ');
};

const getFoundationTokens = () => `
  --color-mario-red: #e52521;
  --color-mario-blue: #1976d2;
  --color-mario-yellow: #ffd700;
  --color-mario-green: #00c851;
  --color-primary: #e52521;
  --color-secondary: #1976d2;
  --color-accent: #ffd700;
  --color-success: #00c851;
  --color-warning: #ff8f00;
  --color-error: #d32f2f;
  --color-background: #87ceeb;
  --color-surface: #ffffff;
  --color-surface-variant: #f5f5f5;
  --color-outline: #757575;
  --color-text-primary: #212121;
  --color-text-secondary: #757575;
  --color-text-on-primary: #ffffff;
  --color-text-on-secondary: #ffffff;
  --font-display: 'Press Start 2P', 'Courier New', monospace;
  --font-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
  --font-mono: 'Inconsolata', 'Monaco', 'Courier New', monospace;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --line-height-normal: 1.5;
  --line-height-tight: 1.3;
`;

const createButtonPreview = (buttonStyle: string, title: string, description: string) => `
  <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Source+Sans+Pro:wght@300;400;600;700&family=Inconsolata:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    .button-container-${buttonStyle} { 
      ${getButtonCSS(buttonStyle)};
      ${getFoundationTokens()}
    }
    
    .button-container-${buttonStyle} .btn {
      font-family: var(--font-body);
      font-size: var(--font-size-base);
      font-weight: var(--font-weight-medium);
      border-radius: var(--button-border-radius);
      border-width: var(--button-border-width);
      border-style: var(--button-border-style);
      box-shadow: var(--button-shadow);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-decoration: none;
      transition: all 0.15s ease;
      position: relative;
      min-height: var(--button-min-height-base);
      padding: var(--button-padding-base);
      transform: translateY(0);
    }
    
    .button-container-${buttonStyle} .btn:focus {
      outline: var(--button-focus-ring-width) var(--button-focus-ring-style) var(--button-focus-ring-color);
      outline-offset: var(--button-focus-ring-offset);
    }
    
    .button-container-${buttonStyle} .btn-sm {
      min-height: var(--button-min-height-sm);
      padding: var(--button-padding-sm);
      font-size: var(--font-size-sm);
    }
    
    .button-container-${buttonStyle} .btn-lg {
      min-height: var(--button-min-height-lg);
      padding: var(--button-padding-lg);
      font-size: var(--font-size-lg);
    }
    
    .button-container-${buttonStyle} .btn-primary {
      background-color: var(--button-primary-bg);
      border-color: var(--button-primary-border);
      color: var(--button-primary-text);
    }
    
    .button-container-${buttonStyle} .btn-primary:hover {
      background-color: var(--button-primary-bg-hover);
      border-color: var(--button-primary-border-hover);
    }
    
    .button-container-${buttonStyle} .btn-primary:active {
      background-color: var(--button-primary-bg-active);
      border-color: var(--button-primary-border-active);
      box-shadow: var(--button-shadow-active);
      transform: translateY(2px);
    }
    
    .button-container-${buttonStyle} .btn-primary:disabled {
      background-color: var(--button-primary-bg-disabled);
      border-color: var(--button-primary-border-disabled);
      color: var(--button-primary-text-disabled);
      cursor: not-allowed;
    }
    
    .button-container-${buttonStyle} .btn-secondary {
      background-color: var(--button-secondary-bg);
      border-color: var(--button-secondary-border);
      color: var(--button-secondary-text);
    }
    
    .button-container-${buttonStyle} .btn-secondary:hover {
      background-color: var(--button-secondary-bg-hover);
      border-color: var(--button-secondary-border-hover);
      color: var(--button-secondary-text-hover);
    }
    
    .button-container-${buttonStyle} .btn-secondary:active {
      background-color: var(--button-secondary-bg-active);
      border-color: var(--button-secondary-border-active);
      color: var(--button-secondary-text-active);
      box-shadow: var(--button-shadow-active);
      transform: translateY(2px);
    }
    
    .button-container-${buttonStyle} .btn-secondary:disabled {
      background-color: var(--button-secondary-bg-disabled);
      border-color: var(--button-secondary-border-disabled);
      color: var(--button-secondary-text-disabled);
      cursor: not-allowed;
    }
    
    .button-container-${buttonStyle} .btn-accent {
      background-color: var(--button-accent-bg);
      border-color: var(--button-accent-border);
      color: var(--button-accent-text);
    }
    
    .button-container-${buttonStyle} .btn-accent:hover {
      background-color: var(--button-accent-bg-hover);
      border-color: var(--button-accent-border-hover);
    }
    
    .button-container-${buttonStyle} .btn-accent:active {
      background-color: var(--button-accent-bg-active);
      border-color: var(--button-accent-border-active);
      box-shadow: var(--button-shadow-active);
      transform: translateY(2px);
    }
    
    .button-container-${buttonStyle} .btn-accent:disabled {
      background-color: var(--button-accent-bg-disabled);
      border-color: var(--button-accent-border-disabled);
      color: var(--button-accent-text-disabled);
      cursor: not-allowed;
    }
  </style>
  
  <div class="button-container-${buttonStyle}" style="padding: 24px; border-radius: 12px; margin: 16px 0; border: 2px solid #ddd; background: var(--color-background); color: var(--color-text-primary);">
    <h3 style="margin: 0 0 16px 0; color: var(--color-text-primary); font-family: var(--font-display); font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold);">${title}</h3>
    <p style="margin: 0 0 24px 0; color: var(--color-text-secondary); font-size: var(--font-size-sm); font-family: var(--font-body);">${description}</p>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Button Variants</h4>
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <button class="btn btn-primary">Start Typing</button>
          <button class="btn btn-secondary">Settings</button>
          <button class="btn btn-accent">High Score</button>
        </div>
      </div>
      
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Button Sizes</h4>
        
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <button class="btn btn-primary btn-sm">Small</button>
          <button class="btn btn-primary">Medium</button>
          <button class="btn btn-primary btn-lg">Large</button>
        </div>
      </div>
    </div>
    
    <div>
      <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Button States</h4>
      
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <button class="btn btn-primary">Normal</button>
        <button class="btn btn-primary" style="background-color: var(--button-primary-bg-hover); border-color: var(--button-primary-border-hover);">Hover</button>
        <button class="btn btn-primary" style="background-color: var(--button-primary-bg-active); border-color: var(--button-primary-border-active);">Active</button>
        <button class="btn btn-primary" disabled>Disabled</button>
      </div>
    </div>
    
    <div style="margin-top: 24px;">
      <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Typing Game Context</h4>
      <div style="background: var(--color-surface); padding: 20px; border-radius: 8px; border: 1px solid var(--color-outline);">
        <div style="font-family: var(--font-display); font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-primary); margin-bottom: 16px; text-align: center; line-height: var(--line-height-tight);">Mario Typing Challenge</div>
        
        <div style="background: var(--color-surface-variant); padding: 16px; border-radius: 6px; margin-bottom: 16px; border: 2px solid var(--color-outline);">
          <div style="font-family: var(--font-mono); font-size: var(--font-size-base); color: var(--color-text-primary); line-height: var(--line-height-normal);">Type: "It's-a me, Mario!"</div>
        </div>
        
        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary">Start Game</button>
          <button class="btn btn-secondary">Pause</button>
          <button class="btn btn-accent">Reset</button>
        </div>
      </div>
    </div>
  </div>
`;

export const _Overview: Story = {
  name: 'Overview',
  render: () => `
    <div style="padding: 16px;">
      <h2 style="margin: 0 0 24px 0; text-align: center; font-size: 2rem; color: #212121;">Button Style Options Comparison</h2>
      <p style="margin: 0 0 32px 0; text-align: center; color: #757575; max-width: 600px; margin-left: auto; margin-right: auto;">Choose the button style that best complements your Classic Mario colors, Modern Pixel typography, and Rounded Gaming iconography. Each style offers different levels of visual density and gaming authenticity.</p>
      
      ${createButtonPreview(
        'classic-gaming',
        'Option 1: Classic Gaming',
        'Classic arcade-style buttons with 3px borders, subtle radius, and satisfying press effects. Features prominent shadows and strong visual feedback perfect for gaming interfaces.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createButtonPreview(
        'rounded-modern',
        'Option 2: Rounded Modern',
        'Fully rounded pill-shaped buttons with no borders and elegant shadows. Modern, approachable design perfect for contemporary gaming experiences with smooth interactions.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createButtonPreview(
        'pixel-sharp',
        'Option 3: Pixel Sharp',
        'Ultra-sharp pixel-perfect buttons with hard edges, 3px borders, and retro drop shadows. Authentic 8-bit gaming aesthetic with crisp, blocky design and satisfying press animations.'
      )}
    </div>
  `,
};

export const Option1_ClassicGaming: Story = {
  name: '1. Classic Gaming',
  render: () => createButtonPreview(
    'classic-gaming',
    'Option 1: Classic Gaming',
    'Classic arcade-style buttons with 3px borders, subtle radius, and satisfying press effects. Features prominent shadows and strong visual feedback perfect for gaming interfaces.'
  ),
};

export const Option2_RoundedModern: Story = {
  name: '✅ 2. Rounded Modern',
  render: () => createButtonPreview(
    'rounded-modern',
    'Option 2: Rounded Modern',
    'Fully rounded pill-shaped buttons with no borders and elegant shadows. Modern, approachable design perfect for contemporary gaming experiences with smooth interactions.'
  ),
};

export const Option3_PixelSharp: Story = {
  name: '3. Pixel Sharp',
  render: () => createButtonPreview(
    'pixel-sharp',
    'Option 3: Pixel Sharp',
    'Ultra-sharp pixel-perfect buttons with hard edges, 3px borders, and retro drop shadows. Authentic 8-bit gaming aesthetic with crisp, blocky design and satisfying press animations.'
  ),
};