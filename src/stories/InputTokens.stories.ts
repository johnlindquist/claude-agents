import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Atoms/Input Tokens',
  parameters: {
    docs: {
      description: {
        component: 'Input component tokens for the Mario Typing Game. Choose one of three input styles that complement your Classic Mario colors, Modern Pixel typography, Rounded Gaming iconography, and Rounded Modern buttons.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const getInputCSS = (inputStyle: string) => {
  const inputStyles = {
    'clean-modern': {
      '--input-border-radius': '8px',
      '--input-border-width': '2px',
      '--input-border-style': 'solid',
      '--input-padding-sm': '8px 12px',
      '--input-padding-base': '12px 16px',
      '--input-padding-lg': '16px 20px',
      '--input-min-height-sm': '36px',
      '--input-min-height-base': '44px',
      '--input-min-height-lg': '52px',
      '--input-focus-ring-width': '2px',
      '--input-focus-ring-offset': '0px',
      '--input-focus-ring-color': '#ffd700',
      '--input-focus-ring-style': 'solid',
      '--input-bg': '#ffffff',
      '--input-bg-hover': '#fafafa',
      '--input-bg-focus': '#ffffff',
      '--input-bg-disabled': '#f5f5f5',
      '--input-border': '#757575',
      '--input-border-hover': '#757575',
      '--input-border-focus': '#e52521',
      '--input-border-error': '#d32f2f',
      '--input-border-success': '#00c851',
      '--input-border-disabled': '#cccccc',
      '--input-text': '#212121',
      '--input-text-placeholder': '#757575',
      '--input-text-disabled': '#999999',
      '--label-color': '#212121',
      '--label-color-error': '#d32f2f',
      '--label-color-disabled': '#999999',
      '--label-font-size': '0.875rem',
      '--label-font-weight': '500',
      '--label-margin-bottom': '6px',
      '--helper-color': '#757575',
      '--helper-color-error': '#d32f2f',
      '--helper-color-success': '#00c851',
      '--helper-font-size': '0.75rem',
      '--helper-margin-top': '4px'
    },
    'gaming-style': {
      '--input-border-radius': '4px',
      '--input-border-width': '3px',
      '--input-border-style': 'solid',
      '--input-padding-sm': '10px 14px',
      '--input-padding-base': '14px 18px',
      '--input-padding-lg': '18px 22px',
      '--input-min-height-sm': '40px',
      '--input-min-height-base': '48px',
      '--input-min-height-lg': '56px',
      '--input-focus-ring-width': '3px',
      '--input-focus-ring-offset': '2px',
      '--input-focus-ring-color': '#ffd700',
      '--input-focus-ring-style': 'solid',
      '--input-bg': '#ffffff',
      '--input-bg-hover': '#f8fafc',
      '--input-bg-focus': '#ffffff',
      '--input-bg-disabled': '#f0f0f0',
      '--input-border': '#e52521',
      '--input-border-hover': '#c41e3a',
      '--input-border-focus': '#ffd700',
      '--input-border-error': '#d32f2f',
      '--input-border-success': '#00c851',
      '--input-border-disabled': '#cccccc',
      '--input-text': '#212121',
      '--input-text-placeholder': '#757575',
      '--input-text-disabled': '#999999',
      '--label-color': '#212121',
      '--label-color-error': '#d32f2f',
      '--label-color-disabled': '#999999',
      '--label-font-size': '0.875rem',
      '--label-font-weight': '600',
      '--label-margin-bottom': '8px',
      '--helper-color': '#757575',
      '--helper-color-error': '#d32f2f',
      '--helper-color-success': '#00c851',
      '--helper-font-size': '0.75rem',
      '--helper-margin-top': '6px'
    },
    'rounded-soft': {
      '--input-border-radius': '12px',
      '--input-border-width': '1px',
      '--input-border-style': 'solid',
      '--input-padding-sm': '12px 16px',
      '--input-padding-base': '16px 20px',
      '--input-padding-lg': '20px 24px',
      '--input-min-height-sm': '40px',
      '--input-min-height-base': '48px',
      '--input-min-height-lg': '56px',
      '--input-focus-ring-width': '2px',
      '--input-focus-ring-offset': '1px',
      '--input-focus-ring-color': '#ffd700',
      '--input-focus-ring-style': 'solid',
      '--input-bg': '#ffffff',
      '--input-bg-hover': '#fafafa',
      '--input-bg-focus': '#ffffff',
      '--input-bg-disabled': '#f8f8f8',
      '--input-border': '#e0e0e0',
      '--input-border-hover': '#d0d0d0',
      '--input-border-focus': '#e52521',
      '--input-border-error': '#d32f2f',
      '--input-border-success': '#00c851',
      '--input-border-disabled': '#e8e8e8',
      '--input-text': '#212121',
      '--input-text-placeholder': '#757575',
      '--input-text-disabled': '#999999',
      '--label-color': '#212121',
      '--label-color-error': '#d32f2f',
      '--label-color-disabled': '#999999',
      '--label-font-size': '0.875rem',
      '--label-font-weight': '500',
      '--label-margin-bottom': '6px',
      '--helper-color': '#757575',
      '--helper-color-error': '#d32f2f',
      '--helper-color-success': '#00c851',
      '--helper-font-size': '0.75rem',
      '--helper-margin-top': '4px'
    }
  };
  
  const vars = inputStyles[inputStyle as keyof typeof inputStyles];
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

const createInputPreview = (inputStyle: string, title: string, description: string) => `
  <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Source+Sans+Pro:wght@300;400;600;700&family=Inconsolata:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    .input-container-${inputStyle} { 
      ${getInputCSS(inputStyle)};
      ${getFoundationTokens()}
    }
    
    .input-container-${inputStyle} .form-field {
      display: flex;
      flex-direction: column;
      margin-bottom: 16px;
    }
    
    .input-container-${inputStyle} .form-label {
      font-family: var(--font-body);
      font-size: var(--label-font-size);
      font-weight: var(--label-font-weight);
      color: var(--label-color);
      margin-bottom: var(--label-margin-bottom);
    }
    
    .input-container-${inputStyle} .form-label.required::after {
      content: " *";
      color: var(--color-error);
    }
    
    .input-container-${inputStyle} .form-label.error {
      color: var(--label-color-error);
    }
    
    .input-container-${inputStyle} .form-label.disabled {
      color: var(--label-color-disabled);
    }
    
    .input-container-${inputStyle} .form-input {
      font-family: var(--font-mono);
      font-size: var(--font-size-base);
      border-radius: var(--input-border-radius);
      border-width: var(--input-border-width);
      border-style: var(--input-border-style);
      border-color: var(--input-border);
      background-color: var(--input-bg);
      color: var(--input-text);
      padding: var(--input-padding-base);
      min-height: var(--input-min-height-base);
      transition: all 0.2s ease;
      outline: none;
      box-sizing: border-box;
      width: 100%;
    }
    
    .input-container-${inputStyle} .form-input::placeholder {
      color: var(--input-text-placeholder);
    }
    
    .input-container-${inputStyle} .form-input:hover {
      border-color: var(--input-border-hover);
      background-color: var(--input-bg-hover);
    }
    
    .input-container-${inputStyle} .form-input:focus {
      border-color: var(--input-border-focus);
      background-color: var(--input-bg-focus);
      outline: var(--input-focus-ring-width) var(--input-focus-ring-style) var(--input-focus-ring-color);
      outline-offset: var(--input-focus-ring-offset);
    }
    
    .input-container-${inputStyle} .form-input.error {
      border-color: var(--input-border-error);
    }
    
    .input-container-${inputStyle} .form-input.success {
      border-color: var(--input-border-success);
    }
    
    .input-container-${inputStyle} .form-input:disabled {
      border-color: var(--input-border-disabled);
      background-color: var(--input-bg-disabled);
      color: var(--input-text-disabled);
      cursor: not-allowed;
    }
    
    .input-container-${inputStyle} .form-input-sm {
      padding: var(--input-padding-sm);
      min-height: var(--input-min-height-sm);
      font-size: var(--font-size-sm);
    }
    
    .input-container-${inputStyle} .form-input-lg {
      padding: var(--input-padding-lg);
      min-height: var(--input-min-height-lg);
      font-size: var(--font-size-lg);
    }
    
    .input-container-${inputStyle} .form-helper {
      font-family: var(--font-body);
      font-size: var(--helper-font-size);
      color: var(--helper-color);
      margin-top: var(--helper-margin-top);
    }
    
    .input-container-${inputStyle} .form-helper.error {
      color: var(--helper-color-error);
    }
    
    .input-container-${inputStyle} .form-helper.success {
      color: var(--helper-color-success);
    }
    
    .input-container-${inputStyle} .input-with-icon {
      position: relative;
    }
    
    .input-container-${inputStyle} .input-icon {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--input-text-placeholder);
      font-size: var(--font-size-lg);
    }
    
    .input-container-${inputStyle} .input-with-icon .form-input {
      padding-right: 40px;
    }
  </style>
  
  <div class="input-container-${inputStyle}" style="padding: 24px; border-radius: 12px; margin: 16px 0; border: 2px solid #ddd; background: var(--color-background); color: var(--color-text-primary);">
    <h3 style="margin: 0 0 16px 0; color: var(--color-text-primary); font-family: var(--font-display); font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold);">${title}</h3>
    <p style="margin: 0 0 24px 0; color: var(--color-text-secondary); font-size: var(--font-size-sm); font-family: var(--font-body);">${description}</p>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Input Types</h4>
        
        <div class="form-field">
          <label class="form-label">Username</label>
          <input type="text" class="form-input" placeholder="mario_player">
        </div>
        
        <div class="form-field">
          <label class="form-label required">Email</label>
          <input type="email" class="form-input" placeholder="mario@nintendo.com">
        </div>
        
        <div class="form-field">
          <label class="form-label">Password</label>
          <div class="input-with-icon">
            <input type="password" class="form-input" placeholder="super_secret_123">
            <span class="input-icon">🔒</span>
          </div>
        </div>
      </div>
      
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Input Sizes</h4>
        
        <div class="form-field">
          <label class="form-label">Small</label>
          <input type="text" class="form-input form-input-sm" placeholder="Small input">
        </div>
        
        <div class="form-field">
          <label class="form-label">Medium</label>
          <input type="text" class="form-input" placeholder="Medium input">
        </div>
        
        <div class="form-field">
          <label class="form-label">Large</label>
          <input type="text" class="form-input form-input-lg" placeholder="Large input">
        </div>
      </div>
    </div>
    
    <div style="margin-bottom: 24px;">
      <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Input States</h4>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px;">
        <div class="form-field">
          <label class="form-label error">Error State</label>
          <input type="text" class="form-input error" placeholder="Invalid input">
          <div class="form-helper error">Please enter a valid value</div>
        </div>
        
        <div class="form-field">
          <label class="form-label">Success State</label>
          <input type="text" class="form-input success" value="Valid input" readonly>
          <div class="form-helper success">Looks good!</div>
        </div>
        
        <div class="form-field">
          <label class="form-label disabled">Disabled</label>
          <input type="text" class="form-input" value="Cannot edit" disabled>
          <div class="form-helper">This field is disabled</div>
        </div>
      </div>
    </div>
    
    <div>
      <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Typing Game Context</h4>
      <div style="background: var(--color-surface); padding: 20px; border-radius: 8px; border: 1px solid var(--color-outline);">
        <div style="font-family: var(--font-display); font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-primary); margin-bottom: 16px; text-align: center; line-height: var(--line-height-tight);">Player Setup</div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
          <div class="form-field">
            <label class="form-label required">Player Name</label>
            <input type="text" class="form-input" placeholder="Enter your name">
            <div class="form-helper">This will appear on the leaderboard</div>
          </div>
          
          <div class="form-field">
            <label class="form-label">Difficulty Level</label>
            <select class="form-input">
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
              <option>Expert</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

export const _Overview: Story = {
  name: 'Overview',
  render: () => `
    <div style="padding: 16px;">
      <h2 style="margin: 0 0 24px 0; text-align: center; font-size: 2rem; color: #212121;">Input Style Options Comparison</h2>
      <p style="margin: 0 0 32px 0; text-align: center; color: #757575; max-width: 600px; margin-left: auto; margin-right: auto;">Choose the input style that best complements your design system: Classic Mario colors, Modern Pixel typography, Rounded Gaming iconography, and Rounded Modern buttons. Each style offers different levels of visual harmony and user experience.</p>
      
      ${createInputPreview(
        'clean-modern',
        'Option 1: Clean Modern',
        'Clean and minimal inputs with subtle borders and smooth interactions. Perfect balance of professionalism and gaming appeal with clear visual hierarchy.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createInputPreview(
        'gaming-style',
        'Option 2: Gaming Style',
        'Bold gaming-inspired inputs with prominent borders and strong visual feedback. Matches the Mario aesthetic with vibrant colors and confident styling.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createInputPreview(
        'rounded-soft',
        'Option 3: Rounded Soft',
        'Soft rounded inputs with gentle borders and approachable feel. Complements the rounded button style with consistent curvature and modern polish.'
      )}
    </div>
  `,
};

export const Option1_CleanModern: Story = {
  name: '✅ 1. Clean Modern',
  render: () => createInputPreview(
    'clean-modern',
    'Option 1: Clean Modern',
    'Clean and minimal inputs with subtle borders and smooth interactions. Perfect balance of professionalism and gaming appeal with clear visual hierarchy.'
  ),
};

export const Option2_GamingStyle: Story = {
  name: '2. Gaming Style',
  render: () => createInputPreview(
    'gaming-style',
    'Option 2: Gaming Style',
    'Bold gaming-inspired inputs with prominent borders and strong visual feedback. Matches the Mario aesthetic with vibrant colors and confident styling.'
  ),
};

export const Option3_RoundedSoft: Story = {
  name: '3. Rounded Soft',
  render: () => createInputPreview(
    'rounded-soft',
    'Option 3: Rounded Soft',
    'Soft rounded inputs with gentle borders and approachable feel. Complements the rounded button style with consistent curvature and modern polish.'
  ),
};