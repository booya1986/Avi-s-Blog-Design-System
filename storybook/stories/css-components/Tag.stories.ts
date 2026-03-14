import type { Meta, StoryObj } from '@storybook/html';

const meta: Meta = {
  title: 'Components/Tag',
};
export default meta;

export const Default: StoryObj = {
  render: () => `
    <div style="display:flex;flex-direction:column;gap:10px;">
      <div class="ads-tag">
        <span class="ads-tag-icon">🎨</span>
        עיצוב ממשק משתמש
      </div>
      <div class="ads-tag">
        <span class="ads-tag-icon">⚡</span>
        ביצועים גבוהים
      </div>
      <div class="ads-tag">
        <span class="ads-tag-icon">🔧</span>
        כלי פיתוח
      </div>
    </div>
  `,
};

export const WithoutIcon: StoryObj = {
  render: () => `
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <div class="ads-tag">React</div>
      <div class="ads-tag">TypeScript</div>
      <div class="ads-tag">CSS</div>
      <div class="ads-tag">Storybook</div>
    </div>
  `,
};
