import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Organisms/Card Tokens',
  parameters: {
    docs: {
      description: {
        component: 'Card/Surface component tokens for the Mario Typing Game. Choose one of three card styles that complement your established design system: Classic Mario colors, Modern Pixel typography, Rounded Gaming iconography, Rounded Modern buttons, and Clean Modern inputs.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const getCardCSS = (cardStyle: string) => {
  const cardStyles = {
    'clean-elevation': {
      '--card-border-radius': '12px',
      '--card-border-width': '1px',
      '--card-border-style': 'solid',
      '--card-elevation-sm': '0 1px 3px rgba(0, 0, 0, 0.1)',
      '--card-elevation-base': '0 2px 8px rgba(0, 0, 0, 0.12)',
      '--card-elevation-lg': '0 4px 16px rgba(0, 0, 0, 0.15)',
      '--card-elevation-xl': '0 8px 32px rgba(0, 0, 0, 0.18)',
      '--card-elevation-sm-hover': '0 2px 6px rgba(0, 0, 0, 0.15)',
      '--card-elevation-base-hover': '0 4px 12px rgba(0, 0, 0, 0.18)',
      '--card-elevation-lg-hover': '0 6px 20px rgba(0, 0, 0, 0.22)',
      '--card-elevation-xl-hover': '0 12px 40px rgba(0, 0, 0, 0.25)',
      '--card-padding-sm': '16px',
      '--card-padding-base': '24px',
      '--card-padding-lg': '32px',
      '--card-gap-sm': '12px',
      '--card-gap-base': '16px',
      '--card-gap-lg': '24px',
      '--card-bg': '#ffffff',
      '--card-bg-hover': '#fafafa',
      '--card-bg-active': '#f5f5f5',
      '--card-border': '#e0e0e0',
      '--card-border-hover': '#d0d0d0',
      '--card-border-active': '#757575',
      '--card-title-color': '#212121',
      '--card-content-color': '#757575',
      '--card-meta-color': '#999999'
    },
    'gaming-vibrant': {
      '--card-border-radius': '8px',
      '--card-border-width': '3px',
      '--card-border-style': 'solid',
      '--card-elevation-sm': '0 2px 0 rgba(0, 0, 0, 0.2)',
      '--card-elevation-base': '0 4px 0 rgba(0, 0, 0, 0.2)',
      '--card-elevation-lg': '0 6px 0 rgba(0, 0, 0, 0.2)',
      '--card-elevation-xl': '0 8px 0 rgba(0, 0, 0, 0.2)',
      '--card-elevation-sm-hover': '0 4px 0 rgba(0, 0, 0, 0.25)',
      '--card-elevation-base-hover': '0 6px 0 rgba(0, 0, 0, 0.25)',
      '--card-elevation-lg-hover': '0 8px 0 rgba(0, 0, 0, 0.25)',
      '--card-elevation-xl-hover': '0 10px 0 rgba(0, 0, 0, 0.25)',
      '--card-padding-sm': '18px',
      '--card-padding-base': '24px',
      '--card-padding-lg': '32px',
      '--card-gap-sm': '14px',
      '--card-gap-base': '18px',
      '--card-gap-lg': '24px',
      '--card-bg': '#ffffff',
      '--card-bg-hover': '#fff8f0',
      '--card-bg-active': '#fff0e6',
      '--card-border': '#e52521',
      '--card-border-hover': '#c41e3a',
      '--card-border-active': '#a01729',
      '--card-title-color': '#212121',
      '--card-content-color': '#757575',
      '--card-meta-color': '#e52521'
    },
    'soft-modern': {
      '--card-border-radius': '16px',
      '--card-border-width': '0px',
      '--card-border-style': 'none',
      '--card-elevation-sm': '0 2px 12px rgba(0, 0, 0, 0.08)',
      '--card-elevation-base': '0 4px 20px rgba(0, 0, 0, 0.10)',
      '--card-elevation-lg': '0 8px 32px rgba(0, 0, 0, 0.12)',
      '--card-elevation-xl': '0 16px 48px rgba(0, 0, 0, 0.15)',
      '--card-elevation-sm-hover': '0 4px 16px rgba(0, 0, 0, 0.12)',
      '--card-elevation-base-hover': '0 6px 24px rgba(0, 0, 0, 0.14)',
      '--card-elevation-lg-hover': '0 12px 40px rgba(0, 0, 0, 0.16)',
      '--card-elevation-xl-hover': '0 20px 60px rgba(0, 0, 0, 0.18)',
      '--card-padding-sm': '20px',
      '--card-padding-base': '28px',
      '--card-padding-lg': '36px',
      '--card-gap-sm': '16px',
      '--card-gap-base': '20px',
      '--card-gap-lg': '28px',
      '--card-bg': '#ffffff',
      '--card-bg-hover': '#fafafa',
      '--card-bg-active': '#f5f5f5',
      '--card-border': 'transparent',
      '--card-border-hover': 'transparent',
      '--card-border-active': 'transparent',
      '--card-title-color': '#212121',
      '--card-content-color': '#757575',
      '--card-meta-color': '#999999'
    }
  };
  
  const vars = cardStyles[cardStyle as keyof typeof cardStyles];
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
  --font-size-3xl: 1.875rem;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  --line-height-normal: 1.5;
  --line-height-tight: 1.3;
`;

const createCardPreview = (cardStyle: string, title: string, description: string) => `
  <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Source+Sans+Pro:wght@300;400;600;700&family=Inconsolata:wght@300;400;500;600&display=swap" rel="stylesheet">
  <style>
    .card-container-${cardStyle} { 
      ${getCardCSS(cardStyle)};
      ${getFoundationTokens()}
    }
    
    .card-container-${cardStyle} .card {
      background: var(--card-bg);
      border-radius: var(--card-border-radius);
      border: var(--card-border-width) var(--card-border-style) var(--card-border);
      padding: var(--card-padding-base);
      transition: all 0.2s ease;
      box-shadow: var(--card-elevation-base);
      display: flex;
      flex-direction: column;
      gap: var(--card-gap-base);
    }
    
    .card-container-${cardStyle} .card:hover {
      background: var(--card-bg-hover);
      border-color: var(--card-border-hover);
      box-shadow: var(--card-elevation-base-hover);
    }
    
    .card-container-${cardStyle} .card-sm {
      padding: var(--card-padding-sm);
      gap: var(--card-gap-sm);
      box-shadow: var(--card-elevation-sm);
    }
    
    .card-container-${cardStyle} .card-sm:hover {
      box-shadow: var(--card-elevation-sm-hover);
    }
    
    .card-container-${cardStyle} .card-lg {
      padding: var(--card-padding-lg);
      gap: var(--card-gap-lg);
      box-shadow: var(--card-elevation-lg);
    }
    
    .card-container-${cardStyle} .card-lg:hover {
      box-shadow: var(--card-elevation-lg-hover);
    }
    
    .card-container-${cardStyle} .card-xl {
      padding: var(--card-padding-lg);
      gap: var(--card-gap-lg);
      box-shadow: var(--card-elevation-xl);
    }
    
    .card-container-${cardStyle} .card-xl:hover {
      box-shadow: var(--card-elevation-xl-hover);
    }
    
    .card-container-${cardStyle} .card-title {
      font-family: var(--font-body);
      font-size: var(--font-size-xl);
      font-weight: var(--font-weight-semibold);
      color: var(--card-title-color);
      margin: 0;
      line-height: var(--line-height-tight);
    }
    
    .card-container-${cardStyle} .card-content {
      font-family: var(--font-body);
      font-size: var(--font-size-base);
      color: var(--card-content-color);
      line-height: var(--line-height-normal);
      margin: 0;
    }
    
    .card-container-${cardStyle} .card-meta {
      font-family: var(--font-body);
      font-size: var(--font-size-sm);
      color: var(--card-meta-color);
      font-weight: var(--font-weight-medium);
    }
    
    .card-container-${cardStyle} .card-stats {
      display: flex;
      gap: 16px;
      font-family: var(--font-mono);
      font-size: var(--font-size-sm);
      color: var(--card-content-color);
    }
    
    .card-container-${cardStyle} .card-stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }
    
    .card-container-${cardStyle} .card-stat-value {
      font-weight: var(--font-weight-bold);
      color: var(--card-title-color);
      font-size: var(--font-size-lg);
    }
    
    .card-container-${cardStyle} .card-actions {
      display: flex;
      gap: 12px;
      align-items: center;
    }
    
    .card-container-${cardStyle} .btn-card {
      background: var(--color-primary);
      color: var(--color-text-on-primary);
      border: none;
      padding: 8px 16px;
      border-radius: 24px;
      font-family: var(--font-body);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-medium);
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .card-container-${cardStyle} .btn-card:hover {
      background: #c41e3a;
    }
    
    .card-container-${cardStyle} .btn-card-secondary {
      background: transparent;
      color: var(--color-primary);
      border: 2px solid var(--color-primary);
    }
    
    .card-container-${cardStyle} .btn-card-secondary:hover {
      background: var(--color-primary);
      color: var(--color-text-on-primary);
    }
  </style>
  
  <div class="card-container-${cardStyle}" style="padding: 24px; border-radius: 12px; margin: 16px 0; border: 2px solid #ddd; background: var(--color-background); color: var(--color-text-primary);">
    <h3 style="margin: 0 0 16px 0; color: var(--color-text-primary); font-family: var(--font-display); font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold);">${title}</h3>
    <p style="margin: 0 0 24px 0; color: var(--color-text-secondary); font-size: var(--font-size-sm); font-family: var(--font-body);">${description}</p>
    
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Card Sizes</h4>
        
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="card card-sm">
            <h5 class="card-title" style="font-size: var(--font-size-lg);">Small Card</h5>
            <p class="card-content">Compact card with minimal content and tight spacing.</p>
            <div class="card-meta">⚡ Quick Action</div>
          </div>
          
          <div class="card">
            <h5 class="card-title">Medium Card</h5>
            <p class="card-content">Standard card size with balanced content and comfortable spacing for most use cases.</p>
            <div class="card-actions">
              <button class="btn-card">Action</button>
              <button class="btn-card btn-card-secondary">Secondary</button>
            </div>
          </div>
        </div>
      </div>
      
      <div>
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Content Types</h4>
        
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="card">
            <h5 class="card-title">Statistics Card</h5>
            <div class="card-stats">
              <div class="card-stat">
                <div class="card-stat-value">85</div>
                <div>WPM</div>
              </div>
              <div class="card-stat">
                <div class="card-stat-value">97%</div>
                <div>Accuracy</div>
              </div>
              <div class="card-stat">
                <div class="card-stat-value">12</div>
                <div>Level</div>
              </div>
            </div>
          </div>
          
          <div class="card">
            <h5 class="card-title">Player Profile</h5>
            <p class="card-content">Super Mario typing champion with incredible speed and accuracy.</p>
            <div class="card-meta">🏆 Champion • Last active: 2 hours ago</div>
          </div>
        </div>
      </div>
    </div>
    
    <div>
      <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-family: var(--font-body); font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Typing Game Context</h4>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px;">
        <div class="card">
          <h5 class="card-title">Level 3-1</h5>
          <p class="card-content">Classic castle level with challenging text passages and bonus coins.</p>
          <div class="card-stats">
            <div class="card-stat">
              <div class="card-stat-value">★★★</div>
              <div>Difficulty</div>
            </div>
            <div class="card-stat">
              <div class="card-stat-value">500</div>
              <div>Points</div>
            </div>
          </div>
          <div class="card-actions">
            <button class="btn-card">Play Level</button>
          </div>
        </div>
        
        <div class="card">
          <h5 class="card-title">Daily Challenge</h5>
          <p class="card-content">Type the Mushroom Kingdom declaration in under 60 seconds!</p>
          <div class="card-meta">🎯 Expires in 4 hours</div>
          <div class="card-actions">
            <button class="btn-card">Start Challenge</button>
          </div>
        </div>
        
        <div class="card">
          <h5 class="card-title">Leaderboard</h5>
          <p class="card-content">Your current ranking among all Mario typing champions worldwide.</p>
          <div class="card-stats">
            <div class="card-stat">
              <div class="card-stat-value">#47</div>
              <div>Global Rank</div>
            </div>
          </div>
          <div class="card-actions">
            <button class="btn-card btn-card-secondary">View Full</button>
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
      <h2 style="margin: 0 0 24px 0; text-align: center; font-size: 2rem; color: #212121;">Card Style Options Comparison</h2>
      <p style="margin: 0 0 32px 0; text-align: center; color: #757575; max-width: 600px; margin-left: auto; margin-right: auto;">Choose the card style that best complements your design system: Classic Mario colors, Modern Pixel typography, Rounded Gaming iconography, Rounded Modern buttons, and Clean Modern inputs. Each style offers different elevation approaches and visual personality.</p>
      
      ${createCardPreview(
        'clean-elevation',
        'Option 1: Clean Elevation',
        'Subtle elevation with clean shadows and minimal borders. Perfect balance of professionalism and depth with traditional Material Design influence and smooth hover transitions.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createCardPreview(
        'gaming-vibrant',
        'Option 2: Gaming Vibrant',
        'Bold gaming-style cards with strong borders and flat drop shadows. Authentic retro gaming aesthetic with vibrant Mario colors and confident visual presence.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createCardPreview(
        'soft-modern',
        'Option 3: Soft Modern',
        'Borderless cards with generous rounded corners and soft shadows. Modern and approachable design with subtle depth and comfortable spacing that complements rounded buttons.'
      )}
    </div>
  `,
};

export const Option1_CleanElevation: Story = {
  name: '1. Clean Elevation',
  render: () => createCardPreview(
    'clean-elevation',
    'Option 1: Clean Elevation',
    'Subtle elevation with clean shadows and minimal borders. Perfect balance of professionalism and depth with traditional Material Design influence and smooth hover transitions.'
  ),
};

export const Option2_GamingVibrant: Story = {
  name: '✅ 2. Gaming Vibrant',
  render: () => createCardPreview(
    'gaming-vibrant',
    'Option 2: Gaming Vibrant',
    'Bold gaming-style cards with strong borders and flat drop shadows. Authentic retro gaming aesthetic with vibrant Mario colors and confident visual presence.'
  ),
};

export const Option3_SoftModern: Story = {
  name: '3. Soft Modern',
  render: () => createCardPreview(
    'soft-modern',
    'Option 3: Soft Modern',
    'Borderless cards with generous rounded corners and soft shadows. Modern and approachable design with subtle depth and comfortable spacing that complements rounded buttons.'
  ),
};