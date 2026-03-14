import type { Preview } from '@storybook/html';
import '../packages/tokens/src/index.css';
import '../packages/css-components/dist/index.css';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#1b1b1b' },
      ],
    },
    layout: 'centered',
  },
  decorators: [
    (story) => {
      const wrapper = document.createElement('div');
      wrapper.setAttribute('dir', 'rtl');
      wrapper.setAttribute('lang', 'he');
      wrapper.style.fontFamily = "'Heebo', sans-serif";
      wrapper.style.color = '#c5c1b9';
      wrapper.style.padding = '24px';
      const content = story();
      if (typeof content === 'string') {
        wrapper.innerHTML = content;
      } else if (content instanceof HTMLElement) {
        wrapper.appendChild(content);
      }
      return wrapper;
    },
  ],
};

export default preview;
