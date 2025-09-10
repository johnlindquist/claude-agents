import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Phase 4.1 - Dashboard Tokens',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Dashboard template components for the Mario typing game design system.',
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
  return 'Gaming Grid Layout';
};

// Overview story showing all three dashboard options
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
        
        .dashboard-overview {
          display: flex;
          flex-direction: column;
          gap: 48px;
          padding: 24px;
          background: var(--color-background);
          min-height: 100vh;
          font-family: var(--font-family-body);
        }
        
        .dashboard-option {
          border: 2px solid #e0e0e0;
          border-radius: 12px;
          padding: 24px;
          background: white;
        }
        
        .dashboard-option.selected {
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
        
        /* Gaming Grid Dashboard Styles */
        .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] {
          min-height: 400px;
          background: var(--color-background);
          padding: 24px;
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
        }
        
        .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] .dashboard-sidebar {
          background: var(--color-surface-variant);
          padding: 24px;
          border-radius: 12px;
        }
        
        .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] .dashboard-main {
          background: var(--color-surface);
          padding: 32px;
          border-radius: 12px;
          border: 3px solid var(--color-primary);
          box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
        }
        
        .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] .dashboard-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-3xl);
          color: var(--color-primary);
          margin-bottom: 32px;
        }
        
        .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }
        
        .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] .stat-card {
          background: var(--color-surface);
          border: 3px solid var(--color-primary);
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
          text-align: center;
        }
        
        .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] .stat-value {
          font-family: var(--font-family-display);
          font-size: var(--font-size-2xl);
          color: var(--color-accent);
          margin-bottom: 8px;
        }
        
        .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        /* Focus Mode Dashboard Styles */
        .dashboard-container-focus-mode[data-dashboard="focus-mode"] {
          min-height: 400px;
          background: var(--color-background);
          padding: 48px;
          display: flex;
          flex-direction: column;
          gap: 48px;
        }
        
        .dashboard-container-focus-mode[data-dashboard="focus-mode"] .dashboard-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-4xl);
          color: var(--color-primary);
          text-align: center;
          margin-bottom: 24px;
        }
        
        .dashboard-container-focus-mode[data-dashboard="focus-mode"] .focus-content {
          background: var(--color-surface);
          padding: 48px;
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
          text-align: center;
        }
        
        .dashboard-container-focus-mode[data-dashboard="focus-mode"] .primary-stat {
          font-family: var(--font-family-display);
          font-size: var(--font-size-5xl);
          color: var(--color-accent);
          margin-bottom: 16px;
        }
        
        .dashboard-container-focus-mode[data-dashboard="focus-mode"] .primary-label {
          font-size: var(--font-size-base);
          color: var(--color-text-secondary);
          margin-bottom: 32px;
        }
        
        .dashboard-container-focus-mode[data-dashboard="focus-mode"] .progress-bar {
          width: 100%;
          height: 16px;
          background: #f0f0f0;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 16px;
        }
        
        .dashboard-container-focus-mode[data-dashboard="focus-mode"] .progress-fill {
          height: 100%;
          background: var(--color-accent);
          width: 75%;
          transition: width 0.3s ease;
        }
        
        /* Compact Arcade Dashboard Styles */
        .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] {
          min-height: 400px;
          background: var(--color-background);
          padding: 16px;
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 16px;
        }
        
        .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] .dashboard-sidebar {
          background: var(--color-surface-variant);
          padding: 20px;
          border-radius: 8px;
        }
        
        .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] .dashboard-main {
          background: var(--color-surface);
          padding: 20px;
          border-radius: 8px;
          border: 2px solid var(--color-primary);
          box-shadow: 0 2px 0 rgba(0, 0, 0, 0.2);
        }
        
        .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] .dashboard-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-2xl);
          color: var(--color-primary);
          margin-bottom: 20px;
        }
        
        .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] .compact-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 16px;
        }
        
        .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] .compact-stat {
          background: var(--color-surface);
          border: 2px solid var(--color-primary);
          border-radius: 8px;
          padding: 16px;
          box-shadow: 0 2px 0 rgba(0, 0, 0, 0.2);
          text-align: center;
        }
        
        .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] .compact-value {
          font-family: var(--font-family-display);
          font-size: var(--font-size-lg);
          color: var(--color-accent);
          margin-bottom: 4px;
        }
        
        .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] .compact-label {
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
          text-transform: uppercase;
        }
        
        .sidebar-section {
          margin-bottom: 24px;
        }
        
        .sidebar-title {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .sidebar-item {
          padding: 8px 0;
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          border-bottom: 1px solid #e0e0e0;
        }
        
        .sidebar-item:last-child {
          border-bottom: none;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
          .dashboard-container-gaming-grid[data-dashboard="gaming-grid"],
          .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] {
            grid-template-columns: 1fr;
          }
          
          .dashboard-container-gaming-grid[data-dashboard="gaming-grid"] .dashboard-sidebar,
          .dashboard-container-compact-arcade[data-dashboard="compact-arcade"] .dashboard-sidebar {
            display: none;
          }
        }
      </style>
      
      <div class="dashboard-overview">
        <!-- Option 1: Gaming Grid Layout -->
        <div class="dashboard-option ${selectedOption === 'Gaming Grid Layout' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Gaming Grid Layout' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 1: Gaming Grid Layout</span>
          </div>
          <div class="option-description">
            Traditional dashboard with sidebar navigation and grid-based stats cards. Uses Gaming Vibrant card styling with Mario red borders and retro drop shadows. Perfect for comprehensive typing game analytics and progress tracking.
          </div>
          <div class="dashboard-container-gaming-grid" data-dashboard="gaming-grid">
            <div class="dashboard-sidebar">
              <div class="sidebar-section">
                <div class="sidebar-title">Quick Stats</div>
                <div class="sidebar-item">🏆 Current Level: 5</div>
                <div class="sidebar-item">⭐ Total Stars: 47</div>
                <div class="sidebar-item">🪙 Coins: 325</div>
              </div>
              <div class="sidebar-section">
                <div class="sidebar-title">Recent Games</div>
                <div class="sidebar-item">🎯 Word Practice</div>
                <div class="sidebar-item">⚡ Speed Challenge</div>
                <div class="sidebar-item">⌨️ Typing Test</div>
              </div>
            </div>
            <div class="dashboard-main">
              <div class="dashboard-title">Mario Type Dashboard</div>
              <div class="stats-grid">
                <div class="stat-card">
                  <div class="stat-value">85</div>
                  <div class="stat-label">WPM Average</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value">97%</div>
                  <div class="stat-label">Accuracy</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value">42</div>
                  <div class="stat-label">Games Played</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value">12m</div>
                  <div class="stat-label">Practice Time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Option 2: Focus Mode -->
        <div class="dashboard-option ${selectedOption === 'Focus Mode' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Focus Mode' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 2: Focus Mode</span>
          </div>
          <div class="option-description">
            Minimalist single-column layout that emphasizes the most important metric. Uses soft shadows and generous spacing for distraction-free progress review. Ideal for focused sessions and quick progress checks.
          </div>
          <div class="dashboard-container-focus-mode" data-dashboard="focus-mode">
            <div class="dashboard-title">Focus Dashboard</div>
            <div class="focus-content">
              <div class="primary-stat">85</div>
              <div class="primary-label">Words Per Minute</div>
              <div class="progress-bar">
                <div class="progress-fill"></div>
              </div>
              <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">
                75% to next level milestone
              </div>
            </div>
          </div>
        </div>
        
        <!-- Option 3: Compact Arcade -->
        <div class="dashboard-option ${selectedOption === 'Compact Arcade' ? 'selected' : ''}">
          <div class="option-header">
            ${selectedOption === 'Compact Arcade' ? '<span class="checkmark">✅</span>' : ''}
            <span>Option 3: Compact Arcade</span>
          </div>
          <div class="option-description">
            Dense, arcade-style layout with compact cards and tight spacing. Maximizes information density while maintaining the Mario gaming aesthetic. Perfect for power users who want to see all stats at a glance.
          </div>
          <div class="dashboard-container-compact-arcade" data-dashboard="compact-arcade">
            <div class="dashboard-sidebar">
              <div class="sidebar-section">
                <div class="sidebar-title">Quick</div>
                <div class="sidebar-item">Level 5</div>
                <div class="sidebar-item">47 Stars</div>
                <div class="sidebar-item">325 Coins</div>
              </div>
              <div class="sidebar-section">
                <div class="sidebar-title">Recent</div>
                <div class="sidebar-item">Word Practice</div>
                <div class="sidebar-item">Speed Test</div>
                <div class="sidebar-item">Typing Test</div>
              </div>
            </div>
            <div class="dashboard-main">
              <div class="dashboard-title">Arcade Dashboard</div>
              <div class="compact-stats">
                <div class="compact-stat">
                  <div class="compact-value">85</div>
                  <div class="compact-label">WPM</div>
                </div>
                <div class="compact-stat">
                  <div class="compact-value">97%</div>
                  <div class="compact-label">Accuracy</div>
                </div>
                <div class="compact-stat">
                  <div class="compact-value">42</div>
                  <div class="compact-label">Games</div>
                </div>
                <div class="compact-stat">
                  <div class="compact-value">12m</div>
                  <div class="compact-label">Time</div>
                </div>
                <div class="compact-stat">
                  <div class="compact-value">5</div>
                  <div class="compact-label">Level</div>
                </div>
                <div class="compact-stat">
                  <div class="compact-value">47</div>
                  <div class="compact-label">Stars</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

