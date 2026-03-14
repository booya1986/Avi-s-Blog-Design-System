import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/Blockquote',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div class="ads-blockquote">
      <div class="ads-blockquote-text">
        הדרך הטובה ביותר <mark>לחזות את העתיד</mark> היא ליצור אותו.
      </div>
      <a class="ads-blockquote-source" href="#">
        — אברהם לינקולן
      </a>
    </div>
  `,
};
