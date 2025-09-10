import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Templates / Marketing Tokens',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Marketing/Home page template components for the Mario typing game design system.',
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
  return null; // Will be updated when user makes selection
};

// Overview story showing all three marketing options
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
        }
        
        .marketing-overview {
          display: flex;
          flex-direction: column;
          gap: 48px;
          padding: 24px;
          background: var(--color-surface-variant);
          min-height: 100vh;
          font-family: var(--font-family-body);
        }
        
        .marketing-option {
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          padding: 24px;
          background: white;
        }
        
        .marketing-option.selected {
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
        
        /* Classic Gaming Hero Styles */
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] {
          min-height: 400px;
          background: linear-gradient(135deg, var(--color-background) 0%, #b3d9ff 100%);
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .hero-section {
          padding: 80px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 48px;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .hero-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-5xl);
          color: var(--color-primary);
          line-height: 1.2;
          margin-bottom: 24px;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .hero-subtitle {
          font-family: var(--font-family-body);
          font-size: var(--font-size-xl);
          color: var(--color-text-secondary);
          margin-bottom: 32px;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .hero-cta {
          display: flex;
          gap: 24px;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .cta-button {
          padding: 16px 32px;
          border-radius: 9999px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          min-height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .cta-primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .cta-secondary {
          background: transparent;
          color: var(--color-primary);
          border: 2px solid var(--color-primary);
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .features-section {
          padding: 80px 24px;
          background: var(--color-surface);
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .features-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-3xl);
          color: var(--color-primary);
          text-align: center;
          margin-bottom: 48px;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 48px;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .feature-card {
          background: var(--color-surface);
          border: 3px solid var(--color-primary);
          border-radius: 12px;
          padding: 32px;
          box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
          text-align: center;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .feature-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .feature-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 12px;
        }
        
        .marketing-container-classic-gaming[data-marketing="classic-gaming"] .feature-text {
          font-size: var(--font-size-base);
          color: var(--color-text-secondary);
          line-height: 1.5;
        }
        
        /* Modern Minimalist Styles */
        .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] {
          min-height: 400px;
          background: var(--color-surface);
        }
        
        .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .hero-section {
          padding: 120px 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 64px;
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
          min-height: 80vh;
          justify-content: center;
        }
        
        .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .hero-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-4xl);
          color: var(--color-text-primary);
          line-height: 1.3;
          margin-bottom: 24px;
        }
        
        .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .hero-subtitle {
          font-family: var(--font-family-body);
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin-bottom: 32px;
        }
        
        .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .hero-cta {
          display: flex;
          gap: 32px;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .cta-button {
          padding: 16px 32px;
          border-radius: 9999px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          min-height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .cta-primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
        }
        
        .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .cta-secondary {
          background: transparent;
          color: var(--color-primary);
          border: 2px solid var(--color-primary);
        }
        
        /* Playful Interactive Styles */
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] {
          min-height: 400px;
          background: linear-gradient(45deg, var(--color-accent) 0%, var(--color-primary) 100%);
          position: relative;
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"]::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255, 255, 255, 0.9);
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-section {
          position: relative;
          z-index: 1;
          padding: 60px 20px;
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 32px;
          max-width: 900px;
          margin: 0 auto;
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-content {
          text-align: left;
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-4xl);
          color: var(--color-primary);
          line-height: 1.1;
          margin-bottom: 16px;
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-subtitle {
          font-family: var(--font-family-body);
          font-size: var(--font-size-base);
          color: var(--color-text-primary);
          margin-bottom: 24px;
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .cta-button {
          padding: 12px 24px;
          border-radius: 9999px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          min-height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .cta-primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .cta-secondary {
          background: transparent;
          color: var(--color-primary);
          border: 2px solid var(--color-primary);
        }
        
        .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-image {
          width: 250px;
          height: 250px;
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 80px;
          border: 4px solid var(--color-primary);
        }
        
        /* Responsive */
        @media (max-width: 768px) {
          .marketing-container-classic-gaming[data-marketing="classic-gaming"] .hero-section,
          .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .hero-section {
            padding: 60px 20px;
          }
          
          .marketing-container-classic-gaming[data-marketing="classic-gaming"] .hero-title,
          .marketing-container-modern-minimalist[data-marketing="modern-minimalist"] .hero-title {
            font-size: var(--font-size-3xl);
          }
          
          .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-section {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 40px 16px;
          }
          
          .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-content {
            text-align: center;
          }
          
          .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-title {
            font-size: var(--font-size-2xl);
          }
          
          .marketing-container-playful-interactive[data-marketing="playful-interactive"] .hero-image {
            width: 180px;
            height: 180px;
            font-size: 60px;
          }
        }
      </style>
      
      <div class="marketing-overview">
        <!-- Option 1: Classic Gaming Hero -->
        <div class="marketing-option ${selectedOption === 'Classic Gaming Hero' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Classic Gaming Hero' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 1: Classic Gaming Hero</span>
          </div>
          <div class="option-description">
            Bold, traditional gaming marketing page with centered hero, prominent CTAs, and feature cards using Gaming Vibrant styling. Perfect for capturing the authentic retro gaming experience with Mario red borders and retro drop shadows.
          </div>
          <div class="marketing-container-classic-gaming" data-marketing="classic-gaming">
            <div class="hero-section">
              <div class="hero-content">
                <div class="hero-title">Level Up Your Typing!</div>
                <div class="hero-subtitle">Join Mario on an epic typing adventure through the Mushroom Kingdom</div>
                <div class="hero-cta">
                  <a href="#" class="cta-button cta-primary">Start Playing</a>
                  <a href="#" class="cta-button cta-secondary">Watch Demo</a>
                </div>
              </div>
            </div>
            <div class="features-section">
              <div class="features-title">Power-Up Features</div>
              <div class="features-grid">
                <div class="feature-card">
                  <div class="feature-icon">⌨️</div>
                  <div class="feature-title">Interactive Lessons</div>
                  <div class="feature-text">Learn typing with Mario-themed exercises and challenges</div>
                </div>
                <div class="feature-card">
                  <div class="feature-icon">🏆</div>
                  <div class="feature-title">Achievement System</div>
                  <div class="feature-text">Unlock stars, coins, and special power-ups as you progress</div>
                </div>
                <div class="feature-card">
                  <div class="feature-icon">📊</div>
                  <div class="feature-title">Progress Tracking</div>
                  <div class="feature-text">Monitor your WPM, accuracy, and typing improvement over time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Option 2: Modern Minimalist -->
        <div class="marketing-option ${selectedOption === 'Modern Minimalist' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Modern Minimalist' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 2: Modern Minimalist</span>
          </div>
          <div class="option-description">
            Clean, focused landing page with generous white space and soft shadows. Emphasizes simplicity and elegance while maintaining Mario branding through typography and colors. Perfect for users who prefer clean, uncluttered interfaces.
          </div>
          <div class="marketing-container-modern-minimalist" data-marketing="modern-minimalist">
            <div class="hero-section">
              <div class="hero-content">
                <div class="hero-title">Master Typing</div>
                <div class="hero-subtitle">A modern approach to learning typing skills with Mario-inspired gameplay</div>
                <div class="hero-cta">
                  <a href="#" class="cta-button cta-primary">Get Started</a>
                  <a href="#" class="cta-button cta-secondary">Learn More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Option 3: Playful Interactive -->
        <div class="marketing-option ${selectedOption === 'Playful Interactive' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Playful Interactive' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 3: Playful Interactive</span>
          </div>
          <div class="option-description">
            Compact, energetic layout with gradient backgrounds and side-by-side hero content. Features dense information presentation perfect for engaging younger audiences with vibrant colors and playful Mario elements.
          </div>
          <div class="marketing-container-playful-interactive" data-marketing="playful-interactive">
            <div class="hero-section">
              <div class="hero-content">
                <div class="hero-title">Mario Type Adventure!</div>
                <div class="hero-subtitle">Jump into typing fun with Mario and friends</div>
                <div class="hero-cta">
                  <a href="#" class="cta-button cta-primary">Play Now</a>
                  <a href="#" class="cta-button cta-secondary">Demo</a>
                </div>
              </div>
              <div class="hero-image">🍄</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

// Individual stories for each option
export const ClassicGamingHero: Story = {
  name: `Option 1: Classic Gaming Hero ${getSelectionStatus() === 'Classic Gaming Hero' ? '✅' : ''}`,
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
          --color-text-primary: #212121;
          --color-text-secondary: #757575;
          --color-text-on-primary: #ffffff;
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-base: 1rem;
          --font-size-lg: 1.125rem;
          --font-size-xl: 1.25rem;
          --font-size-3xl: 1.875rem;
          --font-size-5xl: 3rem;
        }
        
        body { margin: 0; background: linear-gradient(135deg, var(--color-background) 0%, #b3d9ff 100%); }
        
        .marketing-container[data-marketing="classic-gaming"] {
          min-height: 100vh;
          background: linear-gradient(135deg, var(--color-background) 0%, #b3d9ff 100%);
        }
        
        .marketing-container[data-marketing="classic-gaming"] .hero-section {
          padding: 80px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 48px;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .hero-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-5xl);
          color: var(--color-primary);
          line-height: 1.2;
          margin-bottom: 24px;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .hero-subtitle {
          font-family: var(--font-family-body);
          font-size: var(--font-size-xl);
          color: var(--color-text-secondary);
          margin-bottom: 32px;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .hero-cta {
          display: flex;
          gap: 24px;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .cta-button {
          padding: 16px 32px;
          border-radius: 9999px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          min-height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .cta-primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
        
        .marketing-container[data-marketing="classic-gaming"] .cta-secondary {
          background: transparent;
          color: var(--color-primary);
          border: 2px solid var(--color-primary);
        }
        
        .marketing-container[data-marketing="classic-gaming"] .features-section {
          padding: 80px 24px;
          background: var(--color-surface);
        }
        
        .marketing-container[data-marketing="classic-gaming"] .features-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-3xl);
          color: var(--color-primary);
          text-align: center;
          margin-bottom: 48px;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 48px;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .feature-card {
          background: var(--color-surface);
          border: 3px solid var(--color-primary);
          border-radius: 12px;
          padding: 32px;
          box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
          text-align: center;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .feature-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .feature-title {
          font-size: var(--font-size-lg);
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 12px;
        }
        
        .marketing-container[data-marketing="classic-gaming"] .feature-text {
          font-size: var(--font-size-base);
          color: var(--color-text-secondary);
          line-height: 1.5;
        }
        
        @media (max-width: 768px) {
          .marketing-container[data-marketing="classic-gaming"] .hero-section {
            padding: 60px 20px;
          }
          .marketing-container[data-marketing="classic-gaming"] .hero-title {
            font-size: var(--font-size-3xl);
          }
        }
      </style>
      
      <div class="marketing-container" data-marketing="classic-gaming">
        <div class="hero-section">
          <div class="hero-content">
            <div class="hero-title">Level Up Your Typing!</div>
            <div class="hero-subtitle">Join Mario on an epic typing adventure through the Mushroom Kingdom</div>
            <div class="hero-cta">
              <a href="#" class="cta-button cta-primary">Start Playing</a>
              <a href="#" class="cta-button cta-secondary">Watch Demo</a>
            </div>
          </div>
        </div>
        <div class="features-section">
          <div class="features-title">Power-Up Features</div>
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">⌨️</div>
              <div class="feature-title">Interactive Lessons</div>
              <div class="feature-text">Learn typing with Mario-themed exercises and challenges</div>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🏆</div>
              <div class="feature-title">Achievement System</div>
              <div class="feature-text">Unlock stars, coins, and special power-ups as you progress</div>
            </div>
            <div class="feature-card">
              <div class="feature-icon">📊</div>
              <div class="feature-title">Progress Tracking</div>
              <div class="feature-text">Monitor your WPM, accuracy, and typing improvement over time</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const ModernMinimalist: Story = {
  name: `Option 2: Modern Minimalist ${getSelectionStatus() === 'Modern Minimalist' ? '✅' : ''}`,
  render: () => {
    return `
      <style>
        /* Basic token setup */
        :root {
          --color-mario-red: #e52521;
          --color-primary: var(--color-mario-red);
          --color-surface: #ffffff;
          --color-text-primary: #212121;
          --color-text-secondary: #757575;
          --color-text-on-primary: #ffffff;
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-lg: 1.125rem;
          --font-size-4xl: 2.25rem;
        }
        
        body { margin: 0; }
        
        .marketing-container[data-marketing="modern-minimalist"] {
          min-height: 100vh;
          background: var(--color-surface);
        }
        
        .marketing-container[data-marketing="modern-minimalist"] .hero-section {
          padding: 120px 48px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 64px;
          max-width: 600px;
          margin: 0 auto;
          text-align: center;
          min-height: 80vh;
          justify-content: center;
        }
        
        .marketing-container[data-marketing="modern-minimalist"] .hero-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-4xl);
          color: var(--color-text-primary);
          line-height: 1.3;
          margin-bottom: 24px;
        }
        
        .marketing-container[data-marketing="modern-minimalist"] .hero-subtitle {
          font-family: var(--font-family-body);
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin-bottom: 32px;
        }
        
        .marketing-container[data-marketing="modern-minimalist"] .hero-cta {
          display: flex;
          gap: 32px;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .marketing-container[data-marketing="modern-minimalist"] .cta-button {
          padding: 16px 32px;
          border-radius: 9999px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          min-height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .marketing-container[data-marketing="modern-minimalist"] .cta-primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
        }
        
        .marketing-container[data-marketing="modern-minimalist"] .cta-secondary {
          background: transparent;
          color: var(--color-primary);
          border: 2px solid var(--color-primary);
        }
        
        @media (max-width: 768px) {
          .marketing-container[data-marketing="modern-minimalist"] .hero-section {
            padding: 80px 24px;
          }
          .marketing-container[data-marketing="modern-minimalist"] .hero-title {
            font-size: var(--font-size-3xl);
          }
        }
      </style>
      
      <div class="marketing-container" data-marketing="modern-minimalist">
        <div class="hero-section">
          <div class="hero-content">
            <div class="hero-title">Master Typing</div>
            <div class="hero-subtitle">A modern approach to learning typing skills with Mario-inspired gameplay</div>
            <div class="hero-cta">
              <a href="#" class="cta-button cta-primary">Get Started</a>
              <a href="#" class="cta-button cta-secondary">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const PlayfulInteractive: Story = {
  name: `Option 3: Playful Interactive ${getSelectionStatus() === 'Playful Interactive' ? '✅' : ''}`,
  render: () => {
    return `
      <style>
        /* Basic token setup */
        :root {
          --color-mario-red: #e52521;
          --color-primary: var(--color-mario-red);
          --color-accent: #ffd700;
          --color-text-primary: #212121;
          --color-text-on-primary: #ffffff;
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-base: 1rem;
          --font-size-2xl: 1.5rem;
          --font-size-4xl: 2.25rem;
        }
        
        body { margin: 0; }
        
        .marketing-container[data-marketing="playful-interactive"] {
          min-height: 100vh;
          background: linear-gradient(45deg, var(--color-accent) 0%, var(--color-primary) 100%);
          position: relative;
        }
        
        .marketing-container[data-marketing="playful-interactive"]::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(255, 255, 255, 0.9);
        }
        
        .marketing-container[data-marketing="playful-interactive"] .hero-section {
          position: relative;
          z-index: 1;
          padding: 60px 20px;
          display: grid;
          grid-template-columns: 1fr auto;
          align-items: center;
          gap: 32px;
          max-width: 900px;
          margin: 0 auto;
        }
        
        .marketing-container[data-marketing="playful-interactive"] .hero-content {
          text-align: left;
        }
        
        .marketing-container[data-marketing="playful-interactive"] .hero-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-4xl);
          color: var(--color-primary);
          line-height: 1.1;
          margin-bottom: 16px;
        }
        
        .marketing-container[data-marketing="playful-interactive"] .hero-subtitle {
          font-family: var(--font-family-body);
          font-size: var(--font-size-base);
          color: var(--color-text-primary);
          margin-bottom: 24px;
        }
        
        .marketing-container[data-marketing="playful-interactive"] .hero-cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        
        .marketing-container[data-marketing="playful-interactive"] .cta-button {
          padding: 12px 24px;
          border-radius: 9999px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s ease;
          min-height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .marketing-container[data-marketing="playful-interactive"] .cta-primary {
          background: var(--color-primary);
          color: var(--color-text-on-primary);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
        
        .marketing-container[data-marketing="playful-interactive"] .cta-secondary {
          background: transparent;
          color: var(--color-primary);
          border: 2px solid var(--color-primary);
        }
        
        .marketing-container[data-marketing="playful-interactive"] .hero-image {
          width: 250px;
          height: 250px;
          background: var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 80px;
          border: 4px solid var(--color-primary);
        }
        
        @media (max-width: 768px) {
          .marketing-container[data-marketing="playful-interactive"] .hero-section {
            grid-template-columns: 1fr;
            text-align: center;
            padding: 40px 16px;
          }
          
          .marketing-container[data-marketing="playful-interactive"] .hero-content {
            text-align: center;
          }
          
          .marketing-container[data-marketing="playful-interactive"] .hero-title {
            font-size: var(--font-size-2xl);
          }
          
          .marketing-container[data-marketing="playful-interactive"] .hero-image {
            width: 180px;
            height: 180px;
            font-size: 60px;
          }
        }
      </style>
      
      <div class="marketing-container" data-marketing="playful-interactive">
        <div class="hero-section">
          <div class="hero-content">
            <div class="hero-title">Mario Type Adventure!</div>
            <div class="hero-subtitle">Jump into typing fun with Mario and friends</div>
            <div class="hero-cta">
              <a href="#" class="cta-button cta-primary">Play Now</a>
              <a href="#" class="cta-button cta-secondary">Demo</a>
            </div>
          </div>
          <div class="hero-image">🍄</div>
        </div>
      </div>
    `;
  },
};