// Individual stories for each option
export const GamingGridLayout: Story = {
  name: `Option 1: Gaming Grid Layout ${getSelectionStatus() === 'Gaming Grid Layout' ? '✅' : ''}`,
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
          --color-surface-variant: #f5f5f5;
          --color-text-primary: #212121;
          --color-text-secondary: #757575;
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-sm: 0.875rem;
          --font-size-lg: 1.125rem;
          --font-size-2xl: 1.5rem;
          --font-size-3xl: 1.875rem;
        }
        
        body { margin: 0; background: var(--color-background); }
        
        .dashboard-container[data-dashboard="gaming-grid"] {
          min-height: 100vh;
          background: var(--color-background);
          padding: 24px;
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 24px;
        }
        
        .dashboard-container[data-dashboard="gaming-grid"] .dashboard-sidebar {
          background: var(--color-surface-variant);
          padding: 24px;
          border-radius: 12px;
        }
        
        .dashboard-container[data-dashboard="gaming-grid"] .dashboard-main {
          background: var(--color-surface);
          padding: 32px;
          border-radius: 12px;
          border: 3px solid var(--color-primary);
          box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
        }
        
        .dashboard-container[data-dashboard="gaming-grid"] .dashboard-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-3xl);
          color: var(--color-primary);
          margin-bottom: 32px;
        }
        
        .dashboard-container[data-dashboard="gaming-grid"] .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }
        
        .dashboard-container[data-dashboard="gaming-grid"] .stat-card {
          background: var(--color-surface);
          border: 3px solid var(--color-primary);
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 0 rgba(0, 0, 0, 0.2);
          text-align: center;
        }
        
        .dashboard-container[data-dashboard="gaming-grid"] .stat-value {
          font-family: var(--font-family-display);
          font-size: var(--font-size-2xl);
          color: var(--color-accent);
          margin-bottom: 8px;
        }
        
        .dashboard-container[data-dashboard="gaming-grid"] .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .sidebar-section {
          margin-bottom: 24px;
        }
        
        .sidebar-title {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .sidebar-item {
          padding: 8px 0;
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          border-bottom: 1px solid #e0e0e0;
        }
        
        .sidebar-item:last-child {
          border-bottom: none;
        }
        
        @media (max-width: 768px) {
          .dashboard-container[data-dashboard="gaming-grid"] {
            grid-template-columns: 1fr;
          }
          .dashboard-container[data-dashboard="gaming-grid"] .dashboard-sidebar {
            display: none;
          }
        }
      </style>
      
      <div class="dashboard-container" data-dashboard="gaming-grid">
        <div class="dashboard-sidebar">
          <div class="sidebar-section">
            <div class="sidebar-title">Quick Stats</div>
            <div class="sidebar-item">🏆 Current Level: 5</div>
            <div class="sidebar-item">⭐ Total Stars: 47</div>
            <div class="sidebar-item">🪙 Coins: 325</div>
          </div>
          <div class="sidebar-section">
            <div class="sidebar-title">Recent Games</div>
            <div class="sidebar-item">🎯 Word Practice</div>
            <div class="sidebar-item">⚡ Speed Challenge</div>
            <div class="sidebar-item">⌨️ Typing Test</div>
          </div>
        </div>
        <div class="dashboard-main">
          <div class="dashboard-title">Mario Type Dashboard</div>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-value">85</div>
              <div class="stat-label">WPM Average</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">97%</div>
              <div class="stat-label">Accuracy</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">42</div>
              <div class="stat-label">Games Played</div>
            </div>
            <div class="stat-card">
              <div class="stat-value">12m</div>
              <div class="stat-label">Practice Time</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};

