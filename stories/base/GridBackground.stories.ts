import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Base/GridBackground',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-grid-bg" style="width:100%;min-height:300px;background:#1b1b1b;display:flex;align-items:center;justify-content:center;">
      <h2 style="color:#dcdad5;">רקע רשת מונפש</h2>
    </div>
  `,
};
