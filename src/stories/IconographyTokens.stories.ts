import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Foundation/Iconography Tokens',
  parameters: {
    docs: {
      description: {
        component: 'Iconography tokens for the Mario Typing Game. Choose one of three icon system approaches that complement your Classic Mario + Modern Pixel aesthetic.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const getIconographyCSS = (iconography: string) => {
  const iconographies = {
    'pixel-perfect': {
      '--icon-library': '"pixel-icons"',
      '--icon-style': '"8bit"',
      '--icon-size-xs': '12px',
      '--icon-size-sm': '16px',
      '--icon-size-base': '24px',
      '--icon-size-lg': '32px',
      '--icon-size-xl': '48px',
      '--icon-size-2xl': '64px',
      '--icon-grid': '8px',
      '--icon-stroke-width': '0',
      '--icon-stroke-style': '"none"',
      '--icon-color-primary': '#212121',
      '--icon-color-secondary': '#757575',
      '--icon-color-accent': '#e52521',
      '--icon-color-success': '#00c851',
      '--icon-color-warning': '#ff8f00',
      '--icon-color-error': '#d32f2f'
    },
    'rounded-gaming': {
      '--icon-library': '"gaming-icons"',
      '--icon-style': '"rounded"',
      '--icon-size-xs': '14px',
      '--icon-size-sm': '18px',
      '--icon-size-base': '24px',
      '--icon-size-lg': '32px',
      '--icon-size-xl': '48px',
      '--icon-size-2xl': '64px',
      '--icon-grid': '4px',
      '--icon-stroke-width': '2px',
      '--icon-stroke-style': '"rounded"',
      '--icon-color-primary': '#212121',
      '--icon-color-secondary': '#757575',
      '--icon-color-accent': '#e52521',
      '--icon-color-success': '#00c851',
      '--icon-color-warning': '#ff8f00',
      '--icon-color-error': '#d32f2f'
    },
    'modern-outline': {
      '--icon-library': '"lucide"',
      '--icon-style': '"outline"',
      '--icon-size-xs': '16px',
      '--icon-size-sm': '20px',
      '--icon-size-base': '24px',
      '--icon-size-lg': '28px',
      '--icon-size-xl': '32px',
      '--icon-size-2xl': '48px',
      '--icon-grid': '2px',
      '--icon-stroke-width': '1.5px',
      '--icon-stroke-style': '"rounded"',
      '--icon-color-primary': '#212121',
      '--icon-color-secondary': '#757575',
      '--icon-color-accent': '#e52521',
      '--icon-color-success': '#00c851',
      '--icon-color-warning': '#ff8f00',
      '--icon-color-error': '#d32f2f'
    }
  };
  
  const vars = iconographies[iconography as keyof typeof iconographies];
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

const createPixelIcon = (size: string, color: string, type: string) => {
  const iconMap: Record<string, string> = {
    play: '▶',
    pause: '⏸',
    stop: '⏹',
    settings: '⚙',
    keyboard: '⌨',
    stats: '📊',
    home: '🏠',
    star: '⭐'
  };
  
  return `<span style="
    display: inline-block;
    width: ${size};
    height: ${size};
    font-size: calc(${size} * 0.7);
    color: ${color};
    text-align: center;
    line-height: ${size};
    font-family: monospace;
    image-rendering: pixelated;
  ">${iconMap[type] || '■'}</span>`;
};

const createRoundedIcon = (size: string, color: string, type: string) => {
  const sizeNum = parseInt(size);
  const strokeWidth = Math.max(1.5, sizeNum * 0.08);
  
  const iconPaths: Record<string, string> = {
    play: 'M8 5v14l11-7z',
    pause: 'M6 4h4v16H6zM14 4h4v16h-4z',
    stop: 'M6 6h12v12H6z',
    settings: 'M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z',
    keyboard: 'M2 6h20v12H2z M6 10h4 M6 14h8 M15 14h3',
    stats: 'M8 3v18 M16 8v13 M12 14v7',
    home: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z',
    star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
  };
  
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">
    <path d="${iconPaths[type] || 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'}"/>
  </svg>`;
};

const createOutlineIcon = (size: string, color: string, type: string) => {
  return createRoundedIcon(size, color, type).replace('stroke-linecap="round" stroke-linejoin="round"', 'stroke-linecap="square" stroke-linejoin="miter"');
};

const createIconographyPreview = (iconography: string, title: string, description: string) => {
  const iconCreator = iconography === 'pixel-perfect' ? createPixelIcon : 
                     iconography === 'rounded-gaming' ? createRoundedIcon : createOutlineIcon;
  
  return `
    <style>
      .iconography-container { 
        ${getIconographyCSS(iconography)};
        ${getClassicMarioColors()}
      }
    </style>
    <div class="iconography-container" style="padding: 24px; border-radius: 12px; margin: 16px 0; border: 2px solid #ddd; background: var(--color-background); color: var(--color-text-primary);">
      <h3 style="margin: 0 0 16px 0; color: var(--color-text-primary); font-family: 'Press Start 2P', monospace; font-size: 18px;">${title}</h3>
      <p style="margin: 0 0 24px 0; color: var(--color-text-secondary); font-size: 14px; line-height: 1.5;">${description}</p>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
        <div>
          <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-size: 16px; font-weight: 600;">Icon Sizes</h4>
          
          <div style="background: var(--color-surface); padding: 16px; border-radius: 6px; border: 1px solid var(--color-outline); margin-bottom: 16px;">
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
              <div style="min-width: 80px; font-size: 12px; color: var(--color-text-secondary);">XS (${iconography === 'pixel-perfect' ? '12px' : iconography === 'rounded-gaming' ? '14px' : '16px'})</div>
              ${iconCreator(iconography === 'pixel-perfect' ? '12px' : iconography === 'rounded-gaming' ? '14px' : '16px', 'var(--icon-color-primary)', 'play')}
              ${iconCreator(iconography === 'pixel-perfect' ? '12px' : iconography === 'rounded-gaming' ? '14px' : '16px', 'var(--icon-color-accent)', 'settings')}
              ${iconCreator(iconography === 'pixel-perfect' ? '12px' : iconography === 'rounded-gaming' ? '14px' : '16px', 'var(--icon-color-secondary)', 'keyboard')}
            </div>
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
              <div style="min-width: 80px; font-size: 12px; color: var(--color-text-secondary);">SM (${iconography === 'pixel-perfect' ? '16px' : iconography === 'rounded-gaming' ? '18px' : '20px'})</div>
              ${iconCreator(iconography === 'pixel-perfect' ? '16px' : iconography === 'rounded-gaming' ? '18px' : '20px', 'var(--icon-color-primary)', 'play')}
              ${iconCreator(iconography === 'pixel-perfect' ? '16px' : iconography === 'rounded-gaming' ? '18px' : '20px', 'var(--icon-color-accent)', 'settings')}
              ${iconCreator(iconography === 'pixel-perfect' ? '16px' : iconography === 'rounded-gaming' ? '18px' : '20px', 'var(--icon-color-secondary)', 'keyboard')}
            </div>
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
              <div style="min-width: 80px; font-size: 12px; color: var(--color-text-secondary);">Base (24px)</div>
              ${iconCreator('24px', 'var(--icon-color-primary)', 'play')}
              ${iconCreator('24px', 'var(--icon-color-accent)', 'settings')}
              ${iconCreator('24px', 'var(--icon-color-secondary)', 'keyboard')}
            </div>
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="min-width: 80px; font-size: 12px; color: var(--color-text-secondary);">LG (${iconography === 'modern-outline' ? '28px' : '32px'})</div>
              ${iconCreator(iconography === 'modern-outline' ? '28px' : '32px', 'var(--icon-color-primary)', 'play')}
              ${iconCreator(iconography === 'modern-outline' ? '28px' : '32px', 'var(--icon-color-accent)', 'settings')}
              ${iconCreator(iconography === 'modern-outline' ? '28px' : '32px', 'var(--icon-color-secondary)', 'keyboard')}
            </div>
          </div>
        </div>
        
        <div>
          <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-size: 16px; font-weight: 600;">Icon System</h4>
          
          <div style="background: var(--color-surface); padding: 16px; border-radius: 6px; border: 1px solid var(--color-outline);">
            <div style="margin-bottom: 12px;">
              <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Library</div>
              <div style="font-family: monospace; color: var(--color-text-primary);">${iconography === 'pixel-perfect' ? 'pixel-icons' : iconography === 'rounded-gaming' ? 'gaming-icons' : 'lucide'}</div>
            </div>
            <div style="margin-bottom: 12px;">
              <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Style</div>
              <div style="font-family: monospace; color: var(--color-text-primary);">${iconography === 'pixel-perfect' ? '8bit' : iconography === 'rounded-gaming' ? 'rounded' : 'outline'}</div>
            </div>
            <div style="margin-bottom: 12px;">
              <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Grid</div>
              <div style="font-family: monospace; color: var(--color-text-primary);">${iconography === 'pixel-perfect' ? '8px' : iconography === 'rounded-gaming' ? '4px' : '2px'}</div>
            </div>
            <div>
              <div style="font-size: 12px; color: var(--color-text-secondary); margin-bottom: 4px;">Stroke</div>
              <div style="font-family: monospace; color: var(--color-text-primary);">${iconography === 'pixel-perfect' ? 'none' : iconography === 'rounded-gaming' ? '2px' : '1.5px'}</div>
            </div>
          </div>
        </div>
      </div>
      
      <div style="margin-top: 24px;">
        <h4 style="color: var(--color-text-primary); margin: 0 0 16px 0; font-size: 16px; font-weight: 600;">Typing Game UI</h4>
        <div style="background: var(--color-surface); padding: 20px; border-radius: 8px; border: 1px solid var(--color-outline);">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
            <div style="display: flex; align-items: center; gap: 12px;">
              ${iconCreator('24px', 'var(--icon-color-primary)', 'keyboard')}
              <span style="font-family: 'Press Start 2P', monospace; font-size: 14px; color: var(--color-text-primary);">Mario Typing</span>
            </div>
            <div style="display: flex; gap: 8px;">
              ${iconCreator('20px', 'var(--icon-color-secondary)', 'stats')}
              ${iconCreator('20px', 'var(--icon-color-secondary)', 'settings')}
            </div>
          </div>
          
          <div style="display: flex; gap: 12px; margin-bottom: 16px;">
            <button style="background: var(--color-primary); color: var(--color-text-on-primary); border: none; padding: 12px 16px; border-radius: 6px; display: flex; align-items: center; gap: 8px; cursor: pointer;">
              ${iconCreator('18px', 'var(--color-text-on-primary)', 'play')}
              <span style="font-size: 14px;">Start</span>
            </button>
            <button style="background: var(--color-surface-variant); color: var(--color-text-primary); border: 1px solid var(--color-outline); padding: 12px 16px; border-radius: 6px; display: flex; align-items: center; gap: 8px; cursor: pointer;">
              ${iconCreator('18px', 'var(--color-text-primary)', 'pause')}
              <span style="font-size: 14px;">Pause</span>
            </button>
            <button style="background: var(--color-surface-variant); color: var(--color-text-primary); border: 1px solid var(--color-outline); padding: 12px 16px; border-radius: 6px; display: flex; align-items: center; gap: 8px; cursor: pointer;">
              ${iconCreator('18px', 'var(--color-text-primary)', 'stop')}
              <span style="font-size: 14px;">Stop</span>
            </button>
          </div>
          
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center; gap: 8px;">
              ${iconCreator('16px', 'var(--icon-color-success)', 'star')}
              <span style="font-size: 12px; color: var(--color-text-secondary);">Score: 1,250</span>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              ${iconCreator('16px', 'var(--icon-color-secondary)', 'home')}
              <span style="font-size: 12px; color: var(--color-text-secondary);">Level 3-1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
};

export const _Overview: Story = {
  name: 'Overview',
  render: () => `
    <div style="padding: 16px;">
      <h2 style="margin: 0 0 24px 0; text-align: center; font-size: 2rem; color: #212121;">Iconography Options Comparison</h2>
      <p style="margin: 0 0 32px 0; text-align: center; color: #757575; max-width: 600px; margin-left: auto; margin-right: auto;">Choose the icon system that best complements your Classic Mario colors and Modern Pixel typography. Each system offers different levels of detail and gaming authenticity.</p>
      
      ${createIconographyPreview(
        'pixel-perfect',
        'Option 1: Pixel Perfect',
        'Ultra-authentic 8-bit pixel icons perfectly matching the retro gaming aesthetic. Uses emoji and pixel fonts for maximum nostalgia and grid-aligned precision.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createIconographyPreview(
        'rounded-gaming',
        'Option 2: Rounded Gaming',
        'Modern gaming-inspired icons with rounded corners and subtle stroke. Balances retro feel with contemporary usability and smooth scaling.'
      )}
      
      <div style="margin: 32px 0;"></div>
      
      ${createIconographyPreview(
        'modern-outline',
        'Option 3: Modern Outline',
        'Clean, minimal outline icons from Lucide. Provides excellent readability and accessibility while maintaining professional game UI standards.'
      )}
    </div>
  `,
};

export const Option1_PixelPerfect: Story = {
  name: '1. Pixel Perfect',
  render: () => createIconographyPreview(
    'pixel-perfect',
    'Option 1: Pixel Perfect',
    'Ultra-authentic 8-bit pixel icons perfectly matching the retro gaming aesthetic. Uses emoji and pixel fonts for maximum nostalgia and grid-aligned precision.'
  ),
};

export const Option2_RoundedGaming: Story = {
  name: '✅ 2. Rounded Gaming',
  render: () => createIconographyPreview(
    'rounded-gaming',
    'Option 2: Rounded Gaming',
    'Modern gaming-inspired icons with rounded corners and subtle stroke. Balances retro feel with contemporary usability and smooth scaling.'
  ),
};

export const Option3_ModernOutline: Story = {
  name: '3. Modern Outline',
  render: () => createIconographyPreview(
    'modern-outline',
    'Option 3: Modern Outline',
    'Clean, minimal outline icons from Lucide. Provides excellent readability and accessibility while maintaining professional game UI standards.'
  ),
};