export const FocusMode: Story = {
  name: `Option 2: Focus Mode ${getSelectionStatus() === 'Focus Mode' ? '✅' : ''}`,
  render: () => {
    return `
      <style>
        /* Basic token setup */
        :root {
          --color-mario-red: #e52521;
          --color-accent: #ffd700;
          --color-background: #87ceeb;
          --color-surface: #ffffff;
          --color-text-primary: #212121;
          --color-text-secondary: #757575;
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-base: 1rem;
          --font-size-4xl: 2.25rem;
          --font-size-5xl: 3rem;
        }
        
        body { margin: 0; }
        
        .dashboard-container[data-dashboard="focus-mode"] {
          min-height: 100vh;
          background: var(--color-background);
          padding: 48px;
          display: flex;
          flex-direction: column;
          gap: 48px;
        }
        
        .dashboard-container[data-dashboard="focus-mode"] .dashboard-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-4xl);
          color: var(--color-primary);
          text-align: center;
          margin-bottom: 24px;
        }
        
        .dashboard-container[data-dashboard="focus-mode"] .focus-content {
          background: var(--color-surface);
          padding: 48px;
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
          text-align: center;
        }
        
        .dashboard-container[data-dashboard="focus-mode"] .primary-stat {
          font-family: var(--font-family-display);
          font-size: var(--font-size-5xl);
          color: var(--color-accent);
          margin-bottom: 16px;
        }
        
        .dashboard-container[data-dashboard="focus-mode"] .primary-label {
          font-size: var(--font-size-base);
          color: var(--color-text-secondary);
          margin-bottom: 32px;
        }
        
        .dashboard-container[data-dashboard="focus-mode"] .progress-bar {
          width: 100%;
          height: 16px;
          background: #f0f0f0;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 16px;
        }
        
        .dashboard-container[data-dashboard="focus-mode"] .progress-fill {
          height: 100%;
          background: var(--color-accent);
          width: 75%;
          transition: width 0.3s ease;
        }
      </style>
      
      <div class="dashboard-container" data-dashboard="focus-mode">
        <div class="dashboard-title">Focus Dashboard</div>
        <div class="focus-content">
          <div class="primary-stat">85</div>
          <div class="primary-label">Words Per Minute</div>
          <div class="progress-bar">
            <div class="progress-fill"></div>
          </div>
          <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">
            75% to next level milestone
          </div>
        </div>
      </div>
    `;
  },
};

