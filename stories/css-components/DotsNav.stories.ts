import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/DotsNav',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-dots">
      <button class="ads-dot active" aria-current="true" aria-label="שקף 1"></button>
      <button class="ads-dot" aria-label="שקף 2"></button>
      <button class="ads-dot" aria-label="שקף 3"></button>
      <button class="ads-dot" aria-label="שקף 4"></button>
      <button class="ads-dot" aria-label="שקף 5"></button>
    </div>
  `,
};
