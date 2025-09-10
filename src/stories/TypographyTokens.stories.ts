import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Foundation/Typography Tokens',
  parameters: {
    docs: {
      description: {
        component: 'Typography tokens for the Mario Typing Game. Choose one of three font combinations optimized for typing practice.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const getTypographyCSS = (typography: string) => {
  const typographies = {
    'classic-gaming': {
      '--font-display': "'Orbitron', 'Monaco', 'Consolas', monospace",
      '--font-body': "'Roboto', 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif",
      '--font-mono': "'Fira Code', 'Monaco', 'Consolas', monospace",
      '--font-size-xs': '0.75rem',
      '--font-size-sm': '0.875rem',
      '--font-size-base': '1rem',
      '--font-size-lg': '1.125rem',
      '--font-size-xl': '1.25rem',
      '--font-size-2xl': '1.5rem',
      '--font-size-3xl': '1.875rem',
      '--font-size-4xl': '2.25rem',
      '--font-size-5xl': '3rem',
      '--line-height-tight': '1.25',
      '--line-height-normal': '1.5',
      '--line-height-relaxed': '1.75',
      '--font-weight-light': '300',
      '--font-weight-normal': '400',
      '--font-weight-medium': '500',
      '--font-weight-semibold': '600',
      '--font-weight-bold': '700',
      '--letter-spacing-tight': '-0.025em',
      '--letter-spacing-normal': '0em',
      '--letter-spacing-wide': '0.025em',
      '--letter-spacing-wider': '0.05em'
    },
    'friendly-rounded': {
      '--font-display': "'Fredoka One', 'Comic Sans MS', cursive",
      '--font-body': "'Nunito', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      '--font-mono': "'JetBrains Mono', 'Fira Code', monospace",
      '--font-size-xs': '0.75rem',
      '--font-size-sm': '0.875rem',
      '--font-size-base': '1rem',
      '--font-size-lg': '1.125rem',
      '--font-size-xl': '1.25rem',
      '--font-size-2xl': '1.5rem',
      '--font-size-3xl': '1.875rem',
      '--font-size-4xl': '2.25rem',
      '--font-size-5xl': '3rem',
      '--line-height-tight': '1.2',
      '--line-height-normal': '1.6',
      '--line-height-relaxed': '1.8',
      '--font-weight-light': '300',
      '--font-weight-normal': '400',
      '--font-weight-medium': '500',
      '--font-weight-semibold': '600',
      '--font-weight-bold': '700',
      '--letter-spacing-tight': '-0.01em',
      '--letter-spacing-normal': '0em',
      '--letter-spacing-wide': '0.02em',
      '--letter-spacing-wider': '0.04em'
    },
    'modern-pixel': {
      '--font-display': "'Press Start 2P', 'Courier New', monospace",
      '--font-body': "'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif",
      '--font-mono': "'Inconsolata', 'Monaco', 'Courier New', monospace",
      '--font-size-xs': '0.75rem',
      '--font-size-sm': '0.875rem',
      '--font-size-base': '1rem',
      '--font-size-lg': '1.125rem',
      '--font-size-xl': '1.25rem',
      '--font-size-2xl': '1.5rem',
      '--font-size-3xl': '1.875rem',
      '--font-size-4xl': '2.25rem',
      '--font-size-5xl': '3rem',
      '--line-height-tight': '1.3',
      '--line-height-normal': '1.5',
      '--line-height-relaxed': '1.7',
      '--font-weight-light': '300',
      '--font-weight-normal': '400',
      '--font-weight-medium': '500',
      '--font-weight-semibold': '600',
      '--font-weight-bold': '700',
      '--letter-spacing-tight': '-0.02em',
      '--letter-spacing-normal': '0em',
      '--letter-spacing-wide': '0.03em',
      '--letter-spacing-wider': '0.06em'
    }
  };
  
  const vars = typographies[typography as keyof typeof typographies];
  return Object.entries(vars).map(([key, value]) => `${key}: ${value}`).join('; ');
};

const getClassicMarioColors = () => `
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
`;

const createTypographyPreview = (typography: string, title: string, description: string) => `
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Roboto:wght@300;400;500;600;700&family=Fira+Code:wght@300;400;500;600&family=Fredoka+One&family=Nunito:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600&family=Press+Start+2P&family=Source+Sans+Pro:wght@300;400;600;700&family=Inconsolata:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    .typography-container { 
      ${getTypographyCSS(typography)};
      ${getClassicMarioColors()}
    }
  </style>
  <div class="typography-container" style="padding: 24px; border-radius: 12px; margin: 16px 0; border: 2px solid #ddd; background: var(--color-background); color: var(--color-text-primary);">
    <h3 style="margin: 0 0 16px 0; color: var(--color-text-primary); font-family: var(--font-display); font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold);">${title}</h3>
    <p style="margin: 0 0 24px 0; color: var(--color-text-secondary); font-size: var(--font-size-sm); font-family: var(--font-body);">${description}</p>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Font Families</h4>
        
        <div style="margin-bottom: 16px;">
          <div style="background: var(--color-surface); padding: 12px; border-radius: 6px; margin-bottom: 8px; border: 1px solid var(--color-outline);">
            <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: 4px; font-family: var(--font-body);">Display Font</div>
            <div style="font-family: var(--font-display); font-size: var(--font-size-lg); color: var(--color-text-primary); font-weight: var(--font-weight-bold);">MARIO TYPING</div>
          </div>
          
          <div style="background: var(--color-surface); padding: 12px; border-radius: 6px; margin-bottom: 8px; border: 1px solid var(--color-outline);">
            <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: 4px; font-family: var(--font-body);">Body Font</div>
            <div style="font-family: var(--font-body); font-size: var(--font-size-base); color: var(--color-text-primary);">The quick brown fox jumps over the lazy dog</div>
          </div>
          
          <div style="background: var(--color-surface); padding: 12px; border-radius: 6px; border: 1px solid var(--color-outline);">
            <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: 4px; font-family: var(--font-body);">Monospace Font</div>
            <div style="font-family: var(--font-mono); font-size: var(--font-size-base); color: var(--color-text-primary);">console.log('typing speed');</div>
          </div>
        </div>
      </div>
      
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Typography Scale</h4>
        
        <div style="background: var(--color-surface); padding: 16px; border-radius: 6px; border: 1px solid var(--color-outline);">
          <div style="font-family: var(--font-display); font-size: var(--font-size-3xl); font-weight: var(--font-weight-bold); color: var(--color-text-primary); margin-bottom: 8px; line-height: var(--line-height-tight);">Heading 1</div>
          <div style="font-family: var(--font-body); font-size: var(--font-size-xl); font-weight: var(--font-weight-semibold); color: var(--color-text-primary); margin-bottom: 8px; line-height: var(--line-height-normal);">Heading 2</div>
          <div style="font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-medium); color: var(--color-text-primary); margin-bottom: 8px; line-height: var(--line-height-normal);">Heading 3</div>
          <div style="font-family: var(--font-body); font-size: var(--font-size-base); color: var(--color-text-primary); margin-bottom: 8px; line-height: var(--line-height-normal);">Body text for reading</div>
          <div style="font-family: var(--font-body); font-size: var(--font-size-sm); color: var(--color-text-secondary); line-height: var(--line-height-normal);">Small text for labels</div>
        </div>
      </div>
    </div>
    
    <div style="margin-top: 24px;">
      <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Typing Game Preview</h4>
      <div style="background: var(--color-surface); padding: 20px; border-radius: 8px; border: 1px solid var(--color-outline);">
        <div style="font-family: var(--font-display); font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-primary); margin-bottom: 16px; text-align: center; line-height: var(--line-height-tight);">Type This Text!</div>
        
        <div style="background: var(--color-surface-variant); padding: 16px; border-radius: 6px; margin-bottom: 16px; border: 2px solid var(--color-outline);">
          <div style="font-family: var(--font-mono); font-size: var(--font-size-lg); color: var(--color-text-primary); line-height: var(--line-height-relaxed); letter-spacing: var(--letter-spacing-wide);">Super Mario Bros teaches us that even a plumber can become a hero with the right attitude and determination.</div>
        </div>
        
        <div style="display: flex; gap: 12px; justify-content: center;">
          <button style="background: var(--color-primary); color: var(--color-text-on-primary); border: none; padding: 12px 24px; border-radius: 6px; font-family: var(--font-body); font-size: var(--font-size-base); font-weight: var(--font-weight-medium); cursor: pointer;">Start Typing</button>
          <button style="background: var(--color-secondary); color: var(--color-text-on-secondary); border: none; padding: 12px 24px; border-radius: 6px; font-family: var(--font-body); font-size: var(--font-size-base); font-weight: var(--font-weight-medium); cursor: pointer;">Settings</button>
        </div>
      </div>
    </div>
  </div>
`;

export const _Overview: Story = {
  name: 'Overview',
  render: () => `
    <div style="padding: 16px;">
      <h2 style="margin: 0 0 24px 0; text-align: center; font-size: 2rem; color: #212121;">Typography Options Comparison</h2>
      <p style="margin: 0 0 32px 0; text-align: center; color: #757575; max-width: 600px; margin-left: auto; margin-right: auto;">Choose the typography style that best fits your Mario typing game. Each option is designed for optimal readability and gaming experience.</p>
      
      ${createTypographyPreview(
        'classic-gaming',
        'Option 1: Classic Gaming',
        'Futuristic Orbitron display font with clean Roboto body text and Fira Code for typing. Perfect balance of gaming aesthetic and readability.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createTypographyPreview(
        'friendly-rounded',
        'Option 2: Friendly Rounded',
        'Playful Fredoka One display font with friendly Nunito body text and JetBrains Mono for typing. Welcoming and approachable for all ages.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createTypographyPreview(
        'modern-pixel',
        'Option 3: Modern Pixel',
        'Retro Press Start 2P display font with clean Source Sans Pro body text and Inconsolata for typing. Authentic pixel-perfect gaming nostalgia.'
      )}
    </div>
  `,
};

export const Option1_ClassicGaming: Story = {
  name: '1. Classic Gaming',
  render: () => createTypographyPreview(
    'classic-gaming',
    'Option 1: Classic Gaming',
    'Futuristic Orbitron display font with clean Roboto body text and Fira Code for typing. Perfect balance of gaming aesthetic and readability.'
  ),
};

export const Option2_FriendlyRounded: Story = {
  name: '2. Friendly Rounded',
  render: () => createTypographyPreview(
    'friendly-rounded',
    'Option 2: Friendly Rounded',
    'Playful Fredoka One display font with friendly Nunito body text and JetBrains Mono for typing. Welcoming and approachable for all ages.'
  ),
};

export const Option3_ModernPixel: Story = {
  name: '✅ 3. Modern Pixel',
  render: () => createTypographyPreview(
    'modern-pixel',
    'Option 3: Modern Pixel',
    'Retro Press Start 2P display font with clean Source Sans Pro body text and Inconsolata for typing. Authentic pixel-perfect gaming nostalgia.'
  ),
};