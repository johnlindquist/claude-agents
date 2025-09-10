import type { Preview } from '@storybook/html';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Mario Theme',
      defaultValue: 'classic',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: ['classic', 'dark-world', 'underwater'],
        dynamicTitle: true,
      },
    },
  },
};

export default preview;