export const CompactArcade: Story = {
  name: `Option 3: Compact Arcade ${getSelectionStatus() === 'Compact Arcade' ? '✅' : ''}`,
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
          --font-family-display: 'Press Start 2P', 'Courier New', monospace;
          --font-family-body: 'Source Sans Pro', 'Helvetica Neue', Arial, sans-serif;
          --font-size-xs: 0.75rem;
          --font-size-sm: 0.875rem;
          --font-size-lg: 1.125rem;
          --font-size-2xl: 1.5rem;
        }
        
        body { margin: 0; background: var(--color-background); }
        
        .dashboard-container[data-dashboard="compact-arcade"] {
          min-height: 100vh;
          background: var(--color-background);
          padding: 16px;
          display: grid;
          grid-template-columns: 240px 1fr;
          gap: 16px;
        }
        
        .dashboard-container[data-dashboard="compact-arcade"] .dashboard-sidebar {
          background: var(--color-surface-variant);
          padding: 20px;
          border-radius: 8px;
        }
        
        .dashboard-container[data-dashboard="compact-arcade"] .dashboard-main {
          background: var(--color-surface);
          padding: 20px;
          border-radius: 8px;
          border: 2px solid var(--color-primary);
          box-shadow: 0 2px 0 rgba(0, 0, 0, 0.2);
        }
        
        .dashboard-container[data-dashboard="compact-arcade"] .dashboard-title {
          font-family: var(--font-family-display);
          font-size: var(--font-size-2xl);
          color: var(--color-primary);
          margin-bottom: 20px;
        }
        
        .dashboard-container[data-dashboard="compact-arcade"] .compact-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 16px;
        }
        
        .dashboard-container[data-dashboard="compact-arcade"] .compact-stat {
          background: var(--color-surface);
          border: 2px solid var(--color-primary);
          border-radius: 8px;
          padding: 16px;
          box-shadow: 0 2px 0 rgba(0, 0, 0, 0.2);
          text-align: center;
        }
        
        .dashboard-container[data-dashboard="compact-arcade"] .compact-value {
          font-family: var(--font-family-display);
          font-size: var(--font-size-lg);
          color: var(--color-accent);
          margin-bottom: 4px;
        }
        
        .dashboard-container[data-dashboard="compact-arcade"] .compact-label {
          font-size: var(--font-size-xs);
          color: var(--color-text-secondary);
          text-transform: uppercase;
        }
        
        .sidebar-section {
          margin-bottom: 24px;
        }
        
        .sidebar-title {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--color-text-primary);
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .sidebar-item {
          padding: 8px 0;
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          border-bottom: 1px solid #e0e0e0;
        }
        
        .sidebar-item:last-child {
          border-bottom: none;
        }
        
        @media (max-width: 768px) {
          .dashboard-container[data-dashboard="compact-arcade"] {
            grid-template-columns: 1fr;
          }
          .dashboard-container[data-dashboard="compact-arcade"] .dashboard-sidebar {
            display: none;
          }
        }
      </style>
      
      <div class="dashboard-container" data-dashboard="compact-arcade">
        <div class="dashboard-sidebar">
          <div class="sidebar-section">
            <div class="sidebar-title">Quick</div>
            <div class="sidebar-item">Level 5</div>
            <div class="sidebar-item">47 Stars</div>
            <div class="sidebar-item">325 Coins</div>
          </div>
          <div class="sidebar-section">
            <div class="sidebar-title">Recent</div>
            <div class="sidebar-item">Word Practice</div>
            <div class="sidebar-item">Speed Test</div>
            <div class="sidebar-item">Typing Test</div>
          </div>
        </div>
        <div class="dashboard-main">
          <div class="dashboard-title">Arcade Dashboard</div>
          <div class="compact-stats">
            <div class="compact-stat">
              <div class="compact-value">85</div>
              <div class="compact-label">WPM</div>
            </div>
            <div class="compact-stat">
              <div class="compact-value">97%</div>
              <div class="compact-label">Accuracy</div>
            </div>
            <div class="compact-stat">
              <div class="compact-value">42</div>
              <div class="compact-label">Games</div>
            </div>
            <div class="compact-stat">
              <div class="compact-value">12m</div>
              <div class="compact-label">Time</div>
            </div>
            <div class="compact-stat">
              <div class="compact-value">5</div>
              <div class="compact-label">Level</div>
            </div>
            <div class="compact-stat">
              <div class="compact-value">47</div>
              <div class="compact-label">Stars</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};