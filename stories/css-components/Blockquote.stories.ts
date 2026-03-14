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

export const DefaultEnglish: StoryObj = {
  name: 'Default (English)',
  render: () => `
    <div dir="ltr" lang="en">
      <div class="ads-blockquote" style="padding:40px;">
        <div class="ads-blockquote-text">
          The best way to <mark>predict the future</mark> is to create it.
        </div>
        <a class="ads-blockquote-source" href="#">— Abraham Lincoln</a>
      </div>
    </div>
  `,
};
