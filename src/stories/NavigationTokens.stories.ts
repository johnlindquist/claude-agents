import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Phase 3.2 - Navigation Tokens',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Navigation organism components for the Mario typing game design system.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

// Read design system state to show checkmark for selected option
const getSelectionStatus = () => {
  // For browser environment, return the selected option from our design system state
  // In a real implementation, this would come from a state management system
  return 'Floating Action Nav';
};

// Overview story showing all three navigation options
export const Overview: Story = {
  render: () => {
    const selectedOption = getSelectionStatus();
    
    return `
      <style>
        /* Basic token setup for selected theme */
        :root {
          /* Colors - Classic Mario theme */
          --color-mario-red: #e52521;
          --color-mario-blue: #1976d2;
          --color-mario-yellow: #ffd700;
          --color-mario-green: #00c851;
          --color-primary: var(--color-mario-red);
          --color-secondary: var(--color-mario-blue);
          --color-accent: var(--color-mario-yellow);
          --color-success: var(--color-mario-green);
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
          
          /* Typography - Modern Pixel theme */
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-family-mono: 'Inconsolata', 'Monaco', 'Courier New', monospace;
          --font-size-xs: 0.75rem;
          --font-size-sm: 0.875rem;
          --font-size-base: 1rem;
          --font-size-lg: 1.125rem;
          --font-size-xl: 1.25rem;
          --font-size-2xl: 1.5rem;
          --font-size-3xl: 1.875rem;
          --font-size-4xl: 2.25rem;
          --font-size-5xl: 3rem;
          --font-weight-medium: 500;
          --font-weight-semibold: 600;
          
          /* Icons - Rounded Gaming theme */
          --icon-size-xs: 14px;
          --icon-size-sm: 18px;
          --icon-size-base: 24px;
          --icon-size-lg: 32px;
          --icon-size-xl: 48px;
          --icon-size-2xl: 64px;
        }
        
        /* Apply selected theme tokens */
        :root {
          color-scheme: light;
        }
        
        .navigation-overview {
          display: flex;
          flex-direction: column;
          gap: 48px;
          padding: 24px;
          background: var(--color-background);
          min-height: 100vh;
          font-family: var(--font-family-body);
        }
        
        .navigation-option {
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          padding: 24px;
          background: white;
        }
        
        .navigation-option.selected {
          border-color: var(--color-primary);
          background: #fff8f0;
        }
        
        .option-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
          font-family: var(--font-family-display);
          font-size: var(--font-size-lg);
          font-weight: 600;
          color: var(--color-text-primary);
        }
        
        .checkmark {
          color: var(--color-success);
          font-size: var(--font-size-xl);
        }
        
        .option-description {
          margin-bottom: 20px;
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          line-height: 1.5;
        }
        
        /* Gaming Header Nav Styles */
        .nav-container-gaming-header[data-navigation="gaming-header"] .gaming-header-nav {
          height: var(--nav-height);
          padding: var(--nav-padding);
          background: var(--nav-bg);
          border: var(--nav-border-width) var(--nav-border-style) var(--nav-border);
          border-radius: var(--nav-border-radius);
          box-shadow: var(--nav-shadow);
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.2s ease;
        }
        
        .nav-container-gaming-header[data-navigation="gaming-header"] .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--nav-brand-text);
          font-size: var(--nav-brand-size);
          color: var(--nav-brand-color);
          font-weight: 700;
        }
        
        .nav-container-gaming-header[data-navigation="gaming-header"] .nav-logo {
          width: var(--nav-logo-size);
          height: var(--nav-logo-size);
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }
        
        .nav-container-gaming-header[data-navigation="gaming-header"] .nav-items {
          display: flex;
          gap: var(--nav-gap);
          align-items: center;
        }
        
        .nav-container-gaming-header[data-navigation="gaming-header"] .nav-item {
          padding: var(--nav-item-padding);
          background: var(--nav-item-bg);
          border-radius: var(--nav-item-border-radius);
          color: var(--nav-item-text);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        .nav-container-gaming-header[data-navigation="gaming-header"] .nav-item:hover {
          background: var(--nav-item-bg-hover);
          color: var(--nav-item-text-hover);
        }
        
        .nav-container-gaming-header[data-navigation="gaming-header"] .nav-item.active {
          background: var(--nav-item-bg-active);
          color: var(--nav-item-text-active);
        }
        
        .nav-container-gaming-header[data-navigation="gaming-header"] .nav-icon {
          width: var(--nav-icon-size);
          height: var(--nav-icon-size);
          fill: currentColor;
        }
        
        /* Side Panel Nav Styles */
        .nav-container-side-panel[data-navigation="side-panel"] {
          display: flex;
          min-height: 400px;
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .side-panel-nav {
          width: var(--nav-width);
          padding: var(--nav-padding);
          background: var(--nav-bg);
          display: flex;
          flex-direction: column;
          gap: var(--nav-section-gap);
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--nav-brand-text);
          font-size: var(--nav-brand-size);
          color: var(--nav-brand-color);
          font-weight: 700;
          margin-bottom: 8px;
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-logo {
          width: var(--nav-logo-size);
          height: var(--nav-logo-size);
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-section {
          background: var(--nav-section-bg);
          border: 3px solid var(--nav-section-border);
          border-radius: var(--nav-section-border-radius);
          box-shadow: var(--nav-section-shadow);
          padding: 18px;
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-section-header {
          font-family: var(--nav-section-header-text);
          font-size: var(--nav-section-header-size);
          font-weight: var(--nav-section-header-weight);
          color: var(--nav-section-header-color);
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-items {
          display: flex;
          flex-direction: column;
          gap: var(--nav-gap);
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-item {
          padding: var(--nav-item-padding);
          background: var(--nav-item-bg);
          border-radius: var(--nav-item-border-radius);
          color: var(--nav-item-text);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: var(--nav-item-gap);
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-item:hover {
          background: var(--nav-item-bg-hover);
          color: var(--nav-item-text-hover);
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-item.active {
          background: var(--nav-item-bg-active);
          color: var(--nav-item-text-active);
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .nav-icon {
          width: var(--nav-icon-size);
          height: var(--nav-icon-size);
          fill: currentColor;
        }
        
        .nav-container-side-panel[data-navigation="side-panel"] .content-area {
          flex: 1;
          padding: 32px;
          background: var(--color-surface);
          color: var(--color-text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-style: italic;
          color: var(--color-text-secondary);
        }
        
        /* Floating Action Nav Styles */
        .nav-container-floating-action[data-navigation="floating-action"] {
          position: relative;
          min-height: 300px;
          background: linear-gradient(135deg, var(--color-background) 0%, #f0f8ff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .floating-action-nav {
          height: var(--nav-height);
          padding: var(--nav-padding);
          background: var(--nav-bg);
          border-radius: var(--nav-border-radius);
          box-shadow: var(--nav-shadow);
          backdrop-filter: blur(var(--nav-backdrop-blur));
          display: flex;
          align-items: center;
          gap: var(--nav-gap);
          transition: all 0.3s ease;
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .floating-action-nav:hover {
          box-shadow: var(--nav-shadow-hover);
          background: var(--nav-bg-hover);
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .nav-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--nav-brand-text);
          font-size: var(--nav-brand-size);
          color: var(--nav-brand-color);
          font-weight: 600;
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .nav-logo {
          width: var(--nav-logo-size);
          height: var(--nav-logo-size);
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .nav-items {
          display: flex;
          gap: 4px;
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .nav-item {
          padding: var(--nav-item-padding);
          background: var(--nav-item-bg);
          border-radius: var(--nav-item-border-radius);
          color: var(--nav-item-text);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .nav-item:hover {
          background: var(--nav-item-bg-hover);
          color: var(--nav-item-text-hover);
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .nav-item.active {
          background: var(--nav-item-bg-active);
          color: var(--nav-item-text-active);
        }
        
        .nav-container-floating-action[data-navigation="floating-action"] .nav-icon {
          width: var(--nav-icon-size);
          height: var(--nav-icon-size);
          fill: currentColor;
        }
      </style>
      
      <div class="navigation-overview">
        <!-- Option 1: Gaming Header Nav -->
        <div class="navigation-option ${selectedOption === 'Gaming Header Nav' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Gaming Header Nav' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 1: Gaming Header Nav</span>
          </div>
          <div class="option-description">
            Bold horizontal navigation with Mario red borders, coin/star icons, and pill-shaped nav items matching our Rounded Modern button style. Features gaming-style drop shadows and authentic retro arcade aesthetic.
          </div>
          <div class="nav-container-gaming-header" data-navigation="gaming-header">
            <div class="gaming-header-nav">
              <div class="nav-brand">
                <div class="nav-logo">🍄</div>
                <span>Mario Type</span>
              </div>
              <div class="nav-items">
                <a href="#" class="nav-item active">
                  <span class="nav-icon">🏠</span>
                  Home
                </a>
                <a href="#" class="nav-item">
                  <span class="nav-icon">⌨️</span>
                  Practice
                </a>
                <a href="#" class="nav-item">
                  <span class="nav-icon">🏆</span>
                  Leaderboard
                </a>
                <a href="#" class="nav-item">
                  <span class="nav-icon">⭐</span>
                  Progress
                </a>
                <a href="#" class="nav-item">
                  <span class="nav-icon">🪙</span>
                  325
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Option 2: Side Panel Dashboard -->
        <div class="navigation-option ${selectedOption === 'Side Panel Dashboard' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Side Panel Dashboard' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 2: Side Panel Dashboard</span>
          </div>
          <div class="option-description">
            Vertical navigation with card-style sections using our Gaming Vibrant card tokens. Features organized sections for typing game features with rounded gaming icons and clean modern styling that matches our input design.
          </div>
          <div class="nav-container-side-panel" data-navigation="side-panel">
            <div class="side-panel-nav">
              <div class="nav-brand">
                <div class="nav-logo">🍄</div>
                <span>Mario Type</span>
              </div>
              
              <div class="nav-section">
                <div class="nav-section-header">Practice</div>
                <div class="nav-items">
                  <a href="#" class="nav-item active">
                    <span class="nav-icon">⌨️</span>
                    Typing Test
                  </a>
                  <a href="#" class="nav-item">
                    <span class="nav-icon">🎯</span>
                    Word Practice
                  </a>
                  <a href="#" class="nav-item">
                    <span class="nav-icon">⚡</span>
                    Speed Challenge
                  </a>
                </div>
              </div>
              
              <div class="nav-section">
                <div class="nav-section-header">Progress</div>
                <div class="nav-items">
                  <a href="#" class="nav-item">
                    <span class="nav-icon">📊</span>
                    Statistics
                  </a>
                  <a href="#" class="nav-item">
                    <span class="nav-icon">🏆</span>
                    Achievements
                  </a>
                  <a href="#" class="nav-item">
                    <span class="nav-icon">⭐</span>
                    Level Progress
                  </a>
                </div>
              </div>
              
              <div class="nav-section">
                <div class="nav-section-header">Settings</div>
                <div class="nav-items">
                  <a href="#" class="nav-item">
                    <span class="nav-icon">⚙️</span>
                    Preferences
                  </a>
                  <a href="#" class="nav-item">
                    <span class="nav-icon">🔊</span>
                    Sound
                  </a>
                </div>
              </div>
            </div>
            <div class="content-area">
              Main typing game content area
            </div>
          </div>
        </div>
        
        <!-- Option 3: Floating Action Nav -->
        <div class="navigation-option ${selectedOption === 'Floating Action Nav' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Floating Action Nav' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 3: Floating Action Nav</span>
          </div>
          <div class="option-description">
            Modern overlay navigation with soft shadows, rounded elements, and contextual typing game actions. Features backdrop blur effects and elegant floating design that stays unobtrusive during gameplay.
          </div>
          <div class="nav-container-floating-action" data-navigation="floating-action">
            <div class="floating-action-nav">
              <div class="nav-brand">
                <div class="nav-logo">🍄</div>
                <span>Mario Type</span>
              </div>
              <div class="nav-items">
                <a href="#" class="nav-item active" title="Home">
                  <span class="nav-icon">🏠</span>
                </a>
                <a href="#" class="nav-item" title="Practice">
                  <span class="nav-icon">⌨️</span>
                </a>
                <a href="#" class="nav-item" title="Progress">
                  <span class="nav-icon">📊</span>
                </a>
                <a href="#" class="nav-item" title="Settings">
                  <span class="nav-icon">⚙️</span>
                </a>
                <a href="#" class="nav-item" title="Coins: 325">
                  <span class="nav-icon">🪙</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

// Individual stories for each option
export const GamingHeaderNav: Story = {
  name: `Option 1: Gaming Header Nav ${getSelectionStatus() === 'Gaming Header Nav' ? '✅' : ''}`,
  render: () => {
    return `
      <style>
        /* Basic token setup */
        :root {
          --color-mario-red: #e52521;
          --color-mario-blue: #1976d2;
          --color-mario-yellow: #ffd700;
          --color-mario-green: #00c851;
          --color-primary: var(--color-mario-red);
          --color-secondary: var(--color-mario-blue);
          --color-accent: var(--color-mario-yellow);
          --color-success: var(--color-mario-green);
          --color-background: #87ceeb;
          --color-surface: #ffffff;
          --color-text-primary: #212121;
          --color-text-secondary: #757575;
          --color-text-on-primary: #ffffff;
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-xl: 1.25rem;
        }
        
        /* Gaming Header Navigation Tokens */
        :root[data-navigation="gaming-header"] {
          --nav-height: 64px;
          --nav-padding: 0 24px;
          --nav-gap: 16px;
          --nav-item-padding: 12px 20px;
          --nav-border-radius: 8px;
          --nav-item-border-radius: 9999px;
          --nav-border-width: 3px;
          --nav-border-style: solid;
          --nav-bg: var(--color-surface);
          --nav-border: var(--color-primary);
          --nav-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
          --nav-item-bg: transparent;
          --nav-item-bg-hover: var(--color-accent);
          --nav-item-bg-active: var(--color-primary);
          --nav-item-text: var(--color-text-primary);
          --nav-item-text-hover: var(--color-text-primary);
          --nav-item-text-active: var(--color-text-on-primary);
          --nav-logo-size: 40px;
          --nav-brand-text: var(--font-family-display);
          --nav-brand-size: var(--font-size-xl);
          --nav-brand-color: var(--color-primary);
        }
        
        body { margin: 0; padding: 24px; background: var(--color-background); }
        
        .nav-container[data-navigation="gaming-header"] .gaming-header-nav {
          height: var(--nav-height);
          padding: var(--nav-padding);
          background: var(--nav-bg);
          border: var(--nav-border-width) var(--nav-border-style) var(--nav-border);
          border-radius: var(--nav-border-radius);
          box-shadow: var(--nav-shadow);
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: all 0.2s ease;
        }
        
        .nav-container[data-navigation="gaming-header"] .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--nav-brand-text);
          font-size: var(--nav-brand-size);
          color: var(--nav-brand-color);
          font-weight: 700;
        }
        
        .nav-container[data-navigation="gaming-header"] .nav-logo {
          width: var(--nav-logo-size);
          height: var(--nav-logo-size);
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }
        
        .nav-container[data-navigation="gaming-header"] .nav-items {
          display: flex;
          gap: var(--nav-gap);
          align-items: center;
        }
        
        .nav-container[data-navigation="gaming-header"] .nav-item {
          padding: var(--nav-item-padding);
          background: var(--nav-item-bg);
          border-radius: var(--nav-item-border-radius);
          color: var(--nav-item-text);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        .nav-container[data-navigation="gaming-header"] .nav-item:hover {
          background: var(--nav-item-bg-hover);
          color: var(--nav-item-text-hover);
        }
        
        .nav-container[data-navigation="gaming-header"] .nav-item.active {
          background: var(--nav-item-bg-active);
          color: var(--nav-item-text-active);
        }
      </style>
      
      <div class="nav-container" data-navigation="gaming-header">
        <div class="gaming-header-nav">
          <div class="nav-brand">
            <div class="nav-logo">🍄</div>
            <span>Mario Type</span>
          </div>
          <div class="nav-items">
            <a href="#" class="nav-item active">
              <span class="nav-icon">🏠</span>
              Home
            </a>
            <a href="#" class="nav-item">
              <span class="nav-icon">⌨️</span>
              Practice
            </a>
            <a href="#" class="nav-item">
              <span class="nav-icon">🏆</span>
              Leaderboard
            </a>
            <a href="#" class="nav-item">
              <span class="nav-icon">⭐</span>
              Progress
            </a>
            <a href="#" class="nav-item">
              <span class="nav-icon">🪙</span>
              325
            </a>
          </div>
        </div>
      </div>
    `;
  },
};

export const SidePanelDashboard: Story = {
  name: `Option 2: Side Panel Dashboard ${getSelectionStatus() === 'Side Panel Dashboard' ? '✅' : ''}`,
  render: () => {
    return `
      <style>
        /* Basic token setup */
        :root {
          --color-mario-red: #e52521;
          --color-primary: var(--color-mario-red);
          --color-accent: #ffd700;
          --color-background: #87ceeb;
          --color-surface: #ffffff;
          --color-surface-variant: #f5f5f5;
          --color-text-primary: #212121;
          --color-text-secondary: #757575;
          --color-text-on-primary: #ffffff;
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-sm: 0.875rem;
          --font-size-2xl: 1.5rem;
        }
        
        /* Side Panel Navigation Tokens */
        :root[data-navigation="side-panel"] {
          --nav-width: 280px;
          --nav-padding: 24px;
          --nav-gap: 8px;
          --nav-item-padding: 16px;
          --nav-item-gap: 12px;
          --nav-section-gap: 32px;
          --nav-border-radius: 0px;
          --nav-item-border-radius: 8px;
          --nav-section-border-radius: 12px;
          --nav-bg: var(--color-surface-variant);
          --nav-item-bg: transparent;
          --nav-item-bg-hover: var(--color-surface);
          --nav-item-bg-active: var(--color-primary);
          --nav-item-text: var(--color-text-primary);
          --nav-item-text-active: var(--color-text-on-primary);
          --nav-section-bg: var(--color-surface);
          --nav-section-border: var(--color-primary);
          --nav-section-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
          --nav-logo-size: 48px;
          --nav-brand-text: var(--font-family-display);
          --nav-brand-size: var(--font-size-2xl);
          --nav-brand-color: var(--color-primary);
          --nav-section-header-text: var(--font-family-body);
          --nav-section-header-size: var(--font-size-sm);
          --nav-section-header-weight: 600;
          --nav-section-header-color: var(--color-text-secondary);
        }
        
        body { margin: 0; background: var(--color-background); }
        
        .nav-container[data-navigation="side-panel"] {
          display: flex;
          min-height: 100vh;
        }
        
        .nav-container[data-navigation="side-panel"] .side-panel-nav {
          width: var(--nav-width);
          padding: var(--nav-padding);
          background: var(--nav-bg);
          display: flex;
          flex-direction: column;
          gap: var(--nav-section-gap);
        }
        
        .nav-container[data-navigation="side-panel"] .nav-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: var(--nav-brand-text);
          font-size: var(--nav-brand-size);
          color: var(--nav-brand-color);
          font-weight: 700;
          margin-bottom: 8px;
        }
        
        .nav-container[data-navigation="side-panel"] .nav-logo {
          width: var(--nav-logo-size);
          height: var(--nav-logo-size);
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
        }
        
        .nav-container[data-navigation="side-panel"] .nav-section {
          background: var(--nav-section-bg);
          border: 3px solid var(--nav-section-border);
          border-radius: var(--nav-section-border-radius);
          box-shadow: var(--nav-section-shadow);
          padding: 18px;
        }
        
        .nav-container[data-navigation="side-panel"] .nav-section-header {
          font-family: var(--nav-section-header-text);
          font-size: var(--nav-section-header-size);
          font-weight: var(--nav-section-header-weight);
          color: var(--nav-section-header-color);
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .nav-container[data-navigation="side-panel"] .nav-items {
          display: flex;
          flex-direction: column;
          gap: var(--nav-gap);
        }
        
        .nav-container[data-navigation="side-panel"] .nav-item {
          padding: var(--nav-item-padding);
          background: var(--nav-item-bg);
          border-radius: var(--nav-item-border-radius);
          color: var(--nav-item-text);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: var(--nav-item-gap);
        }
        
        .nav-container[data-navigation="side-panel"] .nav-item:hover {
          background: var(--nav-item-bg-hover);
          color: var(--nav-item-text-hover);
        }
        
        .nav-container[data-navigation="side-panel"] .nav-item.active {
          background: var(--nav-item-bg-active);
          color: var(--nav-item-text-active);
        }
        
        .nav-container[data-navigation="side-panel"] .content-area {
          flex: 1;
          padding: 32px;
          background: var(--color-surface);
          color: var(--color-text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-style: italic;
          color: var(--color-text-secondary);
        }
      </style>
      
      <div class="nav-container" data-navigation="side-panel">
        <div class="side-panel-nav">
          <div class="nav-brand">
            <div class="nav-logo">🍄</div>
            <span>Mario Type</span>
          </div>
          
          <div class="nav-section">
            <div class="nav-section-header">Practice</div>
            <div class="nav-items">
              <a href="#" class="nav-item active">
                <span class="nav-icon">⌨️</span>
                Typing Test
              </a>
              <a href="#" class="nav-item">
                <span class="nav-icon">🎯</span>
                Word Practice
              </a>
              <a href="#" class="nav-item">
                <span class="nav-icon">⚡</span>
                Speed Challenge
              </a>
            </div>
          </div>
          
          <div class="nav-section">
            <div class="nav-section-header">Progress</div>
            <div class="nav-items">
              <a href="#" class="nav-item">
                <span class="nav-icon">📊</span>
                Statistics
              </a>
              <a href="#" class="nav-item">
                <span class="nav-icon">🏆</span>
                Achievements
              </a>
              <a href="#" class="nav-item">
                <span class="nav-icon">⭐</span>
                Level Progress
              </a>
            </div>
          </div>
          
          <div class="nav-section">
            <div class="nav-section-header">Settings</div>
            <div class="nav-items">
              <a href="#" class="nav-item">
                <span class="nav-icon">⚙️</span>
                Preferences
              </a>
              <a href="#" class="nav-item">
                <span class="nav-icon">🔊</span>
                Sound
              </a>
            </div>
          </div>
        </div>
        <div class="content-area">
          Main typing game content area
        </div>
      </div>
    `;
  },
};

export const FloatingActionNav: Story = {
  name: `Option 3: Floating Action Nav ${getSelectionStatus() === 'Floating Action Nav' ? '✅' : ''}`,
  render: () => {
    return `
      <style>
        /* Basic token setup */
        :root {
          --color-mario-red: #e52521;
          --color-accent: #ffd700;
          --color-background: #87ceeb;
          --color-text-primary: #212121;
          --color-text-secondary: #757575;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-lg: 1.125rem;
        }
        
        /* Floating Action Navigation Tokens */
        :root[data-navigation="floating-action"] {
          --nav-height: 56px;
          --nav-padding: 8px 16px;
          --nav-gap: 12px;
          --nav-item-padding: 12px;
          --nav-border-radius: 16px;
          --nav-item-border-radius: 12px;
          --nav-bg: rgba(255, 255, 255, 0.95);
          --nav-bg-hover: rgba(255, 255, 255, 1);
          --nav-item-bg: transparent;
          --nav-item-bg-hover: rgba(255, 215, 0, 0.1);
          --nav-item-bg-active: var(--color-accent);
          --nav-item-text: var(--color-text-primary);
          --nav-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
          --nav-shadow-hover: 0 12px 40px rgba(0, 0, 0, 0.16);
          --nav-logo-size: 32px;
          --nav-brand-text: var(--font-family-body);
          --nav-brand-size: var(--font-size-lg);
          --nav-brand-color: var(--color-text-primary);
          --nav-backdrop-blur: 8px;
        }
        
        body { margin: 0; }
        
        .nav-container[data-navigation="floating-action"] {
          position: relative;
          min-height: 100vh;
          background: linear-gradient(135deg, var(--color-background) 0%, #f0f8ff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .nav-container[data-navigation="floating-action"] .floating-action-nav {
          height: var(--nav-height);
          padding: var(--nav-padding);
          background: var(--nav-bg);
          border-radius: var(--nav-border-radius);
          box-shadow: var(--nav-shadow);
          backdrop-filter: blur(var(--nav-backdrop-blur));
          display: flex;
          align-items: center;
          gap: var(--nav-gap);
          transition: all 0.3s ease;
        }
        
        .nav-container[data-navigation="floating-action"] .floating-action-nav:hover {
          box-shadow: var(--nav-shadow-hover);
          background: var(--nav-bg-hover);
        }
        
        .nav-container[data-navigation="floating-action"] .nav-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--nav-brand-text);
          font-size: var(--nav-brand-size);
          color: var(--nav-brand-color);
          font-weight: 600;
        }
        
        .nav-container[data-navigation="floating-action"] .nav-logo {
          width: var(--nav-logo-size);
          height: var(--nav-logo-size);
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }
        
        .nav-container[data-navigation="floating-action"] .nav-items {
          display: flex;
          gap: 4px;
        }
        
        .nav-container[data-navigation="floating-action"] .nav-item {
          padding: var(--nav-item-padding);
          background: var(--nav-item-bg);
          border-radius: var(--nav-item-border-radius);
          color: var(--nav-item-text);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
        }
        
        .nav-container[data-navigation="floating-action"] .nav-item:hover {
          background: var(--nav-item-bg-hover);
          color: var(--nav-item-text-hover);
        }
        
        .nav-container[data-navigation="floating-action"] .nav-item.active {
          background: var(--nav-item-bg-active);
          color: var(--nav-item-text-active);
        }
      </style>
      
      <div class="nav-container" data-navigation="floating-action">
        <div class="floating-action-nav">
          <div class="nav-brand">
            <div class="nav-logo">🍄</div>
            <span>Mario Type</span>
          </div>
          <div class="nav-items">
            <a href="#" class="nav-item active" title="Home">
              <span class="nav-icon">🏠</span>
            </a>
            <a href="#" class="nav-item" title="Practice">
              <span class="nav-icon">⌨️</span>
            </a>
            <a href="#" class="nav-item" title="Progress">
              <span class="nav-icon">📊</span>
            </a>
            <a href="#" class="nav-item" title="Settings">
              <span class="nav-icon">⚙️</span>
            </a>
            <a href="#" class="nav-item" title="Coins: 325">
              <span class="nav-icon">🪙</span>
            </a>
          </div>
        </div>
      </div>
    `;
  